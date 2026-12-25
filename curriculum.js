// Curriculum picker, notes per subject, and flip clock
(() => {
  const list = s => s.split('|');
  const gcse = list('English Language|English Literature|Mathematics|Biology|Chemistry|Physics|Combined Science|History|Geography|Computer Science|Business|French|Religious Studies');
  const DATA = {
    'Kenya CBC': {
      'Pre-primary (PP1–PP2)': list('Language Activities|Mathematical Activities|Environmental Activities|Creative Activities|Religious Education'),
      'Lower Primary (Grade 1–3)': list('English|Kiswahili / KSL|Indigenous Language|Mathematics|Religious Education|Environmental Activities|Creative Activities'),
      'Upper Primary (Grade 4–6)': list('English|Kiswahili / KSL|Mathematics|Science and Technology|Agriculture and Nutrition|Social Studies|Creative Arts|Religious Education'),
      'Junior School (Grade 7–9)': list('English|Kiswahili / KSL|Mathematics|Integrated Science|Pre-Technical Studies|Social Studies|Agriculture and Nutrition|Creative Arts and Sports|Religious Education'),
      'Senior School (Grade 10–12)': list('English|Kiswahili / KSL|Core Mathematics|Essential Mathematics|Community Service Learning|Biology|Chemistry|Physics|Computer Studies|History and Citizenship|Geography|Business Studies|Literature in English')
    },
    'Kenya 8-4-4 (KCSE)': { 'Form 4': list('English|Kiswahili|Mathematics|Biology|Chemistry|Physics|History and Government|Geography|CRE|Business Studies|Agriculture|Computer Studies') },
    'GCSE': { 'Years 10–11': gcse },
    'Cambridge IGCSE': { 'Years 10–11': gcse },
    'A Level': { 'Years 12–13': list('Mathematics|Further Mathematics|Biology|Chemistry|Physics|Computer Science|Economics|Business|History|Geography|Psychology|English Literature') },
    'IB Diploma': { 'DP1–DP2': list('Language and Literature|Language Acquisition|Individuals and Societies|Sciences|Mathematics|The Arts|Theory of Knowledge|Extended Essay') }
  };
  const $ = id => document.getElementById(id);
  const get = k => { try { return localStorage.getItem('lumiere:' + k); } catch { return null; } };
  const set = (k, v) => { try { localStorage.setItem('lumiere:' + k, v); } catch {} };
  const cur = $('curriculum'), level = $('level'), notes = $('notesInput');
  const fill = (el, items) => el.replaceChildren(...items.map(x => new Option(x)));
  let subject = '';

  function choose(name) {
    subject = name;
    const key = `notes:${cur.value}:${level.value}:${name}`;
    notes.value = get(key) || '';
    notes.dispatchEvent(new Event('input', { bubbles: true }));
    $('createQuizBtn').click();
    $('quizPanel').hidden = !notes.value.trim();
    $('subjectTitle').textContent = name + ' notes';
    [...$('subjects').children].forEach(b => b.setAttribute('aria-pressed', b.textContent === name));
    set('subject', name);
  }
  function subjects(preferred) {
    const names = DATA[cur.value][level.value];
    $('subjects').replaceChildren(...names.map(n => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = n;
      b.onclick = () => choose(n);
      return b;
    }));
    choose(names.includes(preferred) ? preferred : names[0]);
  }

  const earlier = notes.value || get('studentDraft');
  fill(cur, Object.keys(DATA));
  if (DATA[get('curriculum')]) cur.value = get('curriculum');
  fill(level, Object.keys(DATA[cur.value]));
  if (DATA[cur.value][get('level')]) level.value = get('level');
  subjects(get('subject'));
  if (earlier && !notes.value) {
    notes.value = earlier;
    notes.dispatchEvent(new Event('input', { bubbles: true }));
    $('createQuizBtn').click();
  }

  cur.onchange = () => { set('curriculum', cur.value); fill(level, Object.keys(DATA[cur.value])); set('level', level.value); subjects(); };
  level.onchange = () => { set('level', level.value); subjects(); };
  notes.addEventListener('input', () => set(`notes:${cur.value}:${level.value}:${subject}`, notes.value));
  $('clearNotesBtn').addEventListener('click', () => set(`notes:${cur.value}:${level.value}:${subject}`, ''));

  function tick() {
    const d = new Date();
    const parts = [d.getHours() % 12 || 12, d.getMinutes(), d.getSeconds()].map(n => String(n).padStart(2, '0'));
    parts.forEach((v, i) => {
      const tile = $('flip' + i);
      if (tile.textContent === v) return;
      tile.textContent = v;
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
        tile.animate([{ transform: 'rotateX(-90deg)' }, { transform: 'rotateX(0)' }], 300);
    });
    $('ampm').textContent = d.getHours() < 12 ? 'AM' : 'PM';
  }
  tick();
  setInterval(tick, 1000);
})();
