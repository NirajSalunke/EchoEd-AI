import type { Request, Response } from "express";
import { Conversation } from "../models/Conversation.js";
import { Message } from "../models/Message.js";
import { Analytics } from "../models/Analytics.js";
import { queryFastAPI } from "../services/fastapiService.js";
import client from "../config/redis.js"; // redis client
import { v4 as uuidv4 } from "uuid";

// helper to push message to Redis
async function pushMessageToRedis(
  orgId: string,
  sessionId: string,
  role: "user" | "bot",
  content: string,
  messageId: string
) {
  const key = `session:${orgId}:${sessionId}`;
  const payload = {
    id: messageId,
    role,
    content,
    timestamp: new Date().toISOString(),
  };
  await client.rPush(key, JSON.stringify(payload));
  await client.expire(key, 3600 * 24); // expire after 24h
}
export async function handleChat(req: Request, res: Response) {
  const { message, sessionId, channel = "web" } = req.body;
  const org = (req as any).org;

  if (!sessionId) return res.status(400).json({ error: "sessionId required" });
  if (!message) return res.status(400).json({ error: "message required" });

  if (!org.services[channel]) {
    return res.status(403).json({ error: `${channel} service is disabled for this org` });
  }

  // Get or create conversation
  let convo = await Conversation.findOne({ orgId: org._id, sessionId });
  if (!convo) {
    convo = await Conversation.create({ orgId: org._id, sessionId });
  } else {
    convo.lastActive = new Date();
    await convo.save();
  }

  // Save user message (DB only, no Redis)
  const userMessageId = uuidv4();
  await Message.create({
    messageId: userMessageId,
    conversationId: convo._id,
    orgId: org._id,
    sessionId,
    sender: "user",
    text: message,
    channel,
  });

  // Call FastAPI
  const botRes = await queryFastAPI(message, sessionId, org._id.toString());

  // Save bot message (DB only, no Redis)
  await Message.create({
    messageId: userMessageId,
    conversationId: convo._id,
    orgId: org._id,
    sessionId,
    sender: "bot",
    text: botRes.reply,
    confidence: botRes.confidence,
    language: botRes.language,
    channel,
  });

  // Analytics update
  await Analytics.updateOne(
    { orgId: org._id, sessionId },
    {
      $inc: {
        userMessages: 1,
        botMessages: 1,
        fallbacks: botRes.confidence < 0.5 ? 1 : 0,
      },
    },
    { upsert: true }
  );

  res.json({
    reply: botRes.reply,
    confidence: botRes.confidence,
    language: botRes.language,
    userMessageId,
    sources: botRes.sources,
  });
}
