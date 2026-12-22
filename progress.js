// Study streak and missed-card practice (uses cards, index, showBack and renderCard from student.js)
(() => {
  const $ = id => document.getElementById(id);
  const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem('lumiere:' + k)) ?? fallback; } catch { return fallback; } };
  const write = (k, v) => { try { localStorage.setItem('lumiere:' + k, JSON.stringify(v)); } catch {} };
  const day = back => { const d = new Date(); d.setDate(d.getDate() - back); return d.toLocaleDateString('en-CA'); };
  const missedKey = () => `missed:${$('curriculum').value}:${$('level').value}:${$('subjects').querySelector('[aria-pressed="true"]').textContent}`;

  function draw(message = '') {
    const s = read('studentStreak', {});
    const count = s.last === day(0) || s.last === day(1) ? s.count : 0;
    $('streak').textContent = `🔥 ${count} day streak`;
    const missed = read(missedKey(), []).length;
    $('practiseBtn').textContent = `Practise missed (${missed})`;
    $('practiseBtn').disabled = !missed;
    $('rateStatus').textContent = message;
  }

  function rate(knew) {
    if (!cards.length) return;
    const front = cards[index % cards.length].front;
    const missed = read(missedKey(), []).filter(f => f !== front);
    if (!knew) missed.push(front);
    write(missedKey(), missed);

    const s = read('studentStreak', {});
    if (s.last !== day(0)) write('studentStreak', { last: day(0), count: s.last === day(1) ? s.count + 1 : 1 });

    index = (index + 1) % cards.length;
    showBack = false;
    renderCard();
    draw(knew ? 'Marked as known.' : 'Added to missed cards.');
  }

  $('gotBtn').onclick = () => rate(true);
  $('missedBtn').onclick = () => rate(false);
  $('practiseBtn').onclick = () => {
    const missed = read(missedKey(), []);
    const list = parseCards($('notesInput').value).filter(c => missed.includes(c.front));
    if (!list.length) return draw('Those cards are no longer in your notes.');
    cards = list;
    index = 0;
    showBack = false;
    $('quizPanel').hidden = false;
    renderCard();
  };
  // Redraw after a subject, level or curriculum change
  $('subjects').addEventListener('click', () => draw());
  $('curriculum').addEventListener('change', () => draw());
  $('level').addEventListener('change', () => draw());
  draw();
})();
