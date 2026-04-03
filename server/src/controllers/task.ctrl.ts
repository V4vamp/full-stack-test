import { TaskModel } from "../models/task.model";
import { Request, Response } from "express";

export const createTask = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { title, description, dueDate, priority, status } = req.body;

    const newTask = new TaskModel({
      userId, // ← attach owner
      title,
      description,
      dueDate,
      priority,
      status,
    });

    await newTask.save();
    res.status(201).json({ message: "Task created successfully", task: newTask });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getTasks = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const tasks = await TaskModel.find({ userId }); // ← only this user's tasks
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getTask = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;
    const task = await TaskModel.findOne({ _id: id, userId }); // ← scoped to user

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;
    const { title, description, dueDate, priority, status } = req.body;

    const updatedTask = await TaskModel.findOneAndUpdate(
      { _id: id, userId }, // ← scoped to user, prevents updating another user's task
      { title, description, dueDate, priority, status },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task updated successfully", task: updatedTask });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    const deletedTask = await TaskModel.findOneAndDelete({ _id: id, userId }); // ← scoped to user

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};