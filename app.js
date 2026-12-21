const MODES = {
  bestie: {
    name: "Bestie Mode",
    subtitle: "Your bubbly, smart study B-bot",
    pitch: 1.24,
    rate: 1.06,
    welcome: "Online and obsessed with your goals! Hey bestie, what are we crushing today?",
    replies: [
      "Ooh, love that energy! Pick one tiny goal first and I will hype you up like it's a viral moment.",
      "Okay, main-character study plan activated. Give me one task and let's knock it out in style!",
      "Zero stress, maximum sparkle. Want to run a quick 25-minute focus sprint together? I'm right here!"
    ]
  },
  study: {
    name: "Study Mode",
    subtitle: "Clear explanations & quick quizzes",
    pitch: 1.12,
    rate: 1.0,
    welcome: "Study sync complete! Paste a topic or note and I'll break it down or quiz you on it.",
    replies: [
      "Super simple lock-in formula: define it in one sentence, write one example, then quiz yourself without peeking.",
      "Let's split that into 3 bite-sized checkpoints. Finish checkpoint 1, and we'll celebrate and review!",
      "Ready for a rapid-fire 3-question check? Drop your topic and I'll bring the quiz energy."
    ]
  },
  focus: {
    name: "Focus Mode",
    subtitle: "Calm, minimal deep-work coach",
    pitch: 1.0,
    rate: 0.96,
    welcome: "Focus mode engaged. One task, timer running, extra tabs closed.",
    replies: [
      "One task only. Start the 25-minute timer now.",
      "Park distractions in Notes. Return to the main task.",
      "Clean work. Stay locked in until the chime."
    ]
  },
  soft: {
    name: "Soft Mode",
    subtitle: "Gentle check-ins & low-pressure pacing",
    pitch: 1.05,
    rate: 0.9,
    welcome: "Hey, take a slow breath. Even ten quiet minutes today counts as showing up.",
    replies: [
      "You don't have to finish everything tonight. Sip some water and pick one gentle step.",
      "So proud of you for checking in. Want to try a cozy 15-minute block instead?",
      "Rest is part of being smart too. Save your stopping point in Notes so tomorrow feels easy."
    ]
  }
};

// State
let currentMode = localStorage.getItem("lumiere_mode") || "bestie";
let voiceEnabled = localStorage.getItem("lumiere_voice") !== "off";
let selectedMinutes = 25;
let secondsLeft = selectedMinutes * 60;
let timerInterval = null;
let sessionsToday = Number(localStorage.getItem("lumiere_sessions") || 0);
let priorities = JSON.parse(localStorage.getItem("lumiere_priorities") || "[]");
let notes = JSON.parse(localStorage.getItem("lumiere_notes") || "[]");
let lastUserMessage = "";
let hasInteracted = false;

// Elements
const body = document.body;
const modeSubtitle = document.getElementById("modeSubtitle");
const assistantName = document.getElementById("assistantName");
const chatWindow = document.getElementById("chatWindow");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const timerDisplay = document.getElementById("timerDisplay");
const startTimerBtn = document.getElementById("startTimerBtn");
const resetTimerBtn = document.getElementById("resetTimerBtn");
const sessionsTodayEl = document.getElementById("sessionsToday");
const priorityInput = document.getElementById("priorityInput");
const addPriorityBtn = document.getElementById("addPriorityBtn");
const priorityList = document.getElementById("priorityList");
const notesDrawer = document.getElementById("notesDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const openNotesBtn = document.getElementById("openNotesBtn");
const closeNotesBtn = document.getElementById("closeNotesBtn");
const noteTextarea = document.getElementById("noteTextarea");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const notesList = document.getElementById("notesList");
const notesCount = document.getElementById("notesCount");
const micBtn = document.getElementById("micBtn");
const voiceToggleBtn = document.getElementById("voiceToggleBtn");
const voiceIcon = document.getElementById("voiceIcon");
const voiceLabel = document.getElementById("voiceLabel");
const voiceHint = document.getElementById("voiceHint");

// Voice Synthesis (bright, bubbly B-bot style tuning)
function pickBestBotVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const preferred = [
    "Google US English",
    "Microsoft Aria Online",
    "Microsoft Jenny Online",
    "Samantha",
    "Victoria",
    "Karen",
    "Zira",
    "Siri"
  ];
  for (const name of preferred) {
    const match = voices.find((v) => v.name.toLowerCase().includes(name.toLowerCase()));
    if (match) return match;
  }
  return voices.find((v) => v.lang && v.lang.startsWith("en")) || voices[0];
}

function speakReply(text) {
  if (!voiceEnabled || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const cfg = MODES[currentMode] || MODES.bestie;
    const chosenVoice = pickBestBotVoice();
    if (chosenVoice) utter.voice = chosenVoice;
    utter.pitch = cfg.pitch;
    utter.rate = cfg.rate;
    window.speechSynthesis.speak(utter);
  } catch (_) {}
}

function updateVoiceUI() {
  voiceIcon.textContent = voiceEnabled ? "🔊" : "🔇";
  voiceLabel.textContent = voiceEnabled ? "Voice On" : "Muted";
  voiceHint.textContent = voiceEnabled ? "Speaking & listening ready" : "Voice muted (text only)";
}

voiceToggleBtn.addEventListener("click", () => {
  hasInteracted = true;
  voiceEnabled = !voiceEnabled;
  localStorage.setItem("lumiere_voice", voiceEnabled ? "on" : "off");
  updateVoiceUI();
  if (!voiceEnabled && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  } else {
    speakReply("Voice is on! Ready to hype you up.");
  }
});

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => pickBestBotVoice();
}

// Initialize Mode
function setMode(mode, shouldSpeak = true) {
  currentMode = MODES[mode] ? mode : "bestie";
  localStorage.setItem("lumiere_mode", currentMode);
  body.setAttribute("data-mode", currentMode);
  modeSubtitle.textContent = MODES[currentMode].subtitle;
  assistantName.textContent = MODES[currentMode].name;

  document.querySelectorAll(".mode-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === currentMode);
  });

  addMessage(MODES[currentMode].welcome, "bot", shouldSpeak && hasInteracted);
}

function addMessage(text, sender = "bot", shouldSpeak = true) {
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.textContent = text;
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  if (sender === "bot" && shouldSpeak) {
    speakReply(text);
  }
}

function generateLocalReply(userText) {
  const lower = userText.toLowerCase();
  if (lower.includes("save") && lower.includes("note")) {
    if (lastUserMessage) {
      addNote(lastUserMessage);
      return "Saved that straight to your Study Notes drawer! Organized icon behavior.";
    }
    return "Send me the note you want saved first, or pop open the Notes drawer to jot it down!";
  }
  if (lower.includes("timer") || lower.includes("focus block")) {
    if (!timerInterval) startTimer();
    return `Timer started for ${selectedMinutes} minutes! Let's lock in, bestie.`;
  }
  if (lower.includes("pep talk")) {
    return "You are literally building real tech skills ahead of the game! Every 25-minute block counts—now go show that to-do list who's boss!";
  }
  const pool = MODES[currentMode].replies;
  return pool[Math.floor(Math.random() * pool.length)];
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  hasInteracted = true;
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage(text, "user", false);
  if (!text.toLowerCase().includes("save my last message")) {
    lastUserMessage = text;
  }
  chatInput.value = "";
  setTimeout(() => {
    addMessage(generateLocalReply(text), "bot", true);
  }, 260);
});

document.querySelectorAll(".chip-btn").forEach((chip) => {
  chip.addEventListener("click", () => {
    hasInteracted = true;
    const prompt = chip.dataset.prompt;
    addMessage(prompt, "user", false);
    setTimeout(() => {
      addMessage(generateLocalReply(prompt), "bot", true);
    }, 220);
  });
});

document.querySelectorAll(".mode-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    hasInteracted = true;
    setMode(btn.dataset.mode, true);
  });
});

// Timer
function renderTimer() {
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  timerDisplay.textContent = `${mins}:${secs}`;
  sessionsTodayEl.textContent = `${sessionsToday} done today`;
}

function startTimer() {
  hasInteracted = true;
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    startTimerBtn.textContent = "Resume";
    return;
  }
  startTimerBtn.textContent = "Pause";
  timerInterval = setInterval(() => {
    secondsLeft -= 1;
    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      sessionsToday += 1;
      localStorage.setItem("lumiere_sessions", sessionsToday);
      secondsLeft = selectedMinutes * 60;
      startTimerBtn.textContent = "Start Focus";
      addMessage(`Boom! Focus block complete—that's ${sessionsToday} today! Grab some water and do a quick stretch.`, "bot", true);
    }
    renderTimer();
  }, 1000);
}

startTimerBtn.addEventListener("click", startTimer);
resetTimerBtn.addEventListener("click", () => {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
  secondsLeft = selectedMinutes * 60;
  startTimerBtn.textContent = "Start Focus";
  renderTimer();
});

document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedMinutes = Number(btn.dataset.minutes);
    if (!timerInterval) {
      secondsLeft = selectedMinutes * 60;
      renderTimer();
    }
  });
});

// Priorities
function renderPriorities() {
  priorityList.innerHTML = "";
  priorities.forEach((item, idx) => {
    const li = document.createElement("li");
    li.className = `priority-item ${item.done ? "done" : ""}`;
    li.innerHTML = `
      <label>
        <input type="checkbox" ${item.done ? "checked" : ""} data-idx="${idx}" />
        <span>${item.text}</span>
      </label>
      <button class="delete-mini" data-del="${idx}" aria-label="Delete">×</button>
    `;
    priorityList.appendChild(li);
  });
  localStorage.setItem("lumiere_priorities", JSON.stringify(priorities));
}

addPriorityBtn.addEventListener("click", () => {
  const val = priorityInput.value.trim();
  if (!val) return;
  priorities.unshift({ text: val, done: false });
  if (priorities.length > 5) priorities.pop();
  priorityInput.value = "";
  renderPriorities();
});

priorityList.addEventListener("change", (e) => {
  if (e.target.matches('input[type="checkbox"]')) {
    const idx = Number(e.target.dataset.idx);
    priorities[idx].done = e.target.checked;
    renderPriorities();
  }
});

priorityList.addEventListener("click", (e) => {
  if (e.target.matches(".delete-mini")) {
    const idx = Number(e.target.dataset.del);
    priorities.splice(idx, 1);
    renderPriorities();
  }
});

// Notes Drawer
function toggleDrawer(open) {
  notesDrawer.classList.toggle("open", open);
  drawerBackdrop.classList.toggle("open", open);
  notesDrawer.setAttribute("aria-hidden", String(!open));
}

openNotesBtn.addEventListener("click", () => toggleDrawer(true));
closeNotesBtn.addEventListener("click", () => toggleDrawer(false));
drawerBackdrop.addEventListener("click", () => toggleDrawer(false));

function addNote(text) {
  const now = new Date();
  const stamp = now.toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  notes.unshift({ text, stamp });
  localStorage.setItem("lumiere_notes", JSON.stringify(notes));
  renderNotes();
}

function renderNotes() {
  notesList.innerHTML = "";
  notesCount.textContent = String(notes.length);
  notes.forEach((n, idx) => {
    const li = document.createElement("li");
    li.className = "note-item";
    li.innerHTML = `
      <div class="note-meta">
        <span>${n.stamp}</span>
        <button class="delete-mini" data-note-del="${idx}" aria-label="Delete note">×</button>
      </div>
      <div>${n.text}</div>
    `;
    notesList.appendChild(li);
  });
}

saveNoteBtn.addEventListener("click", () => {
  const val = noteTextarea.value.trim();
  if (!val) return;
  addNote(val);
  noteTextarea.value = "";
});

notesList.addEventListener("click", (e) => {
  if (e.target.matches(".delete-mini")) {
    const idx = Number(e.target.dataset.noteDel);
    notes.splice(idx, 1);
    localStorage.setItem("lumiere_notes", JSON.stringify(notes));
    renderNotes();
  }
});

// Voice Input (Browser SpeechRecognition where supported)
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRec) {
  const recognition = new SpeechRec();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  micBtn.addEventListener("click", () => {
    hasInteracted = true;
    try {
      recognition.start();
      micBtn.textContent = "⏺️";
    } catch (_) {}
  });
  recognition.addEventListener("result", (e) => {
    chatInput.value = e.results[0][0].transcript;
    micBtn.textContent = "🎙️";
  });
  recognition.addEventListener("end", () => {
    micBtn.textContent = "🎙️";
  });
} else {
  micBtn.title = "Voice input not supported in this browser";
  micBtn.style.opacity = "0.5";
}

// Service Worker Registration
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

// Boot
updateVoiceUI();
renderTimer();
renderPriorities();
renderNotes();
setMode(currentMode, false);
