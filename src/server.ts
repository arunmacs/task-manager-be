import dotenv from "dotenv";
import path from "path";
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import errorHandler from "./middleware/errorHandler";
import authRoutes from "./routes/authRoutes";
import taskRoutes from "./routes/taskRoutes";
import { dotEnvConfig } from "./config/dotEnvConfig";
import connectDB from "./config/db";

const port = dotEnvConfig.port;
const app = express();

const startServer = async () => {
  try {
    // DB Connection
    await connectDB();

    // Middlewares
    app.use(
      cors({
        credentials: true,
        origin: [
          "http://localhost:3000",
          "http://localhost:3001",
          "http://localhost:5174",
          "http://localhost:5173",
        ],
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
      })
    );
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Cache -management
    app.disable("etag");
    app.use((req: Request, res: Response, next: NextFunction) => {
      res.setHeader(
        "Cache-Control",
        "no-store, no-cache, must-revalidate, proxy-revalidate"
      );
      res.setHeader("Pragme", "no-cache");
      res.setHeader("Expires", 0);
      next();
    });

    // Routes
    app.use("/api/auth", authRoutes);
    app.use("/api/tasks", taskRoutes);

    // Error handler
    app.use(errorHandler);

    app.use(express.static(path.join(__dirname, "public")));
    app.get("/{*splat}", (req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, "views", "index.html"));
    });

    app.listen(port, () => {
      console.log(`Server running on port: ${port}...!`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
