import type { Request, Response } from "express";
import { Pdf } from "../models/Pdf.js";
import fs from "fs";
import { useCloudinary } from "../config/cloudinary.js";
import axios from "axios";
import FormData from "form-data";
import dotenv from "dotenv"
dotenv.config();
export async function uploadPdf(req: Request, res: Response) {
  try {
    console.log("start upload..")
    const org = (req as any).org; // org injected by auth middleware
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    console.log("wkdwj")

    // extract extension
    const format =
      req.file.mimetype === "application/pdf"
        ? "pdf"
        : req.file.originalname.split(".").pop();

    const filePath = req.file.path;

    // 🔹 Upload PDF to Cloudinary
    // const result = await useCloudinary(filePath, org._id);

    // // 🔹 Save metadata in MongoDB
    // const pdfDoc = await Pdf.create({
    //   orgId: org._id,
    //   uploaderId: (req as any).user?._id,
    //   filename: req.file.originalname,
    //   url: result.url,
    //   size: req.file.size,
    //   format: format,
    // });

    // 🔹 Send to FastAPI for ingestion
    const formData = new FormData();
    formData.append("file", fs.createReadStream(filePath), req.file.originalname);
    formData.append("college_id", org._id.toString());

    try {
      const fastapiResp = await axios.post(
        `${process.env.FASTAPI_URL}/upload_pdf/`,
        formData,
        { headers: formData.getHeaders() }
      );
      console.log("FastAPI ingest response:", fastapiResp.data);

      if (fastapiResp.data.success) {


        const result = await useCloudinary(filePath, org._id);

        // // 🔹 Save metadata in MongoDB
        const pdfDoc = await Pdf.create({
          orgId: org._id,
          uploaderId: (req as any).user?._id,
          filename: req.file.originalname,
          url: result.url,
          size: req.file.size,
          format: format,
        });
            fs.unlinkSync(filePath);

        return res.json({ success: true });

      }


    } catch (err: any) {
      console.error("Failed to ingest PDF in FastAPI:", err.message);
    }

    // cleanup temp file
    fs.unlinkSync(filePath);

   return res.json({ success: false });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to upload PDF" });
  }
}
