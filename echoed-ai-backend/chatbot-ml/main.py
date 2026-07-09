from fastapi import FastAPI, UploadFile, Form, Request
from fastapi.responses import JSONResponse
import os, shutil, redis
from rag import ingest_pdf_for_colleges, embeddings
from langchain_community.vectorstores import FAISS
from langchain.chains import ConversationalRetrievalChain
from langchain.memory import RedisChatMessageHistory, ConversationBufferMemory
from langchain_community.chat_models import ChatOpenAI
from langchain_community.llms import Ollama
import traceback

# -------------------
# Config
# -------------------
app = FastAPI(title="PDF + Chat API")
retrievers = {}
DB_DIR = "vectorstores"

redis_url = "rediss://:nVbd6iW6pijgua6y7EwpR3YFkCV7L7aS@redis-18815.c11.us-east-1-2.ec2.redns.redis-cloud.com:18815/0"

# redis_client = redis.from_url(redis_url, decode_responses=True)
# LLM (can be OpenAI, HuggingFace, etc.)
# llm = ChatOpenAI(model="gpt-3.5-turbo", temperature=0)
llm = Ollama(model="mistral",
             base_url="http://127.0.0.1:11434")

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

        retriever = ingest_pdf_for_colleges(temp_path, college_id, db_dir=DB_DIR)
        retrievers[college_id] = retriever

        os.remove(temp_path)

        return {"success": True, "message": f"PDF ingested for college {college_id}"}
    except Exception as e:
        return {"success": False, "error": str(e)}


# -------------------
# Chat Endpoint
# -------------------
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
            url="redis://localhost:6379/0",  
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
# @app.get("/ping")
# def ping():
#     print(redis_client)

#     try:
#         return {"redis_ok": redis_client.ping()}
#     except Exception as e:
#         return {"redis_ok": False, "error": str(e)}
