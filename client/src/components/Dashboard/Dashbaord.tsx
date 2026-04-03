"use client";

import { useState } from "react";
import type { Task, Status } from "@/types/types";
import { useTasks } from "@/hooks/useTasks";
import { TaskCard } from "@/components/TaskCard/Card";
import { TaskForm } from "@/components/TaskForm/Form";
import { CalendarFold } from "lucide-react";

interface DashboardProps {
  userName: string;
  onLogout: () => void;
}

type FilterStatus = "all" | Status;

const filterOptions: { value: FilterStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "to do", label: "To Do" },
  { value: "in progress", label: "In Progress" },
  { value: "done", label: "Done" },
];

export function Dashboard({ userName, onLogout }: DashboardProps) {
  const { tasks, addTask, updateTask, deleteTask, getTasksByStatus } =
    useTasks();
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const visibleTasks = getTasksByStatus(filter);

  const counts = {
    all: tasks.length,
    "to do": tasks.filter((t) => t.status === "to do").length,
    "in progress": tasks.filter((t) => t.status === "in progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  };

  const handleSave = (data: Omit<Task, "_id" | "createdAt">) => {
    if (editingTask) {
      updateTask(editingTask._id, data);
      setEditingTask(null);
    } else {
      addTask(data);
      setShowForm(false);
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowForm(false);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <div className="header-logo">✓</div>
          <div>
            <h1 className="header-title">Tasker</h1>
            <p className="header-greeting">
              Welcome back, {userName.split(" ")[0]}
            </p>
          </div>
        </div>
        <div className="header-right">
          <button
            className="btn btn-primary"
            onClick={() => {
              setShowForm(true);
              setEditingTask(null);
            }}
          >
            + New Task
          </button>
          <button className="btn btn-ghost" onClick={onLogout}>
            Sign out
          </button>
        </div>
      </header>

      <div className="dashboard-body">
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-value">{counts.all}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-card stat-todo">
            <span className="stat-value">{counts["to do"]}</span>
            <span className="stat-label">To Do</span>
          </div>
          <div className="stat-card stat-progress">
            <span className="stat-value">{counts["in progress"]}</span>
            <span className="stat-label">In Progress</span>
          </div>
          <div className="stat-card stat-done">
            <span className="stat-value">{counts.done}</span>
            <span className="stat-label">Done</span>
          </div>
        </div>

        <div className="filter-bar">
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              className={`filter-btn ${filter === opt.value ? "filter-btn-active" : ""}`}
              onClick={() => setFilter(opt.value)}
            >
              {opt.label}
              <span className="filter-count">
                {counts[opt.value] ?? tasks.length}
              </span>
            </button>
          ))}
        </div>

        {visibleTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <CalendarFold size={48} color="#333" />
            </div>
            <h3 className="empty-title">
              {filter === "all"
                ? "No tasks yet"
                : `No ${filter === "in progress" ? "in-progress" : filter} tasks`}
            </h3>
            <p className="empty-subtitle">
              {filter === "all"
                ? "Create your first task to get started."
                : `Switch to a different filter or create a new task.`}
            </p>
            {filter === "all" && (
              <button
                className="btn btn-primary"
                onClick={() => setShowForm(true)}
              >
                + Create Task
              </button>
            )}
          </div>
        ) : (
          <div className="task-grid">
            {visibleTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={deleteTask}
                onStatusChange={(id, status) => updateTask(id, { status })}
              />
            ))}
          </div>
        )}
      </div>

      {(showForm || editingTask) && (
        <TaskForm
          initialData={editingTask ?? undefined}
          onSave={handleSave}
          onCancel={handleCloseForm}
        />
      )}
    </div>
  );
}
