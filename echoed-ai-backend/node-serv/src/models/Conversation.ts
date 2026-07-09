import { Schema, model } from "mongoose";

const conversationSchema = new Schema({
  orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
  sessionId: { type: String, required: true },
  status: { type: String, enum: ["active", "closed", "handover"], default: "active" },
  startedAt: { type: Date, default: Date.now },
  lastActive: { type: Date, default: Date.now }
});

conversationSchema.index({ orgId: 1, sessionId: 1 });

export const Conversation = model("Conversation", conversationSchema);
