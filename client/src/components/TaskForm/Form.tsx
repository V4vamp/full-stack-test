"use client";

import { useState } from "react";
import type { Task, Priority, Status } from "@/types/types";

interface TaskFormProps {
  initialData?: Task;
  onSave: (data: Omit<Task, "_id" | "createdAt">) => void;
  onCancel: () => void;
}

export function TaskForm({ initialData, onSave, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [dueDate, setDueDate] = useState(
    initialData?.dueDate ? initialData.dueDate.split("T")[0] : ""
  );
  const [priority, setPriority] = useState<Priority>(initialData?.priority ?? "medium");
  const [status, setStatus] = useState<Status>(initialData?.status ?? "to do");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!title.trim()) errs.title = "Title is required.";
    if (!dueDate) errs.dueDate = "Due date is required.";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

  
    const formattedDate = new Date(dueDate).toISOString();

    onSave({
      title: title.trim(),
      description: description.trim(),
      dueDate: formattedDate,
      priority,
      status,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{initialData ? "Edit Task" : "New Task"}</h2>
          <button className="modal-close" onClick={onCancel}>✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Title */}
          <div className="form-group">
            <label className="form-label">
              Title <span className="required">*</span>
            </label>
            <input
              type="text"
              className={`form-input ${errors.title ? "input-error" : ""}`}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErrors((p) => ({ ...p, title: "" }));
              }}
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Row */}
          <div className="form-row">
            {/* Due Date */}
            <div className="form-group">
              <label className="form-label">
                Due Date <span className="required">*</span>
              </label>
              <input
                type="date"
                className={`form-input ${errors.dueDate ? "input-error" : ""}`}
                value={dueDate}
                onChange={(e) => {
                  setDueDate(e.target.value);
                  setErrors((p) => ({ ...p, dueDate: "" }));
                }}
              />
              {errors.dueDate && <span className="field-error">{errors.dueDate}</span>}
            </div>

            {/* Priority */}
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select
                className="form-input"
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          {/* Status */}
          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              className="form-input"
              value={status}
              onChange={(e) => setStatus(e.target.value as Status)}
            >
              <option value="to do">To Do</option>
              <option value="in progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          {/* Actions */}
          <div className="modal-actions">
            <button className="btn btn-ghost" type="button" onClick={onCancel}>
              Cancel
            </button>
            <button className="btn btn-primary" type="submit">
              {initialData ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}