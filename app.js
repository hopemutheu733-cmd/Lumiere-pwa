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
  
  $('streakCount').textContent = streak.total ?? streak.count;
  $('sessionsToday').textContent = `${streak.last === day() ? streak.today : 0} done today`;
}
function completeSession() {
  savePending(load('pendingFlowers', 0) + 1);
  if (streak.last !== day()) {
    streak.total = (streak.total ?? streak.count) + 1;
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

function showTime() {
  const m = String(Math.floor(remaining / 60)).padStart(2, '0');
  const s = String(remaining % 60).padStart(2, '0');
  $('timerDisplay').textContent = `${m}:${s}`;
  document.title = ticker ? `${m}:${s} · Focus | Lumiere` : baseTitle;
}
const baseTitle = document.title;
function stopTimer(label) {
  clearInterval(ticker);
  ticker = null;
  $('startTimerBtn').textContent = label;
  document.title = baseTitle;
}
function setTimer(value) {
  minutes = value;
  remaining = value * 60;
  stopTimer('Start Focus');
  showTime();
  document.querySelectorAll('.preset-btn').forEach(b =>
    b.classList.toggle('active', Number(b.dataset.minutes) === value));
}
function tick() {
  remaining = Math.max(0, Math.round((endTime - Date.now()) / 1000));
  showTime();
  if (remaining === 0) {
    completeSession();
    setTimer(minutes);
    $('timerStatus').textContent = 'Session complete. Take a 5-minute break.';
    addMessage('bot', 'Session complete! 🎉 Take a 5-minute break.');
  }
}
$('startTimerBtn').onclick = () => {
  if (ticker) {
    stopTimer('Resume');
    $('timerStatus').textContent = 'Session paused.';
    return;
  }
  endTime = Date.now() + remaining * 1000;
  ticker = setInterval(tick, 500);
  $('startTimerBtn').textContent = 'Pause';
  $('timerStatus').textContent = 'Focus session in progress.';
};
$('resetTimerBtn').onclick = () => {
  setTimer(minutes);
  $('timerStatus').textContent = 'Timer reset. Ready when you are.';
};
document.querySelectorAll('.preset-btn').forEach(b =>
  b.onclick = () => {
    setTimer(Number(b.dataset.minutes));
    $('timerStatus').textContent = `${b.dataset.minutes}-minute timer ready.`;
  });

/* ---------- Modes ---------- */
const MODES = {
  bestie: ['Bestie Mode', 'Hey bestie, I am Bip! What are we working on today?'],
  study: ['Study Mode', 'Study mode on. Type your topic, then press Start Focus.'],
  focus: ['Focus Mode', 'Phone down. One task, one timer.'],
  soft: ['Soft Mode', 'No pressure. Even 15 minutes counts.']
};
const PRESETS = { study: 25, focus: 50, soft: 15 };
let topic = load('topic', '');

document.querySelectorAll('.mode-pill').forEach(pill => pill.onclick = () => {
  const mode = pill.dataset.mode;
  applyMode(mode);
  save('mode', mode);
  addMessage('bot', MODES[mode][1]);
});

function applyMode(mode) {
  if (!MODES[mode]) return;
  document.body.dataset.mode = mode;
  document.querySelectorAll('.mode-pill').forEach(p => p.classList.toggle('active', p.dataset.mode === mode));
  $('assistantName').textContent = MODES[mode][0];
  if (PRESETS[mode] && !ticker) setTimer(PRESETS[mode]);
}

/* ---------- Chat (works offline, preset replies) ---------- */
let voiceOn = load('voice', true);
/* Keep the same available browser voice across replies and modes. */
function getLumiereVoice() {
  if (!window.speechSynthesis) return null;
  const voices = speechSynthesis.getVoices();
  if (!voices.length) return null;
  const savedURI = load('voiceURI', '');
  const savedVoice = voices.find(voice => voice.voiceURI === savedURI);
  if (savedVoice) return savedVoice;
  const english = voices.filter(voice => /^en(?:[-_]|$)/i.test(voice.lang));
  const candidates = (english.length ? english : voices).slice().sort((a, b) =>
    Number(b.localService) - Number(a.localService) ||
    Number(b.default) - Number(a.default) ||
    a.voiceURI.localeCompare(b.voiceURI)
  );
  const chosen = candidates[0];
  if (chosen) save('voiceURI', chosen.voiceURI);
  return chosen || null;
}
if (window.speechSynthesis) {
  getLumiereVoice();
  speechSynthesis.addEventListener('voiceschanged', getLumiereVoice);
}

function addMessage(who, text) {
  $('chatWindow').appendChild(el('div', `message ${who}`, text));
  $('chatWindow').scrollTop = $('chatWindow').scrollHeight;
  if (who === 'bot') bipDo('talking', Math.min(4000, 800 + text.length * 40));
  if (who === 'bot' && voiceOn && window.speechSynthesis) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const preferredVoice = getLumiereVoice();
    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.lang = preferredVoice?.lang || 'en-US';
    utterance.rate = 0.95;
    utterance.pitch = 1.05;
    utterance.volume = 1;
    speechSynthesis.speak(utterance);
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
  if (t.includes('upgrade') || t.includes('premium')) return 'Lumiere Plus is coming soon: $2.99 a month or $24.99 a year.';
  topic = text;
  save('topic', topic);
  return `Got it, you're working on "${text}". Press Start Focus, or ask me to quiz you.`;
}
const BIP_URL = 'https://lumiere-bip.hopemutheu733.workers.dev';
const chatLog = [];
async function send(text) {
  addMessage('user', text);
  const command = /upgrade|premium/i.test(text) || (/save/i.test(text) && /note/i.test(text));
  const prompt = /quiz|step|pep/i.test(text);
  const about = !prompt && !command ? '' : topic ? ' (I am studying: ' + topic + ')' : '';
  if (!prompt && !command) lastUserMessage = text;
  if (command || !navigator.onLine) return addMessage('bot', reply(text));
  if (!prompt) { topic = text; save('topic', topic); }
  try {
    const res = await fetch(BIP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: (chatLog.length ? 'Earlier chat:\n' + chatLog.join('\n').slice(-1300) + '\nNow answer this:\n' : '') + (text + about).slice(0, 600) })
    });
    if (!res.ok) throw new Error(res.status);
    const answer = (await res.json()).reply;
    chatLog.push('Student: ' + text, 'Bip: ' + answer);
    if (chatLog.length > 6) chatLog.splice(0, 2);
    addMessage('bot', answer);
  } catch (err) {
    addMessage('bot', reply(text));
  }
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
let priorities = load('priorities', []);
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
function render() {
  renderList('priorityList', priorities, 'priorities');
  renderList('notesList', notes, 'notes');
  $('notesCount').textContent = notes.length;
}
function addPriority() {
  const text = $('priorityInput').value.trim();
  if (!text || priorities.length >= 3) return;
  priorities.push(text);
  save('priorities', priorities);
  $('priorityInput').value = '';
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
const savedMode = load('mode', 'bestie');
applyMode(savedMode);
$('chatWindow').appendChild(el('div', 'message bot', (MODES[savedMode] || MODES.bestie)[1]));
// Refresh the streak when you come back to the app on a new day
document.addEventListener('visibilitychange', () => { if (!document.hidden) showStreak(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');

function showNetworkStatus() {
  $('networkStatus').textContent = navigator.onLine
    ? 'Internet available · Bestie chat may send messages to Google’s AI.'
    : 'Offline · local study prompts still work.';
}
window.addEventListener('online', showNetworkStatus);
window.addEventListener('offline', showNetworkStatus);
showNetworkStatus();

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


/* ---------- Study studio ---------- */
let reviewCards = load('reviewCards', []);
let gardenSessions = load('gardenSessions', []);
let examPlanData = load('examPlan', null);
let quizQueue = [], quizIndex = 0, answerShown = false;
const DAY_MS = 86400000;
function localDateKey(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')].join('-');
}
function hubButton(label, action, primary = false) {
  const button = el('button', primary ? 'hub-primary' : '', label);
  button.type = 'button';
  button.onclick = action;
  return button;
}
function openHub(name, scroll = false) {
  document.querySelectorAll('[data-hub]').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.hub === name)));
  document.querySelectorAll('.hub-panel').forEach(panel => {
    panel.hidden = panel.id !== 'hub-' + name;
  });
  if (name === 'garden') renderGarden();
  if (scroll) document.querySelector('.study-hub').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
document.querySelectorAll('[data-hub]').forEach(button =>
  button.onclick = () => openHub(button.dataset.hub));
function updateDue() {
  const count = reviewCards.filter(card => card.due <= Date.now()).length;
  $('dueBadge').textContent = count + (count === 1 ? ' review due' : ' reviews due');
}
function makeCards(source) {
  const stop = new Set('about after again also because being could every first from have into more most must other should some than that their them then there these they this through under using very what when where which while with would your'.split(' '));
  return source.split(/\n+|(?<=[.!?])\s+/).map(line => line.trim()).filter(Boolean)
    .slice(0, 50).map(line => {
      const pair = line.match(/^([^:]{2,70}):\s*(.+)$/);
      if (pair) return { prompt: pair[1].trim() + ': what is the definition?', answer: pair[2].trim() };
      const words = [...line.matchAll(/\b[A-Za-z]{5,}\b/g)]
        .filter(match => !stop.has(match[0].toLowerCase()))
        .sort((a, b) => b[0].length - a[0].length);
      if (!words.length) return null;
      const word = words[0][0];
      return { prompt: line.slice(0, words[0].index) + '_____'
        + line.slice(words[0].index + word.length), answer: word };
    }).filter(Boolean);
}
let missed = [];
function startReview(cards) {
  missed = [];
  quizQueue = cards.slice(); quizIndex = 0; answerShown = false;
  renderQuiz();
}
function renderQuiz() {
  const area = $('quizArea');
  area.replaceChildren();
  if (!quizQueue.length) {
    area.append(el('p', '', 'No cards due yet. Create a quiz from your notes first.'));
    return;
  }
  if (quizIndex >= quizQueue.length) {
    area.append(el('p', 'quiz-question', `You remembered ${quizQueue.length - missed.length} of ${quizQueue.length}.`));
    if (missed.length) {
      area.append(el('p', '', 'Revise these next:'));
      missed.forEach(c => area.append(el('p', 'quiz-answer', c.prompt + ' → ' + c.answer)));
      area.append(hubButton('Practise the missed ones', () => startReview(missed), true));
    } else {
      area.append(el('p', '', 'Nothing missed. Your next review dates are saved. ✨'));
    }
    return;
  }
  const card = quizQueue[quizIndex];
  area.append(el('p', 'hub-caption', 'Card ' + (quizIndex + 1) + ' of ' + quizQueue.length));
  area.append(el('p', 'quiz-question', card.prompt));
  if (!answerShown) {
    area.append(hubButton('Reveal answer', () => { answerShown = true; renderQuiz(); }, true));
    return;
  }
  area.append(el('p', 'quiz-answer', 'Answer: ' + card.answer));
  area.append(el('p', 'hub-caption', 'How well did you remember?'));
  const actions = el('div', 'hub-actions');
  [['Again', 0], ['Good', 1], ['Easy', 3]].forEach(([label, days]) => {
    actions.append(hubButton(label, () => {
      if (!days) missed.push(card);
      card.due = Date.now() + (days ? days * DAY_MS : 10 * 60 * 1000);
      save('reviewCards', reviewCards);
      quizIndex++; answerShown = false; updateDue(); renderQuiz();
    }));
  });
  area.append(actions);
}
$('useSavedNotes').onclick = () => {
  $('quizSource').value = notes.join('\n');
  if (!notes.length) $('quizArea').replaceChildren(el('p', '', 'Save a note first, or paste notes above.'));
};
$('buildQuiz').onclick = () => {
  const generated = makeCards($('quizSource').value);
  if (!generated.length) {
    $('quizArea').replaceChildren(el('p', '', 'Add a term and definition or a longer sentence first.'));
    return;
  }
  const selected = generated.map(card => {
    const existing = reviewCards.find(item => item.prompt === card.prompt && item.answer === card.answer);
    if (existing) return existing;
    const fresh = { ...card, due: Date.now() };
    reviewCards.push(fresh);
    return fresh;
  });
  save('reviewCards', reviewCards); updateDue(); startReview(selected);
};
$('reviewDue').onclick = () => startReview(reviewCards.filter(card => card.due <= Date.now()));
$('explainButton').onclick = () => {
  const result = $('explainResult');
  result.replaceChildren();
  const source = $('explainSource').value.trim();
  const pair = source.match(/^([^:\n]{2,70}):\s*(.+)$/s);
  if (!pair) {
    result.append(el('p', '', 'Use a term followed by a colon and its definition.'));
    return;
  }
  const definition = pair[2].trim().replace(/[.!?]+$/, '');
  result.append(el('p', '', '1. Topic: ' + pair[1].trim()));
  result.append(el('p', '', '2. Meaning from your notes: ' + definition + '.'));
  result.append(el('p', '', '3. Recall check: explain ' + pair[1].trim() + ' in your own words and give an example.'));
};
function recordGardenSession() {
  gardenSessions.push(localDateKey());
  save('gardenSessions', gardenSessions);
  renderGarden();
}
function renderGarden() {
  const flowers = $('gardenFlowers');
  flowers.replaceChildren();
  const varieties = ['🌷', '🌸', '🌼', '🪻', '🌺'];
  gardenSessions.forEach((date, index) => {
    const flower = el('span', 'garden-flower', varieties[index % varieties.length]);
    flower.title = 'Focus session ' + (index + 1) + ' · ' + date;
    flowers.append(flower);
  });
  $('gardenSummary').textContent = gardenSessions.length
    ? gardenSessions.length + ' flowers grown. Finish a session and teach Bestie to grow one more.'
    : 'Finish a session and teach Bestie to plant your first flower.';
}
function renderExamPlan() {
  const area = $('examPlan');
  area.replaceChildren();
  if (!examPlanData) return;
  const { name, date, topics } = examPlanData;
  area.append(el('h3', '', name + ' · ' + date));
  const examDay = new Date(date + 'T12:00:00');
  const today = new Date(localDateKey() + 'T12:00:00');
  const days = Math.round((examDay - today) / DAY_MS);
  if (days < 0) { area.append(el('p', '', 'This exam date has passed. Create a new plan when ready.')); return; }
  if (days === 0) { area.append(el('p', '', 'Exam day: review your key points and take a breath.')); return; }
  const startOffset = Math.max(0, days - 30);
  const list = el('ol', 'exam-days');
  for (let offset = startOffset; offset < days; offset++) {
    const dateItem = new Date(today); dateItem.setDate(dateItem.getDate() + offset);
    const index = offset - startOffset;
    const planDays = days - startOffset;
    const first = Math.floor(index * topics.length / planDays);
    const last = Math.floor((index + 1) * topics.length / planDays);
    const assigned = topics.slice(first, last);
    const task = assigned.length
      ? 'Study ' + assigned.join(', ') + ' and recall the key points'
      : 'Review ' + topics[index % topics.length] + ' with a practice quiz';
    list.append(el('li', '', localDateKey(dateItem) + ' — ' + task));
  }
  area.append(list);
}
$('examDate').min = localDateKey();
$('examForm').onsubmit = event => {
  event.preventDefault();
  const topics = $('examTopics').value.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 50);
  if (!topics.length || !$('examName').value.trim() || $('examDate').value < localDateKey()) return;
  examPlanData = { name: $('examName').value.trim(), date: $('examDate').value, topics };
  save('examPlan', examPlanData); renderExamPlan();
};
if (examPlanData) {
  $('examName').value = examPlanData.name;
  $('examDate').value = examPlanData.date;
  $('examTopics').value = examPlanData.topics.join('\n');
  renderExamPlan();
}
document.querySelectorAll('[data-mood]').forEach(button => button.onclick = () => {
  const mode = button.dataset.mood;
  document.querySelector('.mode-pill[data-mode="' + mode + '"]').click();
  const suggested = { bestie: 25, study: 25, focus: 50, soft: 15 }[mode];
  if (!ticker) setTimer(suggested);
  $('moodResult').textContent = MODES[mode][0] + ' is on. '
    + (ticker ? 'Your current timer is unchanged.' : suggested + ' minutes suggested. Start when you are ready.');
});
document.querySelectorAll('.chip-btn').forEach(button => {
  if (button.dataset.prompt.toLowerCase().includes('quiz')) {
    button.onclick = () => { openHub('review', true); $('quizSource').focus(); };
  } else if (button.dataset.prompt.toLowerCase().includes('step')) {
    button.onclick = () => { openHub('explain', true); $('explainSource').focus(); };
  }
});
updateDue();
renderGarden();

/* ---------- Teach Bestie ---------- */
function savePending(count) {
  save('pendingFlowers', count);
  $('teachBox').hidden = count < 1;
}
$('teachSkip').onclick = () => { $('teachBox').hidden = true; };
$('teachSave').onclick = () => {
  const about = $('teachTopic').value.trim();
  const lesson = $('teachText').value.trim();
  if (!about || lesson.split(/\s+/).length < 5) {
    $('teachStatus').textContent = 'Add a topic and at least 5 words.';
    return;
  }
  reviewCards.push({ prompt: 'You taught me about ' + about + '. Can you still explain it?',
    answer: lesson, due: Date.now() + 3 * DAY_MS });
  save('reviewCards', reviewCards);
  recordGardenSession();
  bipDo('happy', 2500);
  $('teachTopic').value = $('teachText').value = $('teachStatus').textContent = '';
  savePending(load('pendingFlowers', 1) - 1);
  updateDue();
  addMessage('bot', 'Thank you for teaching me! Your flower bloomed. I will ask you again in 3 days.');
};
savePending(load('pendingFlowers', 0));
const remembered = reviewCards.find(c => c.due <= Date.now() && c.prompt.startsWith('You taught me'));
if (remembered) addMessage('bot', remembered.prompt + ' Open Study studio and tap Review due cards.');

/* ---------- Backup and restore ---------- */
$('downloadBackupBtn').onclick = () => {
  const data = {};
  Object.keys(localStorage).filter(k => k.startsWith('lumiere:'))
    .forEach(k => { data[k] = localStorage.getItem(k); });
  const link = el('a', '');
  link.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'lumiere', data })], { type: 'application/json' }));
  link.download = 'lumiere-backup-' + localDateKey() + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  $('backupStatus').textContent = 'Backup saved to your downloads.';
};
$('restoreFile').onchange = async () => {
  const file = $('restoreFile').files[0];
  if (!file) return;
  try {
    const backup = JSON.parse(await file.text());
    const entries = Object.entries(backup.data);
    if (backup.app !== 'lumiere' || !entries.length) throw new Error();
    entries.forEach(([k, v]) => { if (!k.startsWith('lumiere:')) throw new Error(); JSON.parse(v); });
    if (confirm('Replace what is on this device with this backup?')) {
      Object.keys(localStorage).filter(k => k.startsWith('lumiere:')).forEach(k => localStorage.removeItem(k));
      entries.forEach(([k, v]) => localStorage.setItem(k, v));
      location.reload();
    }
  } catch {
    $('backupStatus').textContent = 'That file could not be restored. Choose a Lumiere backup.';
  }
  $('restoreFile').value = '';
};

/* ---------- Bip's face ---------- */
function bipDo(mood, time) {
  const face = $('bip');
  face.classList.add(mood);
  clearTimeout(face[mood]);
  face[mood] = setTimeout(() => face.classList.remove(mood), time);
}
