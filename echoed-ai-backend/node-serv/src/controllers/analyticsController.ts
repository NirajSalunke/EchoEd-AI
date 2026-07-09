import type { Request, Response } from "express";
import { Analytics } from "../models/Analytics.js";

export async function getAnalytics(req: Request, res: Response) {
  const org = (req as any).org;
  const stats = await Analytics.find({ orgId: org._id }).lean();
  res.json(stats);
}
