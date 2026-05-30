const express = require("express");
const router = express.Router();

const { summarizeMeeting } = require("../controllers/meetingController");

// NLP API Route
router.get("/summarize", (req, res) => {
    res.json({
        message: "Meeting summarize endpoint is running. Send a POST request with a text field to generate a summary."
    });
});

router.post("/summarize", summarizeMeeting);

module.exports = router;
