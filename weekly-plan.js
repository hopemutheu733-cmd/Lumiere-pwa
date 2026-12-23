// Lumiere 7-day study plan, using the Supabase "weekly-plan" function
(() => {
  const $ = id => document.getElementById(id);
  const form = $('wpForm');
  if (!form) return;

  const STORE = 'lumiere-weekly-plan';

  function show(plan) {
    const list = $('wpList');
    list.textContent = '';
    plan.split('\n')
      .map(line => line.replace(/[*#]/g, '').trim())
      .filter(Boolean)
      .forEach(line => {
        const li = document.createElement('li');
        li.textContent = line;
        li.style.padding = '8px 0';
        list.appendChild(li);
      });
  }

  // Reads the public project URL and key already in cloud.js
  async function config() {
    const code = await (await fetch('cloud.js')).text();
    const url = code.match(/https:\/\/[a-z0-9]+\.supabase\.co/);
    const key = code.match(/sb_publishable_[\w-]+|eyJ[\w-]+\.[\w-]+\.[\w-]+/);
    if (!url || !key) throw new Error('Supabase settings not found in cloud.js');
    return { url: url[0] + '/functions/v1/weekly-plan', key: key[0] };
  }

  try {
    const saved = localStorage.getItem(STORE);
    if (saved) show(saved);
  } catch {}

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = $('wpButton');
    const status = $('wpStatus');
    button.disabled = true;
    status.textContent = 'Making your plan…';

    try {
      const { url, key } = await config();
      const headers = { 'Content-Type': 'application/json', apikey: key };
      if (key.startsWith('eyJ')) headers.Authorization = 'Bearer ' + key;

      const res = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          subject: $('wpSubject').value.trim(),
          goal: $('wpGoal').value.trim(),
          hoursPerDay: Number($('wpHours').value)
        })
      });
      const data = await res.json();
      if (!res.ok || !data.plan) {
        throw new Error(data.error || data.message || 'Error ' + res.status);
      }

      show(data.plan);
      status.textContent = 'Your plan is ready.';
      try { localStorage.setItem(STORE, data.plan); } catch {}
    } catch (err) {
      console.error(err);
      status.textContent = "Couldn't make a plan. Check your internet and try again.";
    } finally {
      button.disabled = false;
    }
  });
})();
