import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Allow requests from frontend

// Or allow all origins (less secure, okay for hackathon/dev)
app.use(cors());
app.use(express.json());

// MongoDB connection
// mongoose.connect(process.env.MONGO_URI, {
//   dbName: "agentX",
// });
// mongoose.connection.once("open", () => console.log("MongoDB connected"));

// const MessageSchema = new mongoose.Schema({
//   text: String,
//   priority: String,
//   summary: String,
//   createdAt: { type: Date, default: Date.now },
// });
// const Message = mongoose.model("Message", MessageSchema);

// Routes
app.post("/api/messages", async (req, res) => {
  try {
    const msg = await Message.create(req.body);
    await fetch("http://localhost:5678/webhook/intake", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg.text }),
    });
    res.json(msg);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/api/messages", async (req, res) => {
  try {
    const msgs = await Message.find().sort({ createdAt: -1 });
    res.json(msgs);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`),
);
