// Student profiles on a shared device: each name keeps its own cards, streak and missed list
(() => {
  const STORE = 'lumiereStudentProfiles';
  const MINE = /^(lumiere_student_notes_v2$|lumiere:(notes:|missed:|studentStreak$|studentDraft$|curriculum$|level$|subject$))/;
  const data = JSON.parse(localStorage.getItem(STORE) || 'null') || { current: 'Student 1', saved: { 'Student 1': {} } };

  function switchTo(name) {
    const keys = Object.keys(localStorage).filter(k => MINE.test(k));
    data.saved[data.current] = Object.fromEntries(keys.map(k => [k, localStorage.getItem(k)]));
    const next = data.saved[name] || {};
    data.saved[name] = next;
    data.current = name;
    localStorage.setItem(STORE, JSON.stringify(data)); // save first, so nothing is lost
    keys.forEach(k => localStorage.removeItem(k));
    Object.entries(next).forEach(([k, v]) => localStorage.setItem(k, v));
    location.reload();
  }

  const bar = document.createElement('p');
  bar.style.textAlign = 'center';
  const pick = document.createElement('select');
  pick.setAttribute('aria-label', 'Who is studying?');
  Object.keys(data.saved).forEach(n => pick.add(new Option(n, n, false, n === data.current)));
  pick.onchange = () => switchTo(pick.value);
  const add = document.createElement('button');
  add.type = 'button';
  add.className = 'btn-soft';
  add.textContent = 'Add student';
  add.onclick = () => {
    const name = (prompt('Nickname for the new student') || '').trim().slice(0, 20);
    if (name && !Object.hasOwn(data.saved, name)) switchTo(name);
  };
  bar.append('Who is studying? ', pick, ' ', add);
  document.getElementById('subjects').closest('section').before(bar);
})();
