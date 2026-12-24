const KEY = "lumiere_student_notes_v2";
const notesInput = document.getElementById("notesInput");
const savedCount = document.getElementById("savedCount");
const quizPanel = document.getElementById("quizPanel");
const quizCounter = document.getElementById("quizCounter");
const flashcardEl = document.getElementById("flashcard");
const flashcardSideLabel = document.getElementById("flashcardSideLabel");
const quizTerm = document.getElementById("quizTerm");
const quizAnswer = document.getElementById("quizAnswer");

let cards = [];
let index = 0;
let showBack = false;
let missedIds = new Set(JSON.parse(localStorage.getItem(`${KEY}_missed`) || "[]"));
let practisingMissed = false;
const notesStatus = document.getElementById("notesStatus");

function parseCards(raw) {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, i) => {
      const separator = line.indexOf(":");
      if (separator < 1) return null;
      const term = line.slice(0, separator).trim();
      const definition = line.slice(separator + 1).trim();
      if (!term || !definition) return null;
      return {
        id: i + 1,
        front: term,
        back: definition
      };
    })
    .filter(Boolean);
}

function activeCards() {
  return practisingMissed ? cards.filter((card) => missedIds.has(card.id)) : cards;
}

function updateBadge() {
  savedCount.textContent = `${cards.length} card${cards.length === 1 ? "" : "s"} saved locally`;
  document.getElementById("practiseBtn").textContent = `Practise missed (${missedIds.size})`;
}

function renderCard() {
  const deck = activeCards();
  if (!deck.length) return;
  index = (index + deck.length) % deck.length;
  const c = deck[index];
  quizCounter.textContent = `Flashcard ${index + 1} of ${deck.length}`;
  quizTerm.textContent = c.front;
  quizAnswer.textContent = c.back;
  quizAnswer.hidden = !showBack;
  flashcardSideLabel.textContent = showBack ? "BACK • ANSWER" : "FRONT • TERM";
}

function flipCard() {
  if (!cards.length) return;
  showBack = !showBack;
  renderCard();
}

const initial = localStorage.getItem(KEY);
if (initial) {
  notesInput.value = initial;
  cards = parseCards(initial);
  missedIds = new Set([...missedIds].filter((id) => cards.some((card) => card.id === id)));
  updateBadge();
  if (cards.length) {
    quizPanel.hidden = false;
    renderCard();
  }
}

document.getElementById("createQuizBtn").addEventListener("click", () => {
  const nonEmptyLines = notesInput.value.split("\n").filter((line) => line.trim());
  cards = parseCards(notesInput.value);
  localStorage.setItem(KEY, notesInput.value);
  practisingMissed = false;
  missedIds = new Set([...missedIds].filter((id) => cards.some((card) => card.id === id)));
  localStorage.setItem(`${KEY}_missed`, JSON.stringify([...missedIds]));
  updateBadge();
  if (!cards.length) {
    quizPanel.hidden = true;
    notesStatus.textContent = "Add at least one complete “term: definition” line to create cards.";
    return;
  }
  notesStatus.textContent = `Created ${cards.length} card${cards.length === 1 ? "" : "s"}${nonEmptyLines.length > cards.length ? `; skipped ${nonEmptyLines.length - cards.length} incomplete line${nonEmptyLines.length - cards.length === 1 ? "" : "s"}` : ""}.`;
  index = 0;
  showBack = false;
  quizPanel.hidden = false;
  renderCard();
});

flashcardEl.addEventListener("click", flipCard);
flashcardEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    flipCard();
  }
});

document.getElementById("flipCardBtn").addEventListener("click", flipCard);

document.getElementById("nextCardBtn").addEventListener("click", () => {
  if (!cards.length) return;
  index = (index + 1) % cards.length;
  showBack = false;
  renderCard();
});

document.getElementById("prevCardBtn").addEventListener("click", () => {
  if (!cards.length) return;
  index = (index - 1 + cards.length) % cards.length;
  showBack = false;
  renderCard();
});

document.getElementById("clearNotesBtn").addEventListener("click", () => {
  notesInput.value = "";
  cards = [];
  index = 0;
  showBack = false;
  localStorage.removeItem(KEY);
  localStorage.removeItem(`${KEY}_missed`);
  missedIds.clear();
  practisingMissed = false;
  quizPanel.hidden = true;
  notesStatus.textContent = "Notes and cards cleared from this device.";
  updateBadge();
});

function rateCard(missed) {
  const deck = activeCards();
  if (!deck.length) return;
  const card = deck[index];
  if (missed) missedIds.add(card.id);
  else missedIds.delete(card.id);
  localStorage.setItem(`${KEY}_missed`, JSON.stringify([...missedIds]));
  notesStatus.textContent = missed ? "Marked for more practice." : "Marked as remembered.";
  updateBadge();
  index = (index + 1) % deck.length;
  showBack = false;
  renderCard();
}

document.getElementById("gotBtn").addEventListener("click", () => rateCard(false));
document.getElementById("missedBtn").addEventListener("click", () => rateCard(true));
document.getElementById("practiseBtn").addEventListener("click", () => {
  if (!missedIds.size) {
    notesStatus.textContent = "No missed cards yet. Mark cards you miss while practising.";
    return;
  }
  practisingMissed = true;
  index = 0;
  showBack = false;
  quizPanel.hidden = false;
  renderCard();
});

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function csvEscape(val) {
  const s = String(val ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  if (!cards.length) return;
  downloadFile(
    "lumiere-flashcards.json",
    JSON.stringify({ app: "Lumiere Student", exportedAt: new Date().toISOString(), cards }, null, 2),
    "application/json;charset=utf-8"
  );
});

document.getElementById("exportCsvBtn").addEventListener("click", () => {
  if (!cards.length) return;
  const rows = ["front,back", ...cards.map((c) => `${csvEscape(c.front)},${csvEscape(c.back)}`)];
  downloadFile("lumiere-flashcards.csv", rows.join("\n"), "text/csv;charset=utf-8");
});

document.getElementById("exportTxtBtn").addEventListener("click", () => {
  if (!cards.length) return;
  const lines = cards.map((c, i) => `${i + 1}. ${c.front}: ${c.back}`);
  downloadFile("lumiere-flashcards.txt", lines.join("\n"), "text/plain;charset=utf-8");
});

let secondsLeft = 25 * 60;
let timer = null;
let endTime = 0;
const clock = document.getElementById("studentClock");
const timerStatus = document.getElementById("studentTimerStatus");
const pauseButton = document.getElementById("sPause");
const studentTitle = document.title;

function drawClock() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  clock.textContent = `${m}:${s}`;
  document.title = timer ? `${m}:${s} · Focus | Lumiere Student` : studentTitle;
}

function finishClock() {
  clearInterval(timer);
  timer = null;
  pauseButton.disabled = true;
  timerStatus.textContent = "Session complete. Take a short break.";
  document.title = studentTitle;
}

function tickClock() {
  secondsLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
  drawClock();
  if (secondsLeft === 0) finishClock();
}

function startClock(mins) {
  clearInterval(timer);
  secondsLeft = mins * 60;
  endTime = Date.now() + secondsLeft * 1000;
  timerStatus.textContent = "Focus session in progress.";
  pauseButton.disabled = false;
  pauseButton.textContent = "Pause";
  timer = setInterval(tickClock, 250);
  drawClock();
}

document.getElementById("s15").addEventListener("click", () => startClock(15));
document.getElementById("s25").addEventListener("click", () => startClock(25));
pauseButton.addEventListener("click", () => {
  if (timer) {
    secondsLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    clearInterval(timer);
    timer = null;
    pauseButton.textContent = "Resume";
    timerStatus.textContent = "Session paused.";
    document.title = studentTitle;
    drawClock();
  } else {
    endTime = Date.now() + secondsLeft * 1000;
    timer = setInterval(tickClock, 250);
    pauseButton.textContent = "Pause";
    timerStatus.textContent = "Focus session in progress.";
  }
});
document.getElementById("sReset").addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  secondsLeft = 25 * 60;
  pauseButton.disabled = true;
  pauseButton.textContent = "Pause";
  timerStatus.textContent = "Timer reset. Ready when you are.";
  document.title = studentTitle;
  drawClock();
});
