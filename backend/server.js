import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import Message from "./models/Message.js";

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to DB"))
  .catch((err) => console.error("DB connection error:", err));

// POST - send message
app.post("/messages", async (req, res) => {
  const { MessageID, SenderName, MessageText } = req.body;

  if (!MessageID || !SenderName || !MessageText) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const message = await Message.create({ MessageID, SenderName, MessageText });
  res.json(message);
});

// GET - all messages between two senders
app.get("/messages/:sender1/:sender2", async (req, res) => {
  const { sender1, sender2 } = req.params;

  const messages = await Message.find({
    SenderName: { $in: [sender1, sender2] }
  });
  res.json(messages);
});

app.listen(5000, () => console.log("Server started on port 5000"));
