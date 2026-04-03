import express from "express";
import cors from "cors";
import { connectDB } from "./database/db";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route";
import tasksRoutes from "./routes/tasks.route";
import cookieParser from "cookie-parser";


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// Connect to MongoDB
connectDB();

//Routes
app.get("/api/test", (req, res) => {
  res.json({ message: "API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", tasksRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});