export type Priority = "low" | "medium" | "high";

export type Status = "to do" | "in progress" | "done";

export interface Task {
  _id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: Priority;
  status: Status;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  fullName?: string;
  token: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  fullName: string;
  email: string;
  password: string;
}
