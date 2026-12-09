const $ = (s) => document.querySelector(s);
const state = { theme: localStorage.getItem('theme') || 'dark' };
document.documentElement.dataset.theme = state.theme;
$('#themeToggle').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = state.theme;
  localStorage.setItem('theme', state.theme);
});
document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
  t.classList.add('active');
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.getElementById('panel-' + t.dataset.tab).classList.add('active');
}));

async function api(path, body) {
  const res = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  return res.json();
}

$('#loadDemo').addEventListener('click', async () => {
  const d = await fetch('/api/demo').then(x => x.json());
  const s = JSON.stringify(d.a, null, 2);
  $('#valSchema').value = s;
  $('#genSchema').value = s;
  $('#diffA').value = JSON.stringify(d.a, null, 2);
  $('#diffB').value = JSON.stringify(d.b, null, 2);
  $('#valData').value = JSON.stringify({ id: 1, email: 'a@b.com', age: 30 }, null, 2);
});

$('#runValidate').addEventListener('click', async () => {
  let schema, data;
  try { schema = JSON.parse($('#valSchema').value); } catch (e) { $('#valResult').textContent = 'bad schema JSON: ' + e.message; return; }
  try { data = JSON.parse($('#valData').value); } catch (e) { $('#valResult').textContent = 'bad data JSON: ' + e.message; return; }
  const r = await api('/api/validate', { schema, data });
  if (r.valid) {
    $('#valResult').innerHTML = '<span style="color:var(--good)">valid ✓</span>';
  } else {
    $('#valResult').innerHTML = '<span style="color:var(--bad)">invalid</span><br>' + r.errors.map(e => `${escapeHtml(e.path)}: ${escapeHtml(e.message)}`).join('<br>');
  }
});

$('#runGenerate').addEventListener('click', async () => {
  let schema;
  try { schema = JSON.parse($('#genSchema').value); } catch (e) { $('#genResult').textContent = 'bad schema JSON: ' + e.message; return; }
  const r = await api('/api/generate', { schema });
  $('#genResult').textContent = JSON.stringify(r.data, null, 2);
});

$('#runDiff').addEventListener('click', async () => {
  let a, b;
  try { a = JSON.parse($('#diffA').value); } catch (e) { $('#diffResult').textContent = 'bad A: ' + e.message; return; }
  try { b = JSON.parse($('#diffB').value); } catch (e) { $('#diffResult').textContent = 'bad B: ' + e.message; return; }
  const r = await api('/api/diff', { a, b });
  $('#diffResult').innerHTML = `changes: ${r.changes.length} · breaking: ${r.impact.breaking} · non-breaking: ${r.impact.nonBreaking} · impact score: ${r.impact.score}`;
  $('#diffList').innerHTML = r.changes.map(c => `
    <div class="list-item ${c.breaking ? 'breaking' : 'safe'}">
      <div class="head"><span>${escapeHtml(c.path)}</span><span>${c.breaking ? 'BREAKING' : 'safe'}</span></div>
      <div>${escapeHtml(c.kind)}${c.from !== undefined ? ' · from ' + escapeHtml(JSON.stringify(c.from)) : ''}${c.to !== undefined ? ' → ' + escapeHtml(JSON.stringify(c.to)) : ''}</div>
    </div>
  `).join('') || '<div class="muted">no changes</div>';
});

function escapeHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { /* noop */ } });
