import express from "express";
import messageController from "../controllers/message.controller.js";

const router = express.Router();

router.get("chat/{chatId}/", messageController.getAllByChat);
router.post("/chat/{chatId}", messageController.create);

export default router;
