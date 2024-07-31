import { validationResult } from "express-validator";
import ApiException from "../exceptions/api.exception.js";
import chatService from "../services/chat.service.js";

class ChatController {
  async getAll(req, res, next) {
    try {
      const { searchTerm } = req.query;
      const chats = await chatService.getAll(searchTerm);
      return res.json(chats);
    } catch (e) {
      next(e);
    }
  }

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const chat = await chatService.getById(id);

      if (!chat) {
        throw ApiException.NotFound();
      }

      res.json(chat);
    } catch (e) {
      next(e);
    }
  }

  async create(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        throw ApiException.BadRequest("Validation error", errors.array());
      }

      const chat = req.body;
      const createdChat = await chatService.create(chat);
      return res.json(createdChat);
    } catch (e) {
      next(e);
    }
  }

  async addMessage(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        throw ApiException.BadRequest("Validation error", errors.array());
      }

      const message = req.body;
      const chatId = req.params.id;

      const updatedChat = await chatService.addMessage(chatId, message);

      if (!updatedChat) {
        throw ApiException.NotFound();
      }

      return res.json(updatedChat);
    } catch (e) {
      next(e);
    }
  }

  async update(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        throw ApiException.BadRequest("Validation error", errors.array());
      }

      const updatedChatFields = req.body;
      const chatId = req.params.id;

      const updatedChat = await chatService.update(chatId, updatedChatFields);

      if (!updatedChat) {
        throw ApiException.NotFound();
      }

      return res.json(updatedChat);
    } catch (e) {
      next(e);
    }
  }

  async delete(req, res, next) {
    try {
      const chatId = req.params.id;

      const deletedChat = await chatService.remove(chatId);

      if (!deletedChat) {
        throw ApiException.NotFound();
      }

      return res.json(deletedChat);
    } catch (e) {
      next(e);
    }
  }
}

export default new ChatController();
