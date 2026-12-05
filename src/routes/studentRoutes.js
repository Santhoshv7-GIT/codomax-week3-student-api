import { Router } from "express";
import { validateStudentPayload } from "../utils/validateStudent.js";

function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export function createStudentRouter(repository) {
  const router = Router();

  // Retrieve all students (with optional search & department filter)
  router.get("/", async (req, res, next) => {
    try {
      const search = typeof req.query.search === "string" ? req.query.search : "";
      const department =
        typeof req.query.department === "string" ? req.query.department : "";
      const students = await repository.findAll({ search, department });
      res.json({ count: students.length, data: students });
    } catch (error) {
      next(error);
    }
  });

  // Retrieve a single student by ID
  router.get("/:id", async (req, res, next) => {
    try {
      const id = parseId(req.params.id);
      if (!id) {
        return res.status(400).json({ error: "Invalid student ID." });
      }
      const student = await repository.findById(id);
      if (!student) {
        return res.status(404).json({ error: "Student not found." });
      }
      res.json({ data: student });
    } catch (error) {
      next(error);
    }
  });

  // Register a new student
  router.post("/", async (req, res, next) => {
    try {
      const { isValid, errors, data } = validateStudentPayload(req.body);
      if (!isValid) {
        return res.status(400).json({ error: "Validation failed.", details: errors });
      }
      const created = await repository.create(data);
      res.status(201).json({
        message: "Student registered successfully.",
        data: created,
      });
    } catch (error) {
      next(error);
    }
  });

  // Update an existing student
  router.put("/:id", async (req, res, next) => {
    try {
      const id = parseId(req.params.id);
      if (!id) {
        return res.status(400).json({ error: "Invalid student ID." });
      }
      const { isValid, errors, data } = validateStudentPayload(req.body);
      if (!isValid) {
        return res.status(400).json({ error: "Validation failed.", details: errors });
      }
      const updated = await repository.update(id, data);
      if (!updated) {
        return res.status(404).json({ error: "Student not found." });
      }
      res.json({
        message: "Student updated successfully.",
        data: updated,
      });
    } catch (error) {
      next(error);
    }
  });

  // Delete a student
  router.delete("/:id", async (req, res, next) => {
    try {
      const id = parseId(req.params.id);
      if (!id) {
        return res.status(400).json({ error: "Invalid student ID." });
      }
      const deleted = await repository.remove(id);
      if (!deleted) {
        return res.status(404).json({ error: "Student not found." });
      }
      res.json({ message: "Student deleted successfully." });
    } catch (error) {
      next(error);
    }
  });

  return router;
}
