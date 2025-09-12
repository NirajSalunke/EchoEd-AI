import { Router } from "express";
import { apiKeyAuth } from "../middleware/apiKeyAuth.js";
import { Analytics } from "../models/Analytics.js";
const router = Router();
router.get("/", apiKeyAuth, async (req, res) => {
    const org = req.org;
    const stats = await Analytics.find({ orgId: org._id }).lean();
    res.json(stats);
});
export default router;
//# sourceMappingURL=analyticss.js.map