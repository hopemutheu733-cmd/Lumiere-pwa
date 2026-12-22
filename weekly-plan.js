// 7-day study plan from the local n8n workflow "Lumiere Weekly Plan"
(() => {
  const URL_N8N = 'http://localhost:5678/webhook/lumiere-weekly-plan';
  const KEY = 'lumiere:weeklyPlan';
  const $ = id => document.getElementById(id);
  const show = plan => $('wpList').replaceChildren(...plan.map(step => {
    const li = document.createElement('li');
    li.textContent = step;
    return li;
  }));

  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved) show(saved);
  } catch {}

  $('wpForm').onsubmit = async e => {
    e.preventDefault();
    const button = $('wpButton');
    button.disabled = true;
    $('wpStatus').textContent = 'Making your plan. This can take a minute.';
    try {
      const res = await fetch(URL_N8N, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: $('wpSubject').value.trim(),
          goal: $('wpGoal').value.trim(),
          hours: Number($('wpHours').value)
        })
      });
      if (!res.ok) throw new Error(res.status);
      const { plan } = await res.json();
      if (!Array.isArray(plan)) throw new Error('no plan');
      show(plan);
      try { localStorage.setItem(KEY, JSON.stringify(plan)); } catch {}
      $('wpStatus').textContent = 'Your plan is saved on this device.';
    } catch {
      $('wpStatus').textContent = 'Could not get a plan. Check that n8n is running and the workflow is published.';
    }
    button.disabled = false;
  };
})();
