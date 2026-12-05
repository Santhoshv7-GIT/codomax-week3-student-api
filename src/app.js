import cors from "cors";
import express from "express";
import { createStudentRouter } from "./routes/studentRoutes.js";

export function createApp({ repository, checkDb }) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/", (_req, res) => {
    res.json({
      service: "Codomax Student Management REST API",
      version: "1.0.0",
      endpoints: {
        health: "GET /api/health",
        listStudents: "GET /api/students",
        getStudent: "GET /api/students/:id",
        registerStudent: "POST /api/students",
        updateStudent: "PUT /api/students/:id",
        deleteStudent: "DELETE /api/students/:id",
      },
    });
  });

  app.get("/api/health", async (_req, res, next) => {
    try {
      await checkDb();
      res.json({ status: "ok", database: "connected" });
    } catch (error) {
      next(error);
    }
  });

  app.use("/api/students", createStudentRouter(repository));

  app.use((_req, res) => {
    res.status(404).json({ error: "Route not found." });
  });

  app.use((err, _req, res, _next) => {
    if (err?.code === "ER_DUP_ENTRY" || err?.status === 409) {
      return res.status(409).json({
        error: "A student with that roll number or email already exists.",
      });
    }
    const status = err?.status || 500;
    res.status(status).json({
      error: err?.message || "Internal server error.",
    });
  });

  return app;
}
