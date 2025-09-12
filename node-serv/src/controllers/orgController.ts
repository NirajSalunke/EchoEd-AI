import type { Request, Response } from "express";
import { Organization } from "../models/Organisation.js";
import crypto from "crypto";

export async function getServices(req: Request, res: Response) {
  const org = (req as any).org;
  res.json(org.services);
}

export async function updateServices(req: Request, res: Response) {
  const org = (req as any).org;
  const { web, telegram, whatsapp } = req.body;

  if (web !== undefined) org.services.web = web;
  if (telegram !== undefined) org.services.telegram = telegram;
  if (whatsapp !== undefined) org.services.whatsapp = whatsapp;

  await org.save();
  res.json({ message: "Services updated", services: org.services });
}



// Create org with email + name
export async function createOrganization(req: Request, res: Response) {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "name and email required" });
    }

    // Check if org already exists
    let org = await Organization.findOne({ email });
    if (org) {
      return res.status(400).json({ error: "Organization with this email already exists" });
    }

    org = await Organization.create({ name, email });
    res.json({ success: true, org });
  } catch (err) {
    console.error("Error creating org:", err);
    res.status(500).json({ error: "Failed to create organization" });
  }
}

// Generate API key using email
export async function generateApiKey(req: Request, res: Response) {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: "email required" });
    }

    const org = await Organization.findOne({ email });
    if (!org) {
      return res.status(404).json({ error: "Organization not found" });
    }

    const newKey = crypto.randomBytes(32).toString("hex");

    org.apiKeys.push({ key: newKey, active: true });
    await org.save();

    res.json({
      success: true,
      apiKey: newKey,
      email: org.email
    });
  } catch (err) {
    console.error("Error generating API key:", err);
    res.status(500).json({ error: "Failed to generate API key" });
  }
}
