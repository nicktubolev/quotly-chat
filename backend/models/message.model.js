import { Schema, model } from "mongoose";

const MessageSchema = new Schema({
  createdAt: { type: Date, required: true, default: Date.now },
  text: { type: String, required: true },
  chatId: { type: Schema.Types.ObjectId, ref: "Chat", required: true },
  isMy: { type: Boolean, required: true, default: true },
});

const MessageModel = model("Message", MessageSchema);
export default MessageModel;
