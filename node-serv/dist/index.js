import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chat.js";
import analyticsRoutes from "./routes/analyticss.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/chat", chatRoutes);
app.use("/analytics", analyticsRoutes);
import "dotenv/config";
import { connectDB } from "./config/db.js";
// import { connectRedis } from "./config/redis.js";
const PORT = process.env.PORT || 4000;
async function start() {
    await connectDB(process.env.MONGO_URI);
    //   await connectRedis();
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
}
start();
//# sourceMappingURL=index.js.map