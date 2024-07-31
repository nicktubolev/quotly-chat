import ApiException from "../exceptions/api.exception.js";
import messageService from "../services/message.service.js";

class MessageController {
  async getAllByChat(req, res, next) {
    try {
      const { searchTerm } = req.query;
      const { chatId } = req.params;
      const messages = await messageService.getAllByChat(chatId, searchTerm);
      return res.json(messages);
    } catch (e) {
      next(e);
    }
  }

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const message = await messageService.getById(id);

      if (!message) {
        throw ApiException.NotFound();
      }

      res.json(message);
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

      const message = req.body;
      const createdMessage = await messageService.create(message);
      return res.json(createdMessage);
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

      const updatedMessageFields = req.body;
      const messageId = req.params.id;

      const updatedMessage = await messageService.update(
        messageId,
        updatedMessageFields
      );

      if (!updatedMessage) {
        throw ApiException.NotFound();
      }

      return res.json(updatedMessage);
    } catch (e) {
      next(e);
    }
  }
}

export default new MessageController();
