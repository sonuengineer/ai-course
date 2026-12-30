// Kindle jaisa reader. Browser khud text ko columns mein baantta hai, hum ek column = ek page dikhate hain.
import { el } from './app.js';

const GAP = 48; // do pages ke beech ki jagah
const WORDS_PER_MINUTE = 160;

const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private window */ } },
};

export function readerView(page, { blocks, words }, onFinish) {
  const settings = { size: 19, theme: 'sepia', font: 'serif', ...store.get('reader-settings', {}) };
  let current = 0;
  let total = 1;
  let anchor = store.get(`reader-${page}`, 0); // kaunse block par the. Page number font badalne se badal jata hai.

  const meaning = el('div', { class: 'meaning', role: 'status', hidden: true });

  // **mota** aur [[shabd]] ko pehchano
  const rich = (text) => text.split(/(\*\*.+?\*\*|\[\[.+?\]\])/).filter(Boolean).map((part) => {
    if (part.startsWith('**')) return el('b', {}, rich(part.slice(2, -2))); // mote ke andar bhi [[shabd]] ho sakta hai
    if (!part.startsWith('[[')) return part;
    const word = part.slice(2, -2);
    return el('button', { class: 'word', onclick: () => {
      meaning.replaceChildren(el('b', {}, word), ` ${words[word]} `, el('button', { onclick: () => { meaning.hidden = true; } }, 'Close'));
      meaning.hidden = false;
    } }, word);
  });

  const make = {
    h: (text) => el('h2', {}, text),
    p: (text) => el('p', {}, rich(text)),
    note: (text) => el('blockquote', {}, rich(text)),
    code: (text) => el('pre', {}, text),
    list: (items) => el('ul', {}, items.map((item) => el('li', {}, rich(item)))),
  };
  const nodes = blocks.map(([kind, content]) => make[kind](content));
  const text = el('div', { class: 'book-text' }, nodes);
  const paper = el('div', { class: 'paper', tabindex: '0', role: 'region', 'aria-label': 'Book. Use the arrow keys to turn pages.' }, text);

  // clientWidth gol number deta hai. Mobile par 309.2 ko 309 maanein to har page thoda khisakta jata hai.
  const width = () => paper.getBoundingClientRect().width;
  const step = () => width() + GAP;
  const pageOf = (node) => Math.floor((node.getClientRects()[0].left - text.getBoundingClientRect().left + 1) / step());

  const minutesPerBlock = nodes.map((node) => node.textContent.split(/\s+/).length / WORDS_PER_MINUTE);
  const place = el('span', { 'aria-live': 'polite' });
  const fill = el('i');
  const chapters = el('select', { id: 'chapter', name: 'chapter', 'aria-label': 'Choose a chapter', onchange: () => goToBlock(Number(chapters.value)) },
    blocks.flatMap(([kind, title], i) => (kind === 'h' ? [el('option', { value: i }, title)] : [])));
  const back = el('button', { onclick: () => go(current - 1) }, 'Back');
  const next = el('button', { class: 'main', onclick: () => (current === total - 1 ? onFinish() : go(current + 1)) }, 'Next');

  function go(target, remember = true) {
    current = Math.max(0, Math.min(total - 1, target));
    paper.scrollLeft = current * step();
    meaning.hidden = true;
    if (remember) {
      const here = nodes.findIndex((node) => pageOf(node) === current);
      anchor = here >= 0 ? here : nodes.findLastIndex((node) => pageOf(node) < current); // lamba block kai page le sakta hai
      store.set(`reader-${page}`, anchor);
    }
    const left = Math.ceil(minutesPerBlock.slice(anchor).reduce((a, b) => a + b, 0));
    place.textContent = `Page ${current + 1} / ${total}` + (current === total - 1 ? '' : `, ${left} min left`);
    fill.style.width = `${((current + 1) / total) * 100}%`;
    chapters.value = String(blocks.findLastIndex(([kind], i) => kind === 'h' && pageOf(nodes[i]) <= current));
    back.disabled = current === 0;
    next.textContent = current === total - 1 ? 'Start practice' : 'Next';
  }
  const goToBlock = (i) => { go(pageOf(nodes[i])); };

  function layout() {
    if (!paper.clientWidth) return; // doosra tab khula hai
    root.dataset.theme = settings.theme;
    root.dataset.font = settings.font;
    text.style.fontSize = `${settings.size}px`;
    text.style.columnWidth = `${width()}px`;
    text.style.columnGap = `${GAP}px`;
    total = Math.max(1, Math.round((text.scrollWidth + GAP) / step()));
    go(pageOf(nodes[Math.min(anchor, nodes.length - 1)]), false);
  }
  const change = (key, value) => { settings[key] = value; store.set('reader-settings', settings); layout(); };
  const picker = (key, label, options) => {
    const select = el('select', { id: `reader-${key}`, name: key, 'aria-label': label, onchange: () => change(key, select.value) },
      Object.entries(options).map(([value, name]) => el('option', { value, selected: settings[key] === value }, name)));
    return select;
  };

  const root = el('section', { class: 'reader' },
    el('div', { class: 'reader-bar' }, chapters,
      el('button', { 'aria-label': 'Smaller text', onclick: () => change('size', Math.max(15, settings.size - 2)) }, 'A-'),
      el('button', { 'aria-label': 'Bigger text', onclick: () => change('size', Math.min(31, settings.size + 2)) }, 'A+'),
      picker('theme', 'Color', { light: 'White', sepia: 'Sepia', dark: 'Black' }),
      picker('font', 'Font', { serif: 'Book', sans: 'Plain' })),
    paper, meaning,
    el('div', { class: 'reader-progress' }, fill),
    el('div', { class: 'reader-bar' }, back, place, next));

  // Kinare par tap = page palto, Kindle ki tarah
  paper.addEventListener('click', (event) => {
    if (event.target.closest('button') || String(getSelection())) return;
    const x = (event.clientX - paper.getBoundingClientRect().left) / paper.clientWidth;
    if (x > 0.8) go(current + 1);
    if (x < 0.2) go(current - 1);
  });
  let startX = 0;
  paper.addEventListener('touchstart', (event) => { startX = event.touches[0].clientX; }, { passive: true });
  paper.addEventListener('touchend', (event) => {
    const moved = event.changedTouches[0].clientX - startX;
    if (Math.abs(moved) > 40) go(current + (moved < 0 ? 1 : -1));
  });
  // Tab key se kisi aage wale shabd par gaye to page bhi wahi dikhao
  text.addEventListener('focusin', (event) => { const target = pageOf(event.target); if (target !== current) go(target); });

  document.addEventListener('keydown', function onKey(event) {
    if (!root.isConnected) { document.removeEventListener('keydown', onKey); return; }
    if (!paper.clientWidth || event.target.closest('select, textarea, input')) return;
    if (event.key === 'ArrowRight' || event.key === 'PageDown') { event.preventDefault(); go(current + 1); }
    if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); go(current - 1); }
  });
  new ResizeObserver(layout).observe(paper);
  return root;
}
