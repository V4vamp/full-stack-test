import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
  try {
    const MONGO_URI = process.env.MONGODB_URL;

    if (!MONGO_URI) {
      throw new Error("MONGODB_URL is not defined in .env");
    }
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected successfully!");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
};
