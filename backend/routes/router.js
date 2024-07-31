import express from "express";
import messages from "./messages.route.js";
import chats from "./chat.route.js";

const router = express.Router();

router.use("/messages", messages);
router.use("/chats", chats);

export default router;
