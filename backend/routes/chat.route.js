import express from "express";
import chatController from "../controllers/chat.controller.js";

const router = express.Router();

router.get("/", chatController.getAll);
router.get("/:id", chatController.getById);
router.post("/", chatController.create);
router.put("/:id", chatController.update);
router.patch("/:id/add-message", chatController.addMessage);
router.delete("/:id", chatController.delete);

export default router;
