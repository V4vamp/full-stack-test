"use client";

import { useState, useEffect, useMemo } from "react";
import { api } from "@/api/api";
import type { Task, Status } from "@/types/types";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    setError(null);
    setIsLoading(true);
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err: any) {
      const message = err.response?.data?.message || "Failed to fetch tasks";
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (data: Omit<Task, "_id" | "createdAt">) => {
    setError(null);
    try {
      const res = await api.post("/tasks", data);
      const newTask = res.data.task;
      setTasks((prev) => [newTask, ...prev]);
      return newTask;
    } catch (err: any) {
      const message = err.response?.data?.message || "Failed to create task";
      setError(message);
      throw new Error(message);
    }
  };

  const updateTask = async (
    id: string,
    updates: Partial<Omit<Task, "_id" | "createdAt">>,
  ) => {
    setError(null);
    try {
      const res = await api.put(`/tasks/${id}`, updates);
      const updated = res.data.task;
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err: any) {
      const message = err.response?.data?.message || "Failed to update task";
      setError(message);
      throw new Error(message);
    }
  };

  const deleteTask = async (id: string) => {
    setError(null);
    const previous = tasks;
    setTasks((prev) => prev.filter((t) => t._id !== id));
    try {
      await api.delete(`/tasks/${id}`);
    } catch (err: any) {
      setTasks(previous);
      const message = err.response?.data?.message || "Failed to delete task";
      setError(message);
      throw new Error(message);
    }
  };

  const getTasksByStatus = useMemo(() => {
    return (status: Status | "all") => {
      if (status === "all") return tasks;
      return tasks.filter((t) => t.status === status);
    };
  }, [tasks]);

  useEffect(() => {
    fetchTasks();
  }, []);

  return {
    tasks,
    isLoading,
    error,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask,
    getTasksByStatus,
  };
}
