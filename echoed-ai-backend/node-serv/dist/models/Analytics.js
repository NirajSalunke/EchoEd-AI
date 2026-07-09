import { Schema, model } from "mongoose";
const analyticsSchema = new Schema({
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
    sessionId: { type: String, required: true },
    userMessages: { type: Number, default: 0 },
    botMessages: { type: Number, default: 0 },
    fallbacks: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});
analyticsSchema.index({ orgId: 1, sessionId: 1 });
export const Analytics = model("Analytics", analyticsSchema);
//# sourceMappingURL=Analytics.js.map