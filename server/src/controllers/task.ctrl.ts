import { TaskModel } from "../models/task.model";
import { Request, Response, CookieOptions } from "express";

export const createTask = async (req: Request, res: Response) => {
    try {
        
        const { title, description, dueDate, priority, status } = req.body;

        const newTask = new TaskModel({
            title,
            description,
            dueDate,
            priority,
            status: "to do",
        });

        await newTask.save();

        res.status(201).json({ message: "Task created successfully", task: newTask });  
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });

    }
}