import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { connectDB } from "./config/db";
import enquiryRoutes from "./routes/enquiry.routes";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: [
      "https://ai-robotics-summer-workshop-kappa.vercel.app",
    ],
    methods: ["GET", "POST"],
    credentials: true,
  })
);
app.use(express.json());

app.use("/api", enquiryRoutes);

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});