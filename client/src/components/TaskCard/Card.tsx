import type { Task, Priority, Status } from "@/types/types";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Status) => void;
}

const priorityConfig: Record<Priority, { label: string; className: string }> = {
  low: { label: "Low", className: "priority-low" },
  medium: { label: "Medium", className: "priority-medium" },
  high: { label: "High", className: "priority-high" },
};

const statusConfig: Record<Status, { label: string; className: string }> = {
  "to do": { label: "To Do", className: "status-todo" },
  "in progress": { label: "In Progress", className: "status-in-progress" },
  done: { label: "Done", className: "status-done" },
};

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function isOverdue(dateStr: string, status: Status): boolean {
  if (status === "done") return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [year, month, day] = dateStr.split("-");
  const due = new Date(Number(year), Number(month) - 1, Number(day));
  return due < today;
}

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const priority = priorityConfig[task.priority];
  const status = statusConfig[task.status];
  const overdue = isOverdue(task.dueDate, task.status);

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      onDelete(task._id);
    }
  };

  const nextStatus = (): Status | null => {
    if (task.status === "to do") return "in progress";
    if (task.status === "in progress") return "done";
    return null;
  };

  const next = nextStatus();

  return (
    <div className={`task-card ${task.status === "done" ? "task-card-done" : ""}`}>
      <div className="task-card-header">
        <div className="task-badges">
          <span className={`badge ${priority.className}`}>{priority.label}</span>
          <span className={`badge ${status.className}`}>{status.label}</span>
        </div>
        <div className="task-actions">
          <button className="icon-btn" onClick={() => onEdit(task)} title="Edit task">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button className="icon-btn icon-btn-danger" onClick={handleDelete} title="Delete task">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </button>
        </div>
      </div>

      <h3 className={`task-title ${task.status === "done" ? "task-title-done" : ""}`}>
        {task.title}
      </h3>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-footer">
        <span className={`task-due ${overdue ? "task-due-overdue" : ""}`}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          {overdue && <span>Overdue · </span>}
          {formatDate(task.dueDate)}
        </span>

        {next && (
          <button
            className="btn-advance"
            onClick={() => onStatusChange(task._id, next)}
            title={`Move to ${statusConfig[next].label}`}
          >
            {next === "in progress" ? "Start" : "Complete"} →
          </button>
        )}
      </div>
    </div>
  );
}
