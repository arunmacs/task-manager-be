import { Request, Response } from "express";
import { dotEnvConfig } from "../config/dotEnvConfig";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { IUser, User } from "../models/user";

const jwtSecret = dotEnvConfig.jwtSecret;

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({
        message: "Name, email, and password are required for registration.",
      });
    }

    const existingUser: IUser | null = await User.findOne({ email });

    if (existingUser) {
      return res
        .status(409)
        .json({ message: "A user with that email address already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: newUser?.id }, jwtSecret, {
      expiresIn: "7d",
    });

    const userResponse: any = newUser.toObject();
    delete userResponse?.password;

    res.status(201).json({
      message: "Account created successfully.",
      token,
      user: userResponse,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      message: "An unexpected server error occurred during registration.",
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required for login." });
    }

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const isPasswordMatched = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (!isPasswordMatched) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = jwt.sign({ id: existingUser.id }, jwtSecret, {
      expiresIn: "7d",
    });

    const userObject: any = existingUser.toObject();
    delete userObject.password;

    res.status(200).json({
      user: userObject,
      token,
      message: "Authentication successful.",
    });
  } catch (error) {
    console.error("Login error:", error);
    return res
      .status(500)
      .json({ message: "An unexpected server error occurred during login." });
  }
};
