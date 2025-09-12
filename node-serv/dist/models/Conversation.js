import { Schema, model } from "mongoose";
import { v4 as uuidv4 } from "uuid";
const messageSchema = new Schema({
    messageId: { type: String, default: () => uuidv4() },
    sender: { type: String, enum: ["user", "bot"], required: true },
    text: String,
    confidence: Number,
    language: String,
    channel: { type: String, default: "web" },
    timestamp: { type: Date, default: Date.now }
});
const conversationSchema = new Schema({
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
    sessionId: { type: String, required: true },
    status: { type: String, enum: ["active", "closed", "handover"], default: "active" },
    messages: [messageSchema],
    startedAt: { type: Date, default: Date.now },
    lastActive: { type: Date, default: Date.now }
});
conversationSchema.index({ orgId: 1, sessionId: 1 });
export const Conversation = model("Conversation", conversationSchema);
//# sourceMappingURL=Conversation.js.map