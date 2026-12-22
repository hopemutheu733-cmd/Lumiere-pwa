// Waitlist, saved plans and backup for the adult page
(() => {
  const SUPABASE_URL = 'https://wswqirigeiwypspuwjcf.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_LDvQDOo3UbisQuBffdAggQ_ir_9b0Tc';
  const $ = id => document.getElementById(id);
  if (!window.supabase || SUPABASE_URL.startsWith('PASTE')) {
    $('cloudStatus').textContent = 'Online features are not available right now.';
    return;
  }
  const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  const say = text => { $('cloudStatus').textContent = text; };
  // Student page data stays on the device
  const studentKey = /^lumiere:(notes:|missed:|student|curriculum$|level$|subject$)/;
  const mine = k => k.startsWith('lumiere:') && !studentKey.test(k);
  const email = () => $('cloudEmail').value.trim().toLowerCase();
  const ready = () => $('cloudAdult').checked && $('cloudEmail').reportValidity() && email();
  const check = error => { if (error) throw error; };
  const user = async () => (await db.auth.getSession()).data.session?.user;
  const action = (id, work) => $(id).onclick = async () => {
    try { await work(); } catch { say('That did not work. Check your connection and try again.'); }
  };

  action('waitBtn', async () => {
    if (!ready()) return say('Enter your email and tick the age box.');
    const { error } = await db.from('waitlist').insert({ email: email() });
    if (error && error.code !== '23505') throw error;
    say('You are on the list.');
  });
  action('signInBtn', async () => {
    if (!ready()) return say('Enter your email and tick the age box.');
    check((await db.auth.signInWithOtp({ email: email(), options: { emailRedirectTo: location.href.split('#')[0] } })).error);
    say('Check your email for the sign-in link.');
  });
  action('savePlanBtn', async () => {
    if (!await user()) return say('Sign in first.');
    const plan = JSON.parse(localStorage.getItem('lumiere:weeklyPlan'));
    if (!plan) return say('Make a plan first.');
    check((await db.from('plans').insert({ plan })).error);
    say('Plan saved online.');
  });
  action('backupBtn', async () => {
    const u = await user();
    if (!u) return say('Sign in first.');
    const data = Object.fromEntries(Object.keys(localStorage).filter(mine).map(k => [k, localStorage.getItem(k)]));
    check((await db.from('backups').upsert({ user_id: u.id, data, updated_at: new Date().toISOString() })).error);
    say('Backed up.');
  });
  action('restoreBtn', async () => {
    if (!await user()) return say('Sign in first.');
    const { data, error } = await db.from('backups').select('data').maybeSingle();
    check(error);
    if (!data) return say('No backup found.');
    // Confirm on a second tap, because restoring replaces data on this device
    if ($('restoreBtn').dataset.sure !== 'yes') {
      $('restoreBtn').dataset.sure = 'yes';
      return say('Tap Restore again to replace what is on this device.');
    }
    Object.entries(data.data).filter(([k]) => mine(k)).forEach(([k, v]) => localStorage.setItem(k, v));
    location.reload();
  });
  user().then(u => { if (u) say('Signed in as ' + u.email); });
})();
