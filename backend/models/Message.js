import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
  MessageID: { type: String, required: true },
  SenderName: { type: String, required: true },
  MessageText: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model("Message", MessageSchema);
