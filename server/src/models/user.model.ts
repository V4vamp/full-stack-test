import { Schema, model, models, Document } from "mongoose";

export interface User extends Document {
  fullName: string;
  email: string;
  password: string;
};

const userSchema = new Schema<User>(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const UserModel = models.User || model<User>("User", userSchema);
