import { Router } from "express";
import * as auth from "../controllers/auth.controller";
import * as tasks from "../controllers/task.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

// Auth Routes
router.post("/signup", auth.signup);
router.get("/verify/:token", auth.verifyEmail);
router.post("/login", auth.login);

// CRUD Routes (Protected)
router.post("/tasks", authenticate, tasks.createTask);
router.get("/tasks", authenticate, tasks.getTasks);
router.put("/tasks/:id", authenticate, tasks.updateTask);
router.delete("/tasks/:id", authenticate, tasks.deleteTask);

export default router;