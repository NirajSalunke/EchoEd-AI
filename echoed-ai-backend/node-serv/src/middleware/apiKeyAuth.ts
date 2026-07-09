import type { Request, Response, NextFunction } from "express";
import { Organization } from "../models/Organisation.js";

export async function   apiKeyAuth(req: Request, res: Response, next: NextFunction) {
    console.log(req.headers)
  const apiKey = req.headers["apikey"] as string;
  if (!apiKey) return res.status(401).json({ error: "API key missing" });

  const org = await Organization.findOne({ "apiKeys.key": apiKey, "apiKeys.active": true });
  if (!org) return res.status(403).json({ error: "Invalid API key" });

  (req as any).org = org;
  next();
}
