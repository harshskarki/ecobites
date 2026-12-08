
const express = require("express");
const router = express.Router();

const { chatWithEcoBite } = require("../services/chatbotService");

// POST /api/chatbot
router.post("/", async (req, res) => {
    try {
        const { message, history } = req.body;

        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a message."
            });
        }

        const reply = await chatWithEcoBite(
            message.trim(),
            history
        );

        res.json({
            success: true,
            reply
        });

    } catch (error) {
        console.error("Chatbot error:", error);

        res.status(500).json({
            success: false,
            message: "The EcoBite assistant is temporarily unavailable."
        });
    }
});

module.exports = router;
    