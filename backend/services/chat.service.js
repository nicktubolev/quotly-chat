import ApiException from "../exceptions/api.exception.js";
import chatModel from "../models/chat.model.js";
import messageModel from "../models/message.model.js";
import { AvatarGenerator } from "random-avatar-generator";

class ChatService {
  async getAll(searchTerm) {
    const query = {};

    if (!(searchTerm === "undefined") && searchTerm) {
      const terms = searchTerm.split(" ").filter((term) => term.trim() !== "");

      query.$or = terms.map((term) => ({
        $or: [
          { firstName: { $regex: term, $options: "i" } },
          { lastName: { $regex: term, $options: "i" } },
        ],
      }));
    }

    const chats = await chatModel.find(query).populate("messages");

    return chats;
  }

  async getById(id) {
    const chat = await chatModel.findById(id).populate("messages");
    return chat;
  }

  async create(chat) {
    const same = await chatModel.findOne({
      firstName: chat.firstName,
      lastName: chat.lastName,
    });

    if (same) {
      throw ApiException.BadRequest("Chat with this name already exist");
    }

    const generator = new AvatarGenerator();

    return await chatModel.create({
      ...chat,
      avatar: generator.generateRandomAvatar(),
    });
  }

  async addMessage(chatId, message) {
    const newMessage = await messageModel.create({ ...message, chatId });

    return await chatModel
      .findByIdAndUpdate(
        chatId,
        {
          $push: { messages: newMessage },
        },
        { new: true }
      )
      .populate("messages");
  }

  async update(chatId, updatedChatFields) {
    return await chatModel.findByIdAndUpdate(chatId, updatedChatFields, {
      new: true,
    });
  }

  async remove(chatId) {
    return await chatModel.findOneAndDelete({ _id: chatId });
  }
}

export default new ChatService();
