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

function parseCards(raw) {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, i) => {
      const [term, ...rest] = line.split(":");
      return {
        id: i + 1,
        front: term.trim(),
        back: rest.join(":").trim() || "Review this concept from your notes."
      };
    });
}

function updateBadge() {
  savedCount.textContent = `${cards.length} card${cards.length === 1 ? "" : "s"} saved locally`;
}

function renderCard() {
  if (!cards.length) return;
  const c = cards[index % cards.length];
  quizCounter.textContent = `Flashcard ${(index % cards.length) + 1} of ${cards.length}`;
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
  updateBadge();
  if (cards.length) {
    quizPanel.hidden = false;
    renderCard();
  }
}

document.getElementById("createQuizBtn").addEventListener("click", () => {
  cards = parseCards(notesInput.value);
  localStorage.setItem(KEY, notesInput.value);
  updateBadge();
  if (!cards.length) return;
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
  quizPanel.hidden = true;
  updateBadge();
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
const clock = document.getElementById("studentClock");

function drawClock() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  clock.textContent = `${m}:${s}`;
}

function startClock(mins) {
  clearInterval(timer);
  secondsLeft = mins * 60;
  drawClock();
  timer = setInterval(() => {
    if (secondsLeft > 0) {
      secondsLeft--;
      drawClock();
    } else {
      clearInterval(timer);
    }
  }, 1000);
}

document.getElementById("s15").addEventListener("click", () => startClock(15));
document.getElementById("s25").addEventListener("click", () => startClock(25));
document.getElementById("sReset").addEventListener("click", () => {
  clearInterval(timer);
  secondsLeft = 25 * 60;
  drawClock();
});
