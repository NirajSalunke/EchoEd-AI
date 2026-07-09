import { Router } from "express";
import { apiKeyAuth } from "../middleware/apiKeyAuth.js";
import { handleChat } from "../controllers/chatController.js";
import { emailAuth } from "../middleware/emailAuth.js";

const router = Router();

router.post("/", emailAuth, handleChat);

export default router;
