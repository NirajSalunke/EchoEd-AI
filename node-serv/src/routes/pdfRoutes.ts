import { Router } from "express";
import multer from "multer";
import { uploadPdf } from "../controllers/pdfController.js";
import { apiKeyAuth } from "../middleware/apiKeyAuth.js";
import path from "path";
import { emailAuth } from "../middleware/emailAuth.js";
import { Pdf } from "../models/Pdf.js";

const router = Router();

//temp storage 
const storage = multer.diskStorage({
  destination: "uploads/", 
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname); 
    const baseName = path.basename(file.originalname, ext); 
    cb(null, `${baseName}-${Date.now()}${ext}`); 
  }
});

export const upload = multer({ storage });

// Route: POST /api/pdf/upload
router.post("/upload",emailAuth, upload.single("pdf"), uploadPdf);
router.get("/list", emailAuth, async (req, res) => {
  try {
    console.log("lsis")
    const org = (req as any).org;

    const pdfs = await Pdf.find({ orgId: org._id }).sort({ uploadedAt: -1 });

    return res.json({
      success: true,
      count: pdfs.length,
      files: pdfs.map(pdf => ({
        id: pdf._id,
        filename: pdf.filename,
        url: pdf.url,
        size: pdf.size,
        format: pdf.format,
        uploadedAt: pdf.uploadedAt
      }))
    });
  } catch (error: any) {
    console.error("Error fetching PDFs:", error);
    return res.status(500).json({ success: false, error: "Internal server error" });
  }
});

export default router;
