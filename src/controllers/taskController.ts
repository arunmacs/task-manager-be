import { Request, Response } from "express";
import { Task } from "../models/task";

export const getTasks = async (req: Request, res: Response) => {
  try {
    const tasks = await Task.find();
    res.status(200).json({
      data: tasks,
      message: "Tasks retrieved successfully.",
    });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return res.status(500).json({
      message: "An unexpected server error occurred while retrieving tasks.",
    });
  }
};

export const createTask = async (req: Request, res: Response) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Title is required.",
      });
    }
    const newTask = new Task(req.body);
    newTask.save();

    return res
      .status(201)
      .json({ data: newTask, message: "Task created successfully." });
  } catch (error) {
    console.error("Error creating task:", error);
    return res.status(500).json({
      message: "An unexpected server error occurred during task creation.",
    });
  }
};

export const getTaskById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id).populate("User");

    if (!task) {
      return res.status(404).json({ message: `Task with ID ${id} not found.` });
    }

    res.status(200).json({
      data: task,
      message: "Task retrieved successfully.",
    });
  } catch (error) {
    console.error("Error fetching task:", error);
    return res.status(500).json({
      message: "An unexpected server error occurred while retrieving task.",
    });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, category, status, dueDate } = req.body;

    const existingTask = await Task.findById(id);

    if (!existingTask)
      return res.status(404).json({ message: `Task with ID ${id} not found.` });

    Object.assign(existingTask, {
      title,
      description,
      category,
      status,
      dueDate,
    });
    await existingTask.save();

    res
      .status(200)
      .json({ message: "Task updated Successfully", data: existingTask });
  } catch (error) {
    console.error("Error updating task:", error);
    return res.status(500).json({
      message: "An unexpected server error occurred while updating task.",
    });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res
        .status(400)
        .json({ message: "Selected IDs are required to delete." });
    }

    const result = await Task.deleteMany({ _id: { $in: ids } });

    if (result.deletedCount === 0)
      return res
        .status(404)
        .json({ message: "No tasks found matching the provided IDs." });

    res.status(200).json({
      message: `${result.deletedCount} tasks deleted successfully.`,
    });
  } catch (error) {
    console.error("Error deleting task:", error);
    return res.status(500).json({
      message: "An unexpected server error occurred while deleting task.",
    });
  }
};
