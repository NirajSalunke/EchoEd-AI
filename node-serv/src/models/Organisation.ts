import { Schema, model } from "mongoose";

const organizationSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  apiKeys: [
    {
      key: { type: String, required: true },
      active: { type: Boolean, default: true },
      createdAt: { type: Date, default: Date.now }
    }
  ],
  services: {
    web: { type: Boolean, default: true },
    telegram: { type: Boolean, default: false },
    whatsapp: { type: Boolean, default: false }
  }
});
organizationSchema.index({ "apiKeys.key": 1 });

export const Organization = model("Organization", organizationSchema);
