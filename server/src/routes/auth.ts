import express from "express";
import { registerUser, loginUser, logoutUser } from "../controllers/user.ctrl";

const router = express();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.post("/logout", logoutUser);

export default router;