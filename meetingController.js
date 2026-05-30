exports.summarizeMeeting = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) {
            return res.status(400).json({ message: "Text is required" });
        }

        // STEP 1: Clean text
        const cleanText = text.toLowerCase();

        // STEP 2: Split sentences properly
        const sentences = text.split(".").map(s => s.trim()).filter(s => s.length > 0);

        // STEP 3: Summary (better version)
        const summary = sentences.slice(0, 2).join(". ") + ".";

        // STEP 4: Task Extraction (NLP logic)
        const tasks = sentences.filter(s =>
            s.toLowerCase().includes("will") ||
            s.toLowerCase().includes("should") ||
            s.toLowerCase().includes("assign") ||
            s.toLowerCase().includes("complete") ||
            s.toLowerCase().includes("done")
        );

        // STEP 5: Keyword Extraction (FIXED)
        const keywords = [...new Set(
            cleanText
                .replace(/[.,]/g, "")   // remove punctuation
                .split(" ")
                .filter(word => word.length > 4)
        )];

        // FINAL RESPONSE
        res.json({
            summary,
            tasks,
            keywords
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};