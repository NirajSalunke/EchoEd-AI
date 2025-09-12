import { Schema, model } from "mongoose";
import { v4 as uuidv4 } from "uuid";

const messageSchema = new Schema({
  messageId: { type: String, default: () => uuidv4() },
  conversationId: { type: Schema.Types.ObjectId, ref: "Conversation", required: true },
  orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
  sessionId: { type: String, required: true },
  sender: { type: String, enum: ["user", "bot"], required: true },
  text: { type: String, required: true },
  confidence: { type: Number },
  language: { type: String },
  channel: { type: String, default: "web" },
  timestamp: { type: Date, default: Date.now }
});

messageSchema.index({ conversationId: 1 });
messageSchema.index({ orgId: 1, sessionId: 1 });

export const Message = model("Message", messageSchema);
