import ApiException from "../exceptions/api.exception.js";
import messageModel from "../models/message.model.js";

class MessageService {
  async getAll(searchTerm) {
    const pipeline = [];

    if (!(searchTerm === "undefined") && searchTerm) {
      pipeline.push({
        $match: {
          $or: [
            { name: { $regex: searchTerm, $options: "i" } },
            { description: { $regex: searchTerm, $options: "i" } },
          ],
        },
      });
    }

    const messages = await messageModel.aggregate(pipeline);

    return { messages };
  }

  async getById(id) {
    const message = await messageModel.findById(id);
    return message;
  }

  async create(message) {
    const same = await messageModel.findOne({ name: message.name });

    if (!message.name && same) {
      throw ApiException.BadRequest(
        "There is already an empty message. Fill it or delete to create a new one"
      );
    }

    if (same) {
      throw ApiException.BadRequest("Message with this name already exist");
    }

    return await messageModel.create(message);
  }

  async update(messageId, updatedMessageFields) {
    const same = await messageModel.findOne({
      name: updatedMessageFields.name,
    });

    if (same) {
      throw ApiException.BadRequest("Message with this name already exist");
    }

    return await messageModel.findByIdAndUpdate(
      messageId,
      updatedMessageFields,
      { new: true }
    );
  }

  async remove(messageId) {
    return await messageModel.findOneAndDelete({ _id: messageId });
  }
}

export default new MessageService();
