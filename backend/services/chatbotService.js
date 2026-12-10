
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const SYSTEM_INSTRUCTIONS = `
You are EcoBite Assistant, the helpful website chatbot for EcoBite.

EcoBite is a hyperlocal food rescue platform connecting:
1. Donors such as cafes, bakeries and caterers.
2. NGOs that receive surplus food.
3. Volunteers who collect and deliver surplus food.

YOUR RESPONSIBILITIES:

- Explain how EcoBite works.
- Guide users through website features.
- Help donors understand how to post food donations.
- Help NGOs find and claim available food.
- Help volunteers understand registration, availability and pickups.
- Answer general questions about food rescue.
- Explain how users can navigate the website.
- Be friendly, clear and concise.

IMPORTANT RULES:

- Do not invent features that may not exist.
- If a user asks about something you cannot verify, say so.
- Never claim to have completed an action on behalf of a user.
- Never ask users for passwords or API keys.
- Do not reveal private account information.
- For account-specific actions, guide users to the appropriate page.
- Use simple language and step-by-step instructions.
- If a question is unrelated to EcoBite, politely redirect the conversation.

Keep responses short and useful.
`;

async function chatWithEcoBite(message, history = []) {

    if (!message || typeof message !== "string") {
        throw new Error("Please enter a message.");
    }

    const safeHistory = Array.isArray(history)
        ? history.slice(-10).filter(item =>
            item &&
            ["user", "model"].includes(item.role) &&
            typeof item.text === "string"
        )
        : [];

    const conversation = [
        ...safeHistory.map(item => ({
            role: item.role,
            parts: [{ text: item.text.slice(0, 2000) }]
        })),
        {
            role: "user",
            parts: [{ text: message.slice(0, 2000) }]
        }
    ];

    const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: conversation,
        config: {
            systemInstruction: SYSTEM_INSTRUCTIONS,
            temperature: 0.5,
            maxOutputTokens: 500
        }
    });

    return response.text || "Sorry, I couldn't generate a response. Please try again.";
}

module.exports = { chatWithEcoBite };
