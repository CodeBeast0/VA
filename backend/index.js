import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import authRouter from "./routes/auth.js";
import userRouter from "./routes/user.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import geminiResponse from "./gemini.js";
dotenv.config();

const app = express();
const port = process.env.PORT || 8000;
app.set("trust proxy", 1);
app.use(
  cors({
    origin: [
      "https://va-black.vercel.app",
      "http://localhost:5173"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));  // ← REQUIRED
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.get("/", (req, res) => {
  res.send("APIs WORKING");
});

const startServer = async () => {
  await connectDb();
  app.listen(port, () => {
    console.log("Server running on port " + port);
  });
};

startServer();