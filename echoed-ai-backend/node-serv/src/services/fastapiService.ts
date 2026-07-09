import dotenv from "dotenv"
dotenv.config()
const FASTAPI_URL = process.env.FASTAPI_URL || "http://localhost:8080";

// services/fastapiService.ts
import axios from "axios";

export async function queryFastAPI(
  message: string,
  sessionId: string,
  collegeId: string
) {
  try {
    const res = await axios.post(`${FASTAPI_URL}/query/`, {
      question: message,
      session_id: sessionId,
      college_id: collegeId,
    });

    if (!res.data.success) {
      throw new Error(res.data.error || "FastAPI chat failed");
    }

    return {
      reply: res.data.answer,
      confidence: res.data.confidence ?? 1, // FastAPI doesn't send confidence, default 1
      language: res.data.language ?? "en",  // optional field
      sources: res.data.sources ?? [],
    };
  } catch (err: any) {
    console.error("FastAPI chat error:", err.message);
    return {
      reply: "Sorry, I couldn’t process your request right now.",
      confidence: 0,
      language: "en",
      sources: [],
    };
  }
}
