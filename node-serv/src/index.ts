import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chat.js";
import analyticsRoutes from "./routes/analyticss.js";
import orgRoutes from "./routes/org.js"
import "dotenv/config";
import { connectDB } from "./config/db.js";
import  connectRedis  from "./config/redis.js";
import pdfRoutes from "./routes/pdfRoutes.js"
import type { Request,Response } from "express";
import { emailAuth } from "./middleware/emailAuth.js";
import { Pdf } from "./models/Pdf.js";
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/chat", chatRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/org", orgRoutes);
app.use("/api/pdf", pdfRoutes);

app.get("/",(req:Request,res:Response)=>{
  return res.json({"sucess":"true","message":"so jao"});
})

const PORT = process.env.PORT || 4000;

async function start() {
  await connectDB(process.env.MONGO_URI as string);
  // await connectRedis.connect();
  app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
}

start();
