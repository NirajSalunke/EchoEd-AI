import { Organization } from "../models/Organisation.js";
export async function apiKeyAuth(req, res, next) {
    const apiKey = req.headers["x-api-key"];
    if (!apiKey)
        return res.status(401).json({ error: "API key missing" });
    const org = await Organization.findOne({ "apiKeys.key": apiKey, "apiKeys.active": true });
    if (!org)
        return res.status(403).json({ error: "Invalid API key" });
    req.org = org;
    next();
}
//# sourceMappingURL=apiKeyAuth.js.map