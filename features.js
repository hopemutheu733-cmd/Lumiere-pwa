(() => {
  const get = (k, f) => {
    try { return JSON.parse(localStorage.getItem('lumiere:' + k)) ?? f; } catch { return f; }
  };
  const set = (k, v) => {
    try { localStorage.setItem('lumiere:' + k, JSON.stringify(v)); } catch {}
  };
  const make = (tag, text = '', props = {}) =>
    Object.assign(document.createElement(tag), { textContent: text, ...props });

  const data = {
    cards: get('cards', []),
    library: get('library', []),
    plan: get('plan', []),
    history: get('history', {})
  };

  document.head.appendChild(make('style', `
    .lx-bar{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}
    .lx-bar button,.lx button{padding:8px 14px;border:1px solid #d9a9b9;border-radius:20px;background:#fff;color:#4a2b36;cursor:pointer}
    .lx{width:min(92vw,520px);max-height:85vh;border:0;border-radius:16px;background:#fff7fa;color:#4a2b36}
    .lx input,.lx textarea{width:100%;box-sizing:border-box;margin:4px 0;padding:8px;border:1px solid #d9a9b9;border-radius:8px}
    .lx .item{border-bottom:1px solid #f0d5de;padding:8px 0;white-space:pre-wrap}
    .lx progress{width:100%}
  `));

  const dialog = make('dialog', '', { className: 'lx' });
  const body = make('div');
  dialog.append(make('button', 'Close', { onclick: () => dialog.close() }), body);
  document.body.appendChild(dialog);

  function remove(key, i, view) {
    data[key].splice(i, 1);
    set(key, data[key]);
    view();
  }
  function form(key, fields, view) {
    const inputs = fields.map(([tag, placeholder, type]) => {
      const input = make(tag, '', { placeholder });
      if (type) input.type = type;
      return input;
    });
    const add = make('button', 'Add', { onclick: () => {
      const values = inputs.map(i => i.value.trim());
      if (values.some(v => !v)) return;
      data[key].push(values);
      set(key, data[key]);
      view();
    }});
    body.append(...inputs, add);
  }

  const views = {
    Flashcards() {
      body.replaceChildren(make('h2', 'Flashcards'));
      form('cards', [['input', 'Question'], ['input', 'Answer']], views.Flashcards);
      data.cards.forEach(([q, a], i) => {
        const row = make('div', '', { className: 'item' });
        const text = make('div', 'Q: ' + q);
        const flip = make('button', 'Flip', { onclick: () => {
          text.textContent = text.textContent.startsWith('Q') ? 'A: ' + a : 'Q: ' + q;
        }});
        row.append(text, flip, make('button', 'Delete', { onclick: () => remove('cards', i, views.Flashcards) }));
        body.appendChild(row);
      });
    },
    Library() {
      body.replaceChildren(make('h2', 'Offline Library'));
      form('library', [['input', 'Title'], ['textarea', 'Paste your study notes']], views.Library);
      data.library.forEach(([title, text], i) => {
        const row = make('details', '', { className: 'item' });
        row.append(make('summary', title), make('p', text),
          make('button', 'Delete', { onclick: () => remove('library', i, views.Library) }));
        body.appendChild(row);
      });
    },
    Planner() {
      body.replaceChildren(make('h2', 'Study Planner'));
      form('plan', [['input', 'Date', 'date'], ['input', 'What will you study?']], views.Planner);
      data.plan.sort((a, b) => a[0].localeCompare(b[0]));
      data.plan.forEach((item, i) => {
        const [date, task, done] = item;
        const row = make('div', '', { className: 'item' });
        const box = make('input', '', { type: 'checkbox', checked: !!done });
        box.style.width = 'auto';
        box.onchange = () => { item[2] = box.checked; set('plan', data.plan); };
        row.append(box, ` ${date}: ${task} `, make('button', 'Delete', { onclick: () => remove('plan', i, views.Planner) }));
        body.appendChild(row);
      });
    },
    Progress() {
      body.replaceChildren(make('h2', 'Progress'));
      let total = 0;
      for (let back = 6; back >= 0; back--) {
        const d = new Date();
        d.setDate(d.getDate() - back);
        const mins = data.history[d.toDateString()] || 0;
        total += mins;
        body.append(make('div', `${d.toDateString().slice(0, 10)}: ${mins} min`),
          make('progress', '', { max: 120, value: mins }));
      }
      const done = data.plan.filter(p => p[2]).length;
      body.append(
        make('p', `Last 7 days: ${total} minutes`),
        make('p', `Planner: ${done} of ${data.plan.length} done`),
        make('p', `Flashcards: ${data.cards.length}`)
      );
    }
  };

  const bar = make('nav', '', { className: 'lx-bar' });
  Object.keys(views).forEach(name =>
    bar.appendChild(make('button', name, { onclick: () => { views[name](); dialog.showModal(); } })));
  document.querySelector('.dashboard').before(bar);

  // Record study minutes each time a timer session finishes (needs the new app.js)
  if (typeof completeSession === 'function') {
    const original = completeSession;
    window.completeSession = () => {
      original();
      const today = new Date().toDateString();
      data.history[today] = (data.history[today] || 0) + minutes;
      set('history', data.history);
    };
  }
})();
