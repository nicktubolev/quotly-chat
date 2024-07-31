import { Schema, model } from "mongoose";

const ChatSchema = new Schema({
  createdAt: { type: Date, required: true, default: Date.now },
  messages: [{ type: Schema.ObjectId, ref: "Message" }],
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  avatar: { type: String, required: true },
});

ChatSchema.pre("remove", async function (next) {
  await MessageModel.deleteMany({ _id: { $in: this.messages } });
});

const ChatModel = model("Chat", ChatSchema);
export default ChatModel;
