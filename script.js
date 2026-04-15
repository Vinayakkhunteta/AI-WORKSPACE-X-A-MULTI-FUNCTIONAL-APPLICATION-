// Section switch
function showSection(id) {
    document.querySelectorAll('.section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
}

// Sentiment
async function checkSentiment() {
    let text = document.getElementById("sentText").value;
    let res = await fetch('/sentiment', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({text})
    });
    let data = await res.json();
    document.getElementById("sentResult").innerText = data.result;
}

// Summarizer
async function summarizeText() {
    let text = document.getElementById("sumText").value;
    let res = await fetch('/summarize', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({text})
    });
    let data = await res.json();
    document.getElementById("sumResult").innerText = data.result;
}

// Chatbot
async function chatAI() {
    let text = document.getElementById("chatInput").value;
    let res = await fetch('/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({text})
    });
    let data = await res.json();
    document.getElementById("chatResult").innerText = data.result;
}

// Speech
function startListening() {
    let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Not supported");
        return;
    }

    let recognition = new SpeechRecognition();
    recognition.start();

    recognition.onresult = function(event) {
        document.getElementById("voiceResult").innerText =
            event.results[0][0].transcript;
    };
}

