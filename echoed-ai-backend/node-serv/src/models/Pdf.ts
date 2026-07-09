import { Schema, model } from "mongoose";

const pdfSchema = new Schema({
  orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
  uploaderId: { type: Schema.Types.ObjectId, ref: "User" }, // optional
  filename: { type: String, required: true },
  url: { type: String, required: true },
  size: { type: Number }, // bytes
  format: { type: String, default: "pdf" },
  uploadedAt: { type: Date, default: Date.now }
});

pdfSchema.index({ orgId: 1 });

export const Pdf = model("Pdf", pdfSchema);
