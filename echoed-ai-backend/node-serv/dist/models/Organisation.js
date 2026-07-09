import { Schema, model } from "mongoose";
const organizationSchema = new Schema({
    name: { type: String, required: true },
    apiKeys: [
        {
            key: { type: String, required: true },
            active: { type: Boolean, default: true },
            createdAt: { type: Date, default: Date.now }
        }
    ]
});
export const Organization = model("Organization", organizationSchema);
//# sourceMappingURL=Organisation.js.map