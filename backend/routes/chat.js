import express from "express";
import Chat from "../models/Chat.js";

const router = express.Router();

router.get("/:roomId", async (req, res) => {
    const chats = await Chat.find({ roomId: req.params.roomId }).sort({ createdAt: 1 });
    res.json(chats);
});

export default router;