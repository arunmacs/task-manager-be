import { Model, Schema, Types, model } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  password: string;
  displayPicture?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    displayPicture: { type: String, required: false },
  },
  { timestamps: true }
);

export const User: Model<IUser> = model("User", userSchema);
