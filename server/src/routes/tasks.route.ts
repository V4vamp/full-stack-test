import express from "express";
import { verifyToken } from "../middleware/auth";
import {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
} from "../controllers/task.ctrl";

const router = express.Router();

router.post("/", verifyToken, createTask);

router.get("/", verifyToken, getTasks);

router.get("/:id", verifyToken, getTask);

router.put("/:id", verifyToken, updateTask);

router.delete("/:id", verifyToken, deleteTask);

export default router;