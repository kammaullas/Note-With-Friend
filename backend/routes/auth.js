import express from "express";
import { register, login, getMe } from "../controllers/authController.js";
import protect from "../middlewares/authMiddlewares.js";

const router = express.Router();

// 🔐 Auth Routes
router.post("/register", register);
router.post("/login", login);

// 👤 Protected Route
router.get("/me", protect, getMe);

export default router;