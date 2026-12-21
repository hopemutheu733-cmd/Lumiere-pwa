const $ = id => document.getElementById(id);

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem('lumiere:' + key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem('lumiere:' + key, JSON.stringify(value)); } catch {}
}
function el(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

/* ---------- Streak ---------- */
function day(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toDateString();
}
let streak = load('streak', { count: 0, last: '', today: 0 });

function showStreak() {
  const alive = streak.last === day() || streak.last === day(-1);
  $('streakCount').textContent = alive ? streak.count : 0;
  $('sessionsToday').textContent = `${streak.last === day() ? streak.today : 0} done today`;
}
function completeSession() {
  if (streak.last !== day()) {
    streak.count = streak.last === day(-1) ? streak.count + 1 : 1;
    streak.today = 0;
    streak.last = day();
  }
  streak.today++;
  save('streak', streak);
  showStreak();
}

/* ---------- Timer ---------- */
let minutes = 25, remaining = 25 * 60, endTime = 0, ticker = null;
let timerPhase = 'focus', currentSession = null;
const sessionSubject = $('sessionSubject');
const sessionGoal = $('sessionGoal');
const startBreakBtn = $('startBreakBtn');
let topic = load('topic', '');
sessionSubject.value = topic;
sessionGoal.value = load('sessionGoal', '');

function showTime() {
  const m = String(Math.floor(remaining / 60)).padStart(2, '0');
  const s = String(remaining % 60).padStart(2, '0');
  $('timerDisplay').textContent = `${m}:${s}`;
}
function stopTimer(label) {
  clearInterval(ticker);
  ticker = null;
  $('startTimerBtn').textContent = label;
}
function setTimer(value) {
  minutes = value;
  remaining = value * 60;
  timerPhase = 'focus';
  currentSession = null;
  startBreakBtn.hidden = true;
  sessionSubject.disabled = false;
  sessionGoal.disabled = false;
  stopTimer('Start Focus');
  showTime();
  document.querySelectorAll('.preset-btn').forEach(b =>
    b.classList.toggle('active', Number(b.dataset.minutes) === value));
}
function tick() {
  remaining = Math.max(0, Math.round((endTime - Date.now()) / 1000));
  showTime();
  if (remaining === 0) {
    stopTimer('Start Focus');
    if (timerPhase === 'break') {
      setTimer(minutes);
      addMessage('bot', 'Break complete! Ready for another focus session?');
      return;
    }

    completeSession();
    const finished = currentSession;
    setTimer(minutes);
    startBreakBtn.hidden = false;
    const details = [
      `Completed ${finished?.minutes || minutes}-minute focus session.`,
      finished?.subject ? `Subject: ${finished.subject}.` : '',
      finished?.goal ? `Goal: ${finished.goal}.` : ''
    ].filter(Boolean).join(' ');
    addMessage('bot', `${details} Take a five-minute break, then jot down what you accomplished in Study Notes.`);
  }
}
$('startTimerBtn').onclick = () => {
  if (ticker) return stopTimer('Resume');
  if (timerPhase === 'focus') {
    currentSession = {
      subject: sessionSubject.value.trim(),
      goal: sessionGoal.value.trim(),
      minutes
    };
    topic = currentSession.subject;
    save('topic', topic);
    save('sessionGoal', currentSession.goal);
    sessionSubject.disabled = true;
    sessionGoal.disabled = true;
  }
  endTime = Date.now() + remaining * 1000;
  ticker = setInterval(tick, 500);
  $('startTimerBtn').textContent = 'Pause';
};
$('resetTimerBtn').onclick = () => setTimer(minutes);
startBreakBtn.onclick = () => {
  timerPhase = 'break';
  startBreakBtn.hidden = true;
  remaining = 5 * 60;
  showTime();
  $('startTimerBtn').textContent = 'Start Break';
  $('startTimerBtn').click();
};
document.querySelectorAll('.preset-btn').forEach(b =>
  b.onclick = () => setTimer(Number(b.dataset.minutes)));

/* ---------- Modes ---------- */
const MODES = {
  bestie: ['Bestie Mode', 'Hey bestie! What are we working on today?'],
  study: ['Study Mode', 'Study mode on. Type your topic, then press Start Focus.'],
  focus: ['Focus Mode', 'Phone down. One task, one timer.'],
  soft: ['Soft Mode', 'No pressure. Even 15 minutes counts.']
};
const PRESETS = { study: 25, focus: 50, soft: 15 };

document.querySelectorAll('.mode-pill').forEach(pill => pill.onclick = () => {
  const mode = pill.dataset.mode;
  document.body.dataset.mode = mode;
  document.querySelectorAll('.mode-pill').forEach(p => p.classList.toggle('active', p === pill));
  $('assistantName').textContent = MODES[mode][0];
  if (PRESETS[mode] && !ticker) setTimer(PRESETS[mode]);
  addMessage('bot', MODES[mode][1]);
});

/* ---------- Chat (works offline, preset replies) ---------- */
let voiceOn = load('voice', true);

function addMessage(who, text) {
  $('chatWindow').appendChild(el('div', `message ${who}`, text));
  $('chatWindow').scrollTop = $('chatWindow').scrollHeight;
  if (who === 'bot' && voiceOn && window.speechSynthesis) {
    speechSynthesis.cancel();
    speechSynthesis.speak(new SpeechSynthesisUtterance(text));
  }
}
let lastUserMessage = '';

function reply(text) {
  const t = text.toLowerCase();
  if (t.includes('save') && t.includes('note')) {
    if (!lastUserMessage) return 'Send me something first, then I can save it.';
    addNote(lastUserMessage);
    return 'Saved to your notes.';
  }
  if (t.includes('quiz')) return `Quiz: without looking, explain one key idea from ${topic || 'your topic'}. Then check your notes.`;
  if (t.includes('step')) return '1. Say what it is. 2. Say why it matters. 3. Give one example.';
  if (t.includes('pep')) return 'You showed up, and that is the hardest part. One session now!';
  if (t.includes('upgrade') || t.includes('premium')) return 'The $2 upper tier is coming soon.';
  topic = text;
  save('topic', topic);
  sessionSubject.value = topic;
  return `Got it, you're working on "${text}". Press Start Focus, or ask me to quiz you.`;
}
function send(text) {
  addMessage('user', text);
  addMessage('bot', reply(text));
  if (!/quiz|step|pep|note|upgrade|premium/i.test(text)) lastUserMessage = text;
}
$('chatForm').onsubmit = e => {
  e.preventDefault();
  const text = $('chatInput').value.trim();
  if (text) send(text);
  $('chatInput').value = '';
};
document.querySelectorAll('.chip-btn').forEach(b => b.onclick = () => send(b.dataset.prompt));

/* ---------- Voice ---------- */
function showVoice() {
  $('voiceIcon').textContent = voiceOn ? '🔊' : '🔇';
  $('voiceLabel').textContent = voiceOn ? 'Voice On' : 'Voice Off';
}
$('voiceToggleBtn').onclick = () => {
  voiceOn = !voiceOn;
  save('voice', voiceOn);
  if (!voiceOn && window.speechSynthesis) speechSynthesis.cancel();
  showVoice();
};
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
$('micBtn').onclick = () => {
  if (!Recognition) return addMessage('bot', 'Voice input is not supported on this browser.');
  const rec = new Recognition();
  rec.onresult = e => send(e.results[0][0].transcript);
  rec.onerror = () => addMessage('bot', 'I could not hear you. Voice input may need internet.');
  rec.start();
};

/* ---------- Priorities and notes ---------- */
let priorities = load('priorities', [])
  .map(item => typeof item === 'string' ? { text: item, completed: false } : item)
  .filter(item => item && typeof item.text === 'string')
  .map(item => ({ text: item.text, completed: item.completed === true }));
let notes = load('notes', []);

function renderList(listId, items, key) {
  $(listId).replaceChildren(...items.map((text, i) => {
    const li = el('li', '', text + ' ');
    const del = el('button', 'small-btn', '×');
    del.onclick = () => { items.splice(i, 1); save(key, items); render(); };
    li.appendChild(del);
    return li;
  }));
}
function renderPriorities() {
  $('priorityList').replaceChildren(...priorities.map((item, i) => {
    const li = el('li', `priority-item${item.completed ? ' done' : ''}`);
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = item.completed;
    checkbox.setAttribute('aria-label', `Mark "${item.text}" complete`);
    checkbox.onchange = () => {
      item.completed = checkbox.checked;
      save('priorities', priorities);
      $('priorityFeedback').textContent = item.completed
        ? 'Priority completed — you can add another.'
        : 'Priority marked active.';
      render();
    };
    label.append(checkbox, el('span', '', item.text));
    const del = el('button', 'delete-mini', '×');
    del.type = 'button';
    del.setAttribute('aria-label', `Remove "${item.text}"`);
    del.onclick = () => {
      priorities.splice(i, 1);
      save('priorities', priorities);
      $('priorityFeedback').textContent = 'Priority removed.';
      render();
    };
    li.append(label, del);
    return li;
  }));
}
function render() {
  renderPriorities();
  renderList('notesList', notes, 'notes');
  $('notesCount').textContent = notes.length;
}
function addPriority() {
  const text = $('priorityInput').value.trim();
  if (!text) {
    $('priorityFeedback').textContent = 'Enter a priority first.';
    return;
  }
  if (priorities.filter(item => !item.completed).length >= 3) {
    $('priorityFeedback').textContent = 'You can have up to 3 active priorities. Complete or remove one to add another.';
    return;
  }
  priorities.push({ text, completed: false });
  save('priorities', priorities);
  $('priorityInput').value = '';
  $('priorityFeedback').textContent = 'Priority added.';
  render();
}
$('addPriorityBtn').onclick = addPriority;
$('priorityInput').onkeydown = e => { if (e.key === 'Enter') addPriority(); };

function addNote(text) {
  notes.unshift(text);
  save('notes', notes);
  render();
}
$('saveNoteBtn').onclick = () => {
  const text = $('noteTextarea').value.trim();
  if (!text) return;
  addNote(text);
  $('noteTextarea').value = '';
};
function drawer(open) {
  $('notesDrawer').classList.toggle('open', open);
  $('drawerBackdrop').classList.toggle('open', open);
  $('notesDrawer').setAttribute('aria-hidden', String(!open));
}
$('openNotesBtn').onclick = () => drawer(true);
$('closeNotesBtn').onclick = () => drawer(false);
$('drawerBackdrop').onclick = () => drawer(false);

/* ---------- Start ---------- */
render();
showStreak();
showVoice();
showTime();
$('chatWindow').appendChild(el('div', 'message bot', MODES.bestie[1]));
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');

/* ---------- PWA installation ---------- */
let installPrompt = null;
const installBtn = $('installBtn');

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  installBtn.hidden = false;
});

installBtn.onclick = async () => {
  if (installPrompt) {
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installBtn.hidden = true;
    return;
  }

  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches
    || window.navigator.standalone === true;

  if (isStandalone) {
    installBtn.hidden = true;
  } else if (isIos) {
    addMessage('bot', 'To install: tap Share, then choose "Add to Home Screen".');
  } else {
    addMessage('bot', 'Install Lumiere from your browser menu: choose "Install app" or "Add to Home screen".');
  }
};

window.addEventListener('appinstalled', () => {
  installPrompt = null;
  installBtn.hidden = true;
  addMessage('bot', 'Lumiere is installed. You can open it from your home screen!');
});

if (window.matchMedia('(display-mode: standalone)').matches
  || window.navigator.standalone === true) {
  installBtn.hidden = true;
} else {
  installBtn.hidden = false;
}
