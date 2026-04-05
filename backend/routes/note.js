import express from "express";
import { getNote, updateNote } from "../controllers/noteController.js";
import protect from "../middlewares/authMiddlewares.js";

const router = express.Router();

router.get("/:roomId", protect, getNote);
router.put("/:roomId", protect, updateNote);

export default router;