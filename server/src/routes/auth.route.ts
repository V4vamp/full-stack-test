import express from "express";
import { registerUser, loginUser, logoutUser, protectedRoute } from "../controllers/user.ctrl";
import { UserModel } from "../models/user.model";

const router = express();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.post("/logout", logoutUser);

router.get("/user", protectedRoute, async (req, res) => {
    const user = await UserModel.findById(req.user?.id).select("-password");
  res.json(user);
});

export default router;