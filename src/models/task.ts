import { model, Schema, Model } from "mongoose";

export interface ITask {
  _id?: Schema.Types.ObjectId;
  userId: Schema.Types.ObjectId;
  title: string;
  description?: string;
  status: "completed" | "pending";
  category: "work" | "personal" | "general";
  dueDate?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const taskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true },
    description: { type: String, required: false },
    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending",
    },
    category: {
      type: String,
      enum: ["work", "personal", "general"],
      default: "general",
    },
    dueDate: { type: String },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: false },
  },
  { timestamps: true }
);

export const Task: Model<ITask> = model("Task", taskSchema);
