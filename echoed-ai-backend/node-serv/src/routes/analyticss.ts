import { Router } from "express";
import { apiKeyAuth } from "../middleware/apiKeyAuth.js";
import { getAnalytics } from "../controllers/analyticsController.js";

const router = Router();

router.get("/", apiKeyAuth, getAnalytics);

export default router;
