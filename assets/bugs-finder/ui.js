// Bugs Finder on gamescrusher97.com. The checks themselves (check.js and the files it loads) come from
// github.com/gamescrusher97/bugs-finder and are copied here by _build-tool-pages.py.
import { check, describe } from './check.js';

const $ = id => document.getElementById(id);
const GROUPS = [['error', 'Must fix'], ['warning', 'Check this'], ['info', 'Good to know']];
const AIS = [['ChatGPT', 'https://chatgpt.com/'], ['Gemini', 'https://gemini.google.com/app'], ['Claude', 'https://claude.ai/new'], ['Grok', 'https://grok.com/']];
const LIMIT = 8;
let store = 'play', run = 0;

// The report as a question for an AI. Key values and pieces of the app's code are left out, only the file name stays.
export function question(r) {
  const shop = r.store === 'huawei' ? 'HUAWEI AppGallery' : 'Google Play', a = r.app;
  const lines = [`I checked my Android app with Bugs Finder before uploading it to ${shop}.`,
    r.findings.length
      ? 'Explain each point below in simple words and tell me step by step how to fix it, the most important one first. Then suggest what else I can improve in this release.'
      : 'It found no problems. What else should I check or improve before I upload it?',
    'Ask me if you need to see a file or a setting. Store rules change, so check the current rules if you can.', '',
    `App: ${a.kind.toUpperCase()}, ${(a.size / 1048576).toFixed(1)} MB, minimum Android SDK ${a.minSdk}, target SDK ${a.targetSdk}`];
  let n = 0;
  for (const [level, name] of GROUPS) {
    const list = r.findings.filter(f => f.level === level);
    if (list.length) lines.push('', name.toUpperCase());
    for (const f of list) {
      lines.push(`${++n}. ${f.title}`, `   Hint: ${f.fix}`);
      const where = [...new Set(['secret', 'other-store-name'].includes(f.id) ? f.where.map(w => w.split(': ')[0]) : f.where)];
      if (where.length) lines.push(`   Where: ${where.slice(0, 5).join('; ')}${where.length > 5 ? `; and ${where.length - 5} more` : ''}`);
    }
  }
  return lines.join('\n');
}

const reader = file => ({ size: file.size, read: async (o, n) => new Uint8Array(await file.slice(o, o + n).arrayBuffer()) });

// Compiles a script without running it. Modules cannot be compiled this way in a browser, so they are skipped.
function checkScript(code, isModule) {
  if (isModule) return null;
  try { new Function(code); return null; } catch (e) { return e instanceof SyntaxError ? e.message : null; }
}

function el(tag, props = {}, ...children) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...children.filter(c => c !== null));
  return n;
}

function finding(f) {
  const where = f.where.slice(0, LIMIT).map(w => el('li', {}, w));
  if (f.where.length > LIMIT) where.push(el('li', {}, `and ${f.where.length - LIMIT} more`));
  return el('li', { className: f.level }, el('b', {}, f.title), el('p', {}, f.fix), where.length ? el('ul', {}, ...where) : null,
    f.source ? el('a', { href: f.source, target: '_blank', rel: 'noopener' }, 'Read the rule') : null);
}

// Copies at once, while the click still counts: the new tab takes the focus right after it.
function copy(text) {
  const t = el('textarea', { value: text, readOnly: true, className: 'bf-copy' });
  document.body.append(t);
  t.select(); t.setSelectionRange(0, text.length);
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { /* shown below */ }
  t.remove();
  return ok;
}

function askBox(text, title) {
  const area = el('textarea', { value: text, readOnly: true, rows: 10 }), more = el('details', {}, el('summary', {}, 'See the question'), area), state = el('div', { className: 'bf-state' });
  area.setAttribute('aria-label', 'Question for the AI');
  state.setAttribute('role', 'status');
  const links = AIS.map(([name, href]) => {
    const a = el('a', { className: 'tchip', href, target: '_blank', rel: 'noopener' }, `Ask ${name}`);
    a.onclick = e => {
      if (copy(text)) { state.textContent = `Question copied. Paste it in ${name}.`; return; }
      e.preventDefault(); more.open = true; area.focus(); area.select();
      state.textContent = `Copy the question below, then open ${name} and paste it.`;
    };
    return a;
  });
  return el('div', { className: 'tbox bf-ask' }, el('h3', {}, title),
    el('p', {}, 'Tap an AI. The question about your report is copied and the AI opens in a new tab. Paste it there.'),
    el('div', { className: 'tchips' }, ...links), state, more,
    el('p', { className: 'tmeta' }, 'You use your own account there, a free one is enough. Your app file and the values of keys are not in the question. AI can be wrong, so test every change.'));
}

function show(r) {
  const d = describe(r), s = r.summary;
  const ask = askBox(question(r), r.findings.length ? 'Ask AI how to fix it' : 'Ask AI for more ideas'), smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const stat = ([level, name]) => el('div', { className: `tstat ${s[level] ? level : ''}` }, el('b', {}, String(s[level])), el('small', {}, name));
  $('bfResult').replaceChildren(
    el('div', { className: 'tbox' },
      el('h3', { className: 'bf-app' }, d.title), el('p', { className: 'tsub' }, d.facts),
      el('div', { className: 'tgrid bf-stats' }, ...GROUPS.map(stat)),
      s.error ? null : el('p', { className: 'bf-ok' }, 'Nothing that must be fixed.'),
      r.findings.length > 2 ? el('button', { type: 'button', className: 'tbtn ghost small bf-jump', onclick: () => ask.scrollIntoView({ block: 'center', behavior: smooth }) }, 'Ask AI how to fix it') : null,
      ...GROUPS.filter(([level]) => s[level]).flatMap(([level, name]) => [el('h4', {}, name), el('ul', { className: 'bf-list' }, ...r.findings.filter(f => f.level === level).map(finding))]),
      el('p', { className: 'tmeta' }, `Store rules as of ${r.rulesUpdated}. The stores make the final decision.`)),
    ask);
}

const fail = text => $('bfResult').replaceChildren(el('div', { className: 'tbox bf-fail' }, text));

async function start() {
  const file = $('bfFile').files[0], previous = $('bfPrev').files[0], button = $('bfGo');
  if (!file) { fail('Choose an APK or AAB file first.'); return; }
  const mine = ++run;
  button.disabled = true; button.textContent = 'Checking...';
  $('bfResult').replaceChildren();
  let done;
  try {
    const r = await check(reader(file), { store, previous: previous ? reader(previous) : null, checkScript });
    done = () => show(r);
  } catch (e) { done = () => fail(`Could not check the file. ${e.message}`); }
  if (mine !== run) return;   // something else was chosen in the meantime
  button.disabled = false; button.textContent = 'Check the app';
  done();
  $('bfResult').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

// A result belongs to what was chosen when the button was pressed, so it goes away when something changes.
function changed() {
  run++;
  const file = $('bfFile').files[0], previous = $('bfPrev').files[0];
  $('bfName').textContent = file ? file.name : 'Choose an APK or AAB file';
  $('bfPrevName').textContent = previous ? previous.name : '';
  $('bfGo').disabled = false; $('bfGo').textContent = 'Check the app';
  $('bfResult').replaceChildren();
}

export function init() {
  const drop = $('bfDrop'), shops = document.querySelectorAll('[data-bf-store]');
  shops.forEach(b => {
    b.onclick = () => {
      if (store === b.dataset.bfStore) return;
      store = b.dataset.bfStore;
      shops.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      changed();
    };
  });
  $('bfFile').onchange = changed; $('bfPrev').onchange = changed; $('bfGo').onclick = start;
  for (const t of ['dragenter', 'dragover']) drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add('over'); });
  for (const t of ['dragleave', 'drop']) drop.addEventListener(t, e => { e.preventDefault(); drop.classList.remove('over'); });
  drop.addEventListener('drop', e => { if (e.dataTransfer.files.length) { $('bfFile').files = e.dataTransfer.files; changed(); } });
  changed();
}
