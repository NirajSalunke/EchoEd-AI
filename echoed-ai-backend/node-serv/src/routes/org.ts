import { Router } from "express";
import { apiKeyAuth } from "../middleware/apiKeyAuth.js";
import { createOrganization, generateApiKey, getServices, updateServices } from "../controllers/orgController.js";
import { emailAuth } from "../middleware/emailAuth.js";

const router = Router();

router.get("/", apiKeyAuth, getServices);
router.post("/", apiKeyAuth, updateServices);
router.post("/create", createOrganization);
router.post("/generate-api-key", generateApiKey);
router.get("/get-keys", emailAuth, async (req, res) => {
  try {
    const org = (req as any).org;
    console.log(org.apiKeys)
    if (!org || !org.apiKeys || org.apiKeys.length === 0) {
      return res.json({ apiKey: "" });
    }

    const lastKey = org.apiKeys[org.apiKeys.length - 1]?.key || "";
    console.log("lasykey",lastKey)
    return res.json({ apiKey: lastKey });
  } catch (err) {
    console.error("Error fetching API key:", err);
    return res.status(500).json({ apiKey: "" });
  }
});


export default router;
