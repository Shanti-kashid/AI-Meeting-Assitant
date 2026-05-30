const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Meeting = require("./models/Meeting");

const app = express();

app.use(cors());
app.use(express.json());

// 🟢 IMPORTANT: connect FIRST then start server
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });

  } catch (error) {
    console.log("MongoDB Connection Error:", error);
  }
}

// ---------------- API ----------------
app.post("/api/meeting/summarize", async (req, res) => {
  try {
    const { text } = req.body;

    const sentences = text.split(".");
    const summary = sentences.slice(0, 2).join(". ").trim();

    const tasks = text
      .split(".")
      .filter(s => s.toLowerCase().includes("will"))
      .map(s => s.trim())
      .filter(Boolean);

    const keywords = [...new Set(
      text
        .toLowerCase()
        .replace(/[.,]/g, "")
        .split(" ")
        .filter(w => w.length > 3)
    )];

    const meeting = new Meeting({
      text,
      summary,
      tasks,
      keywords
    });

    await meeting.save();

    res.json({ summary, tasks, keywords });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/", (req, res) => {
  res.send("AI Meeting Assistant Backend Running");
});

startServer();