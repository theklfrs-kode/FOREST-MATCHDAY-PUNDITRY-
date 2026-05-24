
const players = [
    "Stuart Pearce",
    "Brian Clough",
    "Des Walker",
    "Roy Keane",
    "Stan Collymore",
    "Brennan Johnson",
    "Chris Wood",
    "Morgan Gibbs-White",
    "Nigel Clough",
    "John Robertson",
    "Stuart Broad",
    "Peter Shilton"
];

const topics = [
    "space travel",
    "cooking",
    "pirates",
    "dinosaurs",
    "supermarkets",
    "wrestling",
    "disco music",
    "spy movies",
    "weather forecasts",
    "gardening",
    "heavy metal",
    "science fiction",
    "haunted houses",
    "fast food",
    "ancient Rome",
    "time travel",
    "underwater exploration"
];

const punTemplates = [
    (player, topic) => `${player} stars in a documentary about ${topic}.`,
    (player, topic) => `A tabloid reveals ${player}'s secret obsession with ${topic}.`,
    (player, topic) => `${player} launches a business specialising in ${topic}.`,
    (player, topic) => `${player} accidentally becomes world champion of ${topic}.`
];

const historyEl = document.getElementById("history");
const archiveEl = document.getElementById("archive");

let currentTopic = null;

function generatePun() {
    const player = players[Math.floor(Math.random() * players.length)];
    const topic = topics[Math.floor(Math.random() * topics.length)];
    const template = punTemplates[Math.floor(Math.random() * punTemplates.length)];

    const example = template(player, topic);

    document.getElementById("playerName").innerText = player;
    document.getElementById("topicName").innerText = topic.toUpperCase();
    document.getElementById("examplePun").innerText = example;

    currentTopic = {
        player,
        topic,
        example
    };

    saveHistory(currentTopic);
}

function saveHistory(entry) {
    const li = document.createElement("li");
    li.innerText = `${entry.player} — ${entry.topic}`;
    historyEl.prepend(li);

    const history = JSON.parse(localStorage.getItem("forestPunHistory") || "[]");
    history.unshift(entry);
    localStorage.setItem("forestPunHistory", JSON.stringify(history));
}

function loadHistory() {
    const history = JSON.parse(localStorage.getItem("forestPunHistory") || "[]");

    history.forEach(entry => {
        const li = document.createElement("li");
        li.innerText = `${entry.player} — ${entry.topic}`;
        historyEl.appendChild(li);
    });
}

function saveUserPun() {
    const text = document.getElementById("userPun").value.trim();

    if (!text || !currentTopic) return;

    const entry = {
        ...currentTopic,
        pun: text
    };

    const archive = JSON.parse(localStorage.getItem("forestPunArchive") || "[]");
    archive.unshift(entry);
    localStorage.setItem("forestPunArchive", JSON.stringify(archive));

    document.getElementById("userPun").value = "";

    renderArchive();
}

function renderArchive() {
    archiveEl.innerHTML = "";

    const archive = JSON.parse(localStorage.getItem("forestPunArchive") || "[]");

    archive.forEach(item => {
        const div = document.createElement("div");
        div.className = "archive-entry";

        div.innerHTML = `
            <strong>${item.player}</strong> — ${item.topic}<br>
            <em>${item.pun}</em>
        `;

        archiveEl.appendChild(div);
    });
}

document.getElementById("generateBtn").addEventListener("click", generatePun);
document.getElementById("savePunBtn").addEventListener("click", saveUserPun);

loadHistory();
renderArchive();
generatePun();
