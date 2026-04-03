import express from "express";
import { protectedRoute } from "../controllers/user.ctrl";
import {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
} from "../controllers/task.ctrl";

const router = express.Router();

router.post("/", protectedRoute, createTask);

router.get("/", protectedRoute, getTasks);

router.get("/:id", protectedRoute, getTask);

router.put("/:id", protectedRoute, updateTask);

router.delete("/:id", protectedRoute, deleteTask);

export default router;