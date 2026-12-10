document.addEventListener("DOMContentLoaded", () => {

    // Prevent duplicate chatbot widgets
    if (document.getElementById("ecobite-chat-button")) return;

    const isChatbotLocal =
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1";

    const CHATBOT_API_URL = isChatbotLocal
        ? "http://localhost:5000/api/chatbot"
        : "https://ecobites-chi.vercel.app/api/chatbot";

    const widget = document.createElement("div");

    widget.innerHTML = `
        <button id="ecobite-chat-button"
                aria-label="Open EcoBite Assistant">
            💬
        </button>

        <div id="ecobite-chat-window">

            <div class="ecobite-chat-header">
                <div>
                    <h3>EcoBite Assistant 🌱</h3>
                    <p>Here to help you!</p>
                </div>

                <button id="ecobite-chat-close"
                        aria-label="Close chat">
                    &times;
                </button>
            </div>

            <div id="ecobite-chat-messages"
                 aria-live="polite">
                <div class="ecobite-message ecobite-bot">
                    Hi! Welcome to EcoBite! 🌱
                    How can I help you today?
                </div>
            </div>

            <form class="ecobite-chat-input"
                  id="ecobite-chat-form">

                <input
                    type="text"
                    id="ecobite-chat-text"
                    placeholder="Ask me anything..."
                    autocomplete="off"
                    required
                />

                <button type="submit"
                        id="ecobite-chat-send"
                        aria-label="Send message">
                    ➤
                </button>

            </form>
        </div>
    `;

    document.body.appendChild(widget);

    const openButton = document.getElementById(
        "ecobite-chat-button"
    );

    const closeButton = document.getElementById(
        "ecobite-chat-close"
    );

    const chatWindow = document.getElementById(
        "ecobite-chat-window"
    );

    const form = document.getElementById(
        "ecobite-chat-form"
    );

    const input = document.getElementById(
        "ecobite-chat-text"
    );

    const messages = document.getElementById(
        "ecobite-chat-messages"
    );

    const sendButton = document.getElementById(
        "ecobite-chat-send"
    );

    const history = [];

    openButton.addEventListener("click", () => {
        chatWindow.classList.add("open");
        input.focus();
    });

    closeButton.addEventListener("click", () => {
        chatWindow.classList.remove("open");
    });

    function addMessage(text, sender) {
        const message = document.createElement("div");

        message.className =
            `ecobite-message ecobite-${sender}`;

        // Use textContent to prevent HTML injection.
        message.textContent = text;

        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const message = input.value.trim();

        if (!message || sendButton.disabled) return;

        addMessage(message, "user");
        input.value = "";

        sendButton.disabled = true;

        const loading = document.createElement("div");
        loading.className = "ecobite-message ecobite-bot";
        loading.textContent = "EcoBite is typing...";
        messages.appendChild(loading);
        messages.scrollTop = messages.scrollHeight;

        try {
            const response = await fetch(CHATBOT_API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message,
                    history
                })
            });

            const data = await response.json().catch(() => ({}));

            loading.remove();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Request failed");
            }

            addMessage(data.reply, "bot");

            history.push(
                { role: "user", text: message },
                { role: "model", text: data.reply }
            );

            // Keep the latest conversation messages.
            if (history.length > 10) {
                history.splice(0, history.length - 10);
            }

        } catch (error) {
            loading.remove();

            addMessage(
                "Sorry! I'm having trouble connecting. Please try again.",
                "bot"
            );

            console.error("Chatbot error:", error);

        } finally {
            sendButton.disabled = false;
            input.focus();
        }
    });

});