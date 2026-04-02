import express from "express";
import cors from "cors";
import { connectDB } from "./database/db";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";
import tasksRoutes from "./routes/tasks.route";


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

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