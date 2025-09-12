import { Router } from "express";
import { apiKeyAuth } from "../middleware/apiKeyAuth.js";
import { Conversation } from "../models/Conversation.js";
import { Analytics } from "../models/Analytics.js";
// import { redis } from "../config/redis.js";
import { queryFastAPI } from "../services/fastapiService.js";
const router = Router();
router.post("/", apiKeyAuth, async (req, res) => {
    const { message, sessionId, channel = "web" } = req.body;
    const org = req.org;
    if (!sessionId)
        return res.status(400).json({ error: "sessionId required" });
    if (!message)
        return res.status(400).json({ error: "message required" });
    await Conversation.updateOne({ orgId: org._id, sessionId }, {
        $push: { messages: { sender: "user", text: message, channel } },
        $set: { lastActive: new Date() }
    }, { upsert: true });
    const botRes = await queryFastAPI(message, sessionId, org._id.toString());
    await Conversation.updateOne({ orgId: org._id, sessionId }, {
        $push: {
            messages: {
                sender: "bot",
                text: botRes.reply,
                confidence: botRes.confidence,
                language: botRes.language,
                channel
            }
        }
    });
    await Analytics.updateOne({ orgId: org._id, sessionId }, {
        $inc: {
            userMessages: 1,
            botMessages: 1,
            fallbacks: botRes.confidence < 0.5 ? 1 : 0
        }
    }, { upsert: true });
    //   if (process.env.REDIS_URL) {
    //     await redis.set(
    //       `session:${org._id}:${sessionId}:lastReply`,
    //       botRes.reply ?? "",
    //       { EX: 3600 }
    //     );
    //   }
    res.json({ reply: botRes.reply, confidence: botRes.confidence, language: botRes.language });
});
export default router;
//# sourceMappingURL=chat.js.map