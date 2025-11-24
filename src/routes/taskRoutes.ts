import { Router } from "express";
import { getTaskById, getTasks } from "../controllers/taskController";

const taskRoutes: Router = Router();

taskRoutes.get("/", getTasks);
taskRoutes.get("/:id", getTaskById);
taskRoutes.post("/", () => {});
taskRoutes.put("/:id", () => {});
taskRoutes.delete("/", () => {});

export default taskRoutes