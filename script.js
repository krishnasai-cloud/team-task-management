
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");
const voiceBtn = document.getElementById("voiceBtn");
const clearChat = document.getElementById("clearChat");

// Display messages
function addMessage(message, sender) {
    const div = document.createElement("div");
    div.classList.add("message", sender);
    div.textContent = message;

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Basic demo responses.
// Replace this function with your actual AI backend API.
function getAIResponse(question) {
    const q = question.toLowerCase();

    if (q.includes("sleep")) {
        return "Maintaining a regular sleep schedule, limiting caffeine late in the day, and reducing screen time before bed may support better sleep.";
    }

    if (q.includes("stress")) {
        return "Consider regular physical activity, relaxation exercises, and talking to someone you trust. If stress persists, consider professional support.";
    }

    if (q.includes("food") || q.includes("eat") || q.includes("diet")) {
        return "A balanced diet generally includes vegetables, fruits, whole grains, protein sources, and adequate water.";
    }

    if (q.includes("headache")) {
        return "Headaches can have many causes. Rest and hydration may help some mild headaches. Seek medical advice if headaches are severe, persistent, or unusual.";
    }

    return "Thank you for sharing your question. I can provide general health information, but I cannot diagnose medical conditions. Please consult a healthcare professional for personalized advice.";
}

// Handle chat submission
chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const question = userInput.value.trim();

    if (!question) return;

    addMessage(question, "user");
    userInput.value = "";

    setTimeout(() => {
        const response = getAIResponse(question);
        addMessage(response, "bot");
    }, 500);
});

// Suggested questions
document.querySelectorAll(".suggestion").forEach(button => {
    button.addEventListener("click", () => {
        userInput.value = button.textContent;
        chatForm.requestSubmit();
    });
});

// Clear chat
clearChat.addEventListener("click", () => {
    chatMessages.innerHTML = "";

    addMessage(
        "Hello! I'm Nirula, your AI health assistant. How can I help you today?",
        "bot"
    );
});

// Voice input using browser speech recognition
const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    voiceBtn.addEventListener("click", () => {
        recognition.start();
    });

    recognition.onstart = () => {
        voiceBtn.classList.add("listening");
        voiceBtn.textContent = "🔴";
    };

    recognition.onresult = event => {
        const transcript = event.results[0][0].transcript;
        userInput.value = transcript;
        chatForm.requestSubmit();
    };

    recognition.onend = () => {
        voiceBtn.classList.remove("listening");
        voiceBtn.textContent = "🎙️";
    };

    recognition.onerror = () => {
        addMessage(
            "Voice recognition could not start. Please check microphone permissions.",
            "bot"
        );
    };

} else {
    voiceBtn.disabled = true;
    voiceBtn.title = "Voice recognition is not supported in this browser.";
}

// Text-to-speech
function speakMessage(message) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-IN";
    speech.rate = 1;

    window.speechSynthesis.speak(speech);
}
