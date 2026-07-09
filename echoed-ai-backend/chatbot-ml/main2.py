from fastapi import FastAPI, UploadFile, Form, Request
from fastapi.responses import JSONResponse
import os, shutil, redis, random, re
from rag import ingest_pdf_for_colleges, embeddings, auto_ingest_data_folder
from langchain_community.vectorstores import FAISS
from langchain.chains import ConversationalRetrievalChain
from langchain_community.chat_message_histories import RedisChatMessageHistory
from langchain.memory import ConversationBufferMemory
from langchain_community.llms import Ollama
from deep_translator import GoogleTranslator
from langdetect import detect, DetectorFactory
from transformers import pipeline
from langchain_ollama import OllamaLLM
import traceback
# llm = OllamaLLM(model="mistral", base_url="http://127.0.0.1:11434")

# -------------------
# Config
# -------------------
app = FastAPI(title="PDF + Chat API")
retrievers = {}
DB_DIR = "vectorstores"

redis_url = "redis://:nVbd6iW6pijgua6y7EwpR3YFkCV7L7aS@redis-18815.c11.us-east-1-2.ec2.redns.redis-cloud.com:18815/0"
redis_client = redis.from_url(redis_url, decode_responses=True)

# LLM
llm = OllamaLLM(model="mistral", base_url="http://127.0.0.1:11434")

# Multilingual & deterministic setup
DetectorFactory.seed = 0
SUPPORTED_LANGS = ["en", "hi", "mr", "gu", "ta", "te"]

# -------------------
# Prompts
# -------------------
REWRITE_PROMPT = """You are a campus assistant whose job is to rewrite a user's follow-up question into a 
fully self-contained English question that can be answered without additional context.

Conversation history:
{history}

User follow-up:
{question}

Return exactly one rewritten standalone question in plain English.
"""

CLARIFY_PROMPT = """You are an assistant that checks if the user's rewritten question still lacks 
a key detail (semester, department, scholarship type, admission type, exam type, etc.).

Rewritten question: "{question}"
Retrieved snippets:
{snippets}

If a missing detail is detected, suggest a short clarifying question (≤12 words).
If no clarification is needed, return empty string.
"""

# -------------------
# Sentiment detection + empathy
# -------------------
sentiment_analyzer = pipeline(
    "sentiment-analysis",
    model="nlptown/bert-base-multilingual-uncased-sentiment"
)

MILD_EMPATHY = [
    "I understand this is stressful. Please don’t worry, I’ll help you.",
    "I can see this is causing you concern. Let’s go through it together.",
    "I hear your worry. Don’t panic, I’ll guide you with the right details.",
]
SEVERE_EMPATHY = [
    "This sounds very stressful. Please take a deep breath—I’ll guide you now.",
    "I understand you’re really worried. Don’t panic, I’ll provide the details you need.",
    "I know this situation feels urgent. I’ll give you the correct info, and you can also contact the admin office for support.",
]

def detect_sentiment(user_input: str) -> str:
    try:
        result = sentiment_analyzer(user_input[:512])[0]
        label = result["label"].lower()
        if "1" in label or "2" in label:
            return "negative"
        elif "3" in label:
            return "neutral"
        else:
            return "positive"
    except Exception:
        return "neutral"

def get_empathy_message(user_input: str) -> str:
    severe_keywords = ["worried", "tension", "stress", "can’t afford", "panic", "afraid", "चिंता", "परेशान", "डर"]
    if any(kw in user_input.lower() for kw in severe_keywords):
        return random.choice(SEVERE_EMPATHY)
    return random.choice(MILD_EMPATHY)

# -------------------
# Slot Extraction
# -------------------
def extract_slots(text):
    slots = []
    date_pattern = r"(\d{1,2}\s?(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\s?\d{2,4})"
    slots += re.findall(date_pattern, text, flags=re.IGNORECASE)
    sem_pattern = r"\b(FE|SE|TE|BE)\b"
    slots += re.findall(sem_pattern, text)
    keywords = ["UG", "PG", "merit", "need-based", "backlog", "supplementary"]
    for kw in keywords:
        if re.search(rf"\b{kw}\b", text, flags=re.IGNORECASE):
            slots.append(kw)
    return slots

# -------------------
# Helpers
# -------------------
def llm_rewrite_followup(history_text: str, question: str) -> str:
    prompt = REWRITE_PROMPT.format(history=history_text, question=question)
    try:
        return str(llm.invoke(prompt)).strip().splitlines()[0]
    except Exception:
        return question

def llm_check_need_clarify(rewritten_question: str, snippets: list) -> str:
    try:
        snippet_texts = [s.page_content[:400].replace("\n", " ") for s in snippets]
        all_slots = [extract_slots(txt) for txt in snippet_texts]
        flat_slots = [s for sub in all_slots for s in sub]

        if flat_slots and len(set(flat_slots)) == 1:
            return ""

        snippet_text = "\n---\n".join(snippet_texts)
        prompt = CLARIFY_PROMPT.format(question=rewritten_question, snippets=snippet_text)
        resp = str(llm.invoke(prompt)).strip()
        return resp if resp and "?" in resp else ""
    except Exception:
        return ""

# -------------------
# Retriever Loader
# -------------------
def load_retriever(college_id: str):
    if college_id in retrievers:
        return retrievers[college_id]
    db_path = os.path.join(DB_DIR, f"{college_id}_faiss")
    if os.path.exists(db_path):
        db = FAISS.load_local(db_path, embeddings, allow_dangerous_deserialization=True)
        retrievers[college_id] = db.as_retriever(search_kwargs={"k": 5})
        return retrievers[college_id]
    return None

# -------------------
# PDF Upload
# -------------------
@app.post("/upload_pdf/")
async def upload_pdf(file: UploadFile, college_id: str = Form(...)):
    try:
        os.makedirs("uploads", exist_ok=True)
        temp_path = os.path.join("uploads", file.filename)
        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        print("iwhwdwhi")
        retriever = ingest_pdf_for_colleges(temp_path, college_id, db_dir=DB_DIR)
        print("iwhwdwhi2")
        retrievers[college_id] = retriever
        print("iwhwdwhi3")

        os.remove(temp_path)
        print("wiejwjwhiwhuiwww")
        return {"success": True, "message": f"PDF ingested for college {college_id}"}
    except Exception as e:
        os.remove(temp_path)

        return {"success": False, "error": str(e)}

# -------------------
# Chat Endpoint
# -------------------
 #-------------------
@app.post("/query/")
async def chat(request: Request):
    try:
        data = await request.json()
        college_id = data.get("college_id")
        session_id = data.get("session_id")
        question = data.get("question")

        if not (college_id and session_id and question):
            return JSONResponse({"success": False, "error": "Missing params"}, status_code=400)

        # Load retriever
        retriever = load_retriever(college_id)
        print("Retriever:", retriever)

        if not retriever:
            return JSONResponse({"success": False, "error": f"No retriever found for {college_id}"}, status_code=404)

        # Redis chat history with SSL (rediss://)
        history = RedisChatMessageHistory(
            url=redis_url,  
            session_id=session_id
        )
        memory = ConversationBufferMemory(
            memory_key="chat_history",
            input_key="question",   # match the chain input
            output_key="answer",    # match the chain output
            # chat_memory=history,
            return_messages=True
        )
        memory.chat_memory = history
        print("wiejwjewi")
        # Chain
        qa_chain = ConversationalRetrievalChain.from_llm(
            llm=llm,
            retriever=retriever,
            memory=memory,
            return_source_documents=True,
            output_key="answer",
        )
        print("7wdwwew")
        response = qa_chain.invoke({"question": question})
        print("467576879890")
        return {
            "success": True,
            "answer": response["answer"],
            "sources": [doc.metadata.get("source", "unknown") for doc in response.get("source_documents", [])]
        }
    except Exception as e:
        print("Error:", e)
        traceback.print_exc()
        return JSONResponse({"success": False, "error": str(e)}, status_code=500)



# -------------------
# Health Check
# -------------------
@app.get("/ping")
def ping():
    try:
        return {"redis_ok": redis_client.ping()}
    except Exception as e:
        return {"redis_ok": False, "error": str(e)}
