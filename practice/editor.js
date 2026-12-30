// Code likhne ka box: bhasha chuno, likho, check karo. Code isi browser mein save rehta hai.
import { el } from '../app.js';

const LIMIT = 5000; // itne ms mein khatam na ho to loop atka hua maano

function startWorker(language) {
  const worker = new Worker(new URL(`run-${language}.js`, import.meta.url), { type: 'module' });
  const ready = new Promise((resolve, reject) => {
    worker.addEventListener('message', ({ data }) => data.type === 'ready' && resolve());
    worker.addEventListener('error', () => reject(new Error(language === 'py' ? 'Python did not load. Is the internet on?' : 'The code runner did not load.')));
  });
  return { worker, ready };
}

const workers = {}; // Python load hone mein time lagta hai, isliye ek baar load karke rakho

async function runCode(language, code, tests, onMessage) {
  const { worker, ready } = (workers[language] ??= startWorker(language));
  const drop = () => { worker.terminate(); delete workers[language]; };
  try { await ready; } catch (error) { drop(); throw error; }
  await new Promise((resolve, reject) => {
    const finish = (settle, value) => { clearTimeout(timer); worker.onmessage = null; settle(value); };
    const timer = setTimeout(() => { drop(); finish(reject, new Error('Your code does not stop. Where does the loop end?')); }, LIMIT);
    worker.onmessage = ({ data }) => (data.type === 'done' ? finish(resolve) : onMessage(data));
    worker.postMessage({ code, tests });
  });
  if (language === 'js') drop(); // JS worker turant ban jata hai, har baar saaf shuru karo
}

function load(key) { try { return localStorage.getItem(key); } catch { return null; } }
function save(key, value) { try { localStorage.setItem(key, value); } catch { /* private window */ } }

export function practiceView(page, { task, languages }) {
  let language = 'js';
  const key = () => `practice-${page}-${language}`;
  const box = el('textarea', { id: 'code', name: 'code', class: 'code', rows: 20, spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', wrap: 'off', 'aria-label': 'Your code' });
  const output = el('div', { class: 'checks', 'aria-live': 'polite' });
  const solution = el('pre', { class: 'diff', tabindex: '0' });
  const answer = el('details', {}, el('summary', {}, 'Show solution (try it yourself first)'), solution);

  const tabs = Object.entries(languages).map(([id, { name }]) => el('button', { class: 'tab', onclick: () => choose(id) }, name));
  function choose(id) {
    language = id;
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', Object.keys(languages)[i] === id));
    box.value = load(key()) ?? languages[id].starter;
    solution.replaceChildren(...languages[id].solution.split('\n').map((line) => el('span', {}, line || ' ')));
    answer.open = false;
    output.replaceChildren();
  }

  let leaveBox = false; // Esc ke baad Tab box se bahar le jata hai, keyboard walon ke liye
  box.addEventListener('input', () => save(key(), box.value));
  box.addEventListener('keydown', (event) => {
    if (event.key === 'Tab' && !event.shiftKey && !leaveBox) {
      event.preventDefault();
      box.setRangeText(language === 'py' ? '    ' : '  ', box.selectionStart, box.selectionEnd, 'end');
      save(key(), box.value);
    }
    leaveBox = event.key === 'Escape';
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); run.click(); }
  });

  const run = el('button', { class: 'main', onclick: async () => {
    const chosen = language;
    const show = (node) => chosen === language && output.append(node);
    [run, reset, ...tabs].forEach((b) => { b.disabled = true; });
    output.replaceChildren();
    if (chosen === 'py' && !workers.py) output.append(el('p', { class: 'hint' }, 'Loading Python. The first time takes a little longer...'));
    let passed = 0;
    let total = 0;
    try {
      await runCode(chosen, box.value, languages[chosen].tests, (data) => {
        output.querySelector('.hint')?.remove();
        if (data.type === 'log') show(el('pre', { class: 'log' }, data.text));
        if (data.type === 'error') show(el('p', { class: 'verdict no' }, data.text));
        if (data.type === 'check') {
          total++;
          if (data.ok) passed++;
          show(el('p', { class: `verdict ${data.ok ? 'ok' : 'no'}` }, `${data.ok ? 'Pass' : 'Not yet'}: ${data.name}`,
            data.ok ? '' : el('small', {}, data.error ? `${data.error}. ${data.hint}` : data.hint)));
        }
      });
      if (total) show(el('p', { class: 'score' }, passed === total ? `${passed} / ${total}. Done! Now write it in the other language.` : `${passed} / ${total} pass`));
    } catch (error) {
      output.querySelector('.hint')?.remove();
      show(el('p', { class: 'verdict no' }, error.message));
    }
    [run, reset, ...tabs].forEach((b) => { b.disabled = false; });
  } }, 'Check');

  const reset = el('button', { class: 'tab', onclick: () => {
    if (!confirm('Your code will be removed. Start over?')) return;
    box.value = languages[language].starter;
    save(key(), box.value);
    output.replaceChildren();
  } }, 'Reset');

  choose('js');
  return el('article', {},
    el('h2', {}, 'Write it yourself'),
    el('p', { class: 'problem' }, task),
    el('div', { class: 'panel' },
      el('div', { class: 'choices' }, tabs), box,
      el('div', { class: 'choices' }, run, reset, el('span', { class: 'hint' }, 'Or press Ctrl + Enter')),
      output),
    answer);
}
