import type { Request, Response, NextFunction } from "express";
import { Organization } from "../models/Organisation.js";

export async function emailAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const email = req.headers["email"] as string;
    console.log("got");
    console.log(req.headers["email"])
    if (!email) {
      return res.status(400).json({ success: false, error: "Email missing in request body" });
    }

    const org = await Organization.findOne({ email });
    if (!org) {
      return res.status(403).json({ success: false, error: "Invalid email" });
    }

    // Attach organization to request for downstream usage
    (req as any).org = org;

    next();
    console.log("procced")
  } catch (error: any) {
    console.error("emailAuth error:", error);
    return res.status(500).json({ success: false, error: "Internal server error" });
  }
}
