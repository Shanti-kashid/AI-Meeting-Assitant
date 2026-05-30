const mongoose = require("mongoose");

const meetingSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  summary: String,
  tasks: [String],
  keywords: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Meeting", meetingSchema);