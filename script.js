// ==============================
// BALLER NAVIGATION
// ==============================

function showChat() {
    document.getElementById("home-screen").style.display = "none";
    document.getElementById("chat-screen").style.display = "block";
}

function goHome() {
    document.getElementById("chat-screen").style.display = "none";
    document.getElementById("home-screen").style.display = "block";
}

function openFeature(feature) {
    alert(feature + " is coming soon, Manager! ⚽");
}


// ==============================
// BALLER AI CONNECTION
// ==============================

async function sendMessage() {

    const input = document.getElementById("user-input");
    const chat = document.getElementById("chat-messages");

    const message = input.value.trim();

    if (message === "") {
        return;
    }

    // Display user's message
    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = message;

    chat.appendChild(userMessage);

    input.value = "";
    chat.scrollTop = chat.scrollHeight;

    // Display loading message
    const loading = document.createElement("div");
    loading.className = "bot-message";
    loading.textContent = "BALLER is thinking... ⚽";

    chat.appendChild(loading);
    chat.scrollTop = chat.scrollHeight;

    try {

        const response = await fetch(
            "https://baller-brain.habeebyahyah31.workers.dev",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: message
                })
            }
        );

        const data = await response.json();

        if (!response.ok || data.error) {
            throw new Error(
                data.error || "Request failed"
            );
        }

        loading.textContent =
            data.reply || "I couldn't generate a response.";

    } catch (error) {

        console.error("BALLER connection error:", error);

        loading.textContent =
            "Sorry, Manager. I couldn't connect to my AI brain. Please try again.";
    }

    chat.scrollTop = chat.scrollHeight;
}
