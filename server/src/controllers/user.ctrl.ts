import { UserModel } from "../models/user.model";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { Request, Response, CookieOptions } from "express";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET_KEY || process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET_KEY (or JWT_SECRET) is required");
}

const cookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: false,
  maxAge: 24 * 60 * 60 * 1000,
};

//Validation functions
const validateEmail = (email: string) => /^\S+@\S+\.\S+$/.test(email);

const validatePassword = (password: string) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(password);

const validateFullName = (fullName: string) =>
  typeof fullName === "string" && fullName.length >= 2 && fullName.length <= 50;

//User Registration Controllers
export const registerUser = async (req: Request, res: Response) => {
  try {
    const { fullName, email, password } = req.body;

    //Input validation
    if (!validateFullName(fullName)) {
      return res
        .status(400)
        .json({ message: "Full name must be 2-50 characters" });
    }
    if (!validateEmail(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }
    if (!validatePassword(password)) {
      return res.status(400).json({
        message:
          "Password must be at least 8 characters, include uppercase, lowercase, number, and special character",
      });
    }

    // Check if user already exists
    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "Email already in use" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new UserModel({
      fullName,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.log("Error in registerUser:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

//User Login Controllers
export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Input validation
    if (!validateEmail(email))
      return res.status(400).json({ message: "Invalid email format" });
    if (!password || password.length < 8)
      return res.status(400).json({ message: "Invalid password" });

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, {
      expiresIn: "1d",
    });

    res
      .cookie("token", token, cookieOptions)
      .status(200)
      .json({ message: "Login successful" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

//User Logout Controllers
export const logoutUser = (req: Request, res: Response) => {
  res.clearCookie("token", cookieOptions).json({ message: "Logged out" });
};

//Protected Route Middleware
export const protectedRoute = async (
  req: Request,
  res: Response,
  next: Function,
) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { id: string; email: string };
    const user = await UserModel.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    req.user = { id: user._id };
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

