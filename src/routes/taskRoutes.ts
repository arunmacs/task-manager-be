import { Router } from "express";
import { createTask, deleteTask, getTaskById, getTasks, updateTask } from "../controllers/taskController";

const taskRoutes: Router = Router();

taskRoutes.get("/", getTasks);
taskRoutes.get("/:id", getTaskById);
taskRoutes.post("/", createTask);
taskRoutes.put("/:id", updateTask);
taskRoutes.delete("/", deleteTask);

export default taskRoutes