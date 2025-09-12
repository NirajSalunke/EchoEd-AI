import axios from "axios";
const FASTAPI_URL = process.env.FASTAPI_URL || "http://localhost:8000/chat";
export async function queryFastAPI(message, sessionId, orgId) {
    try {
        const res = await axios.post(FASTAPI_URL, { message, sessionId, orgId });
        // expected: { reply, confidence, language }
        return res.data;
    }
    catch (err) {
        console.error("❌ FastAPI call failed:", err?.message);
        return { reply: "Sorry, I’m having trouble right now.", confidence: 0, language: "unknown" };
    }
}
//# sourceMappingURL=fastapiService.js.map