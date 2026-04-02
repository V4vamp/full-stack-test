import mongoose, { Schema, models, model, InferSchemaType } from "mongoose";

// export type Priority = "low" | "medium" | "high";

// export type Status = "to do" | "in progress" | "done";

// export type Task = {
//   title: string;
//   description: string;
//   dueDate: Date;
//   priority: Priority;
//   status: Status;
// };

// import { InferSchemaType } from "mongoose";

type Task = InferSchemaType<typeof taskSchema>;

const taskSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    dueDate: {
      type: Date,
      required: true,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      required: true,
    },
    status: {
      type: String,
      enum: ["to do", "in progress", "done"],
      required: true,
      default: "to do"
    },
  },
  {
    timestamps: true,
  },
);

export const TaskModel = models.Task || model("Task", taskSchema);
