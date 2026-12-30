// Page dikhana, button dabne par demo chalana, result banana.

const PAGES = [
  ['01', 'The full map'],
  ['02', 'Measuring: average vs p99'],
  ['03', 'Adding servers'],
  ['04', 'Index and transaction'],
  ['05', 'Data copies (replica)'],
  ['06', 'Cache'],
  ['07', 'Queue'],
  ['08', 'Sharding'],
  ['09', 'Choosing a database'],
  ['10', 'Rate limit'],
  ['11', 'When something goes down'],
  ['12', 'Doing the math'],
  ['13', 'Ticket app V1'],
  ['14', 'One seat, 100 buyers'],
  ['15', 'Growing the app'],
  ['16', 'Waiting room'],
  ['17', 'What users see on failure'],
  ['18', 'Interview'],
  ['19', '30-day plan'],
];
const AI_PAGES = [
  ['ai01', 'LLM API call and cost'],
  ['ai02', 'Reliable JSON from AI'],
  ['ai03', 'Streaming answers'],
  ['ai04', 'Timeout, retry, backup'],
  ['ai05', 'Keyword vs meaning search'],
  ['ai06', 'Splitting documents (chunking)'],
  ['ai07', 'Hybrid search and filters'],
  ['ai08', 'Sources and "I don\'t know"'],
  ['ai09', 'The agent loop'],
  ['ai10', 'Building good tools'],
  ['ai11', 'Rules in code, approval'],
  ['ai12', 'Memory in long chats'],
  ['ai13', 'MCP: one plug for tools'],
  ['ai14', 'Testing AI'],
  ['ai15', 'Hidden orders (prompt injection)'],
  ['ai16', 'Keeping customer data apart'],
  ['ai17', 'AI work in a queue'],
  ['ai18', 'Cost and speed'],
  ['ai19', 'Logs: what happened inside'],
  ['ai20', 'Full quote assistant'],
  ['ai21', '30 interview questions'],
  ['ai22', 'RAG design in 45 minutes'],
  ['ai23', 'Your project in 2 minutes'],
];
const IDS = [...PAGES, ...AI_PAGES].map(([id]) => id);

// Chhota helper: el('p', {class: 'x'}, 'text'). Text hamesha safe rehta hai, HTML nahi banta.
export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (value !== false && value != null) node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children.flat().map((c) => (c instanceof Node ? c : String(c))));
  return node;
}

const views = {
  bars: ({ items, max }) => el('div', { class: 'bars' }, items.map((item) => {
    const width = Math.min(100, Math.max(1, (item.value / (max ?? Math.max(...items.map((i) => i.value)))) * 100));
    return el('div', { class: 'bar' },
      el('span', {}, item.label),
      el('div', { class: 'track' }, el('i', { style: `width:${width}%` })),
      el('b', {}, `${item.value < 10 && !Number.isInteger(item.value) ? item.value.toFixed(1) : Math.round(item.value)} ${item.unit}`));
  })),

  dots: ({ items, on, off }) => {
    const yes = items.filter(Boolean).length;
    return el('div', {},
      el('div', { class: 'dots', role: 'img', 'aria-label': `${on}: ${yes}, ${off}: ${items.length - yes}` },
        items.map((ok) => el('i', { class: ok ? 'on' : '' }))),
      el('p', { class: 'legend' }, el('i', { class: 'on' }), `${on}: ${yes}`, el('i'), `${off}: ${items.length - yes}`));
  },

  table: ({ head, rows }) => el('table', {},
    el('thead', {}, el('tr', {}, head.map((h) => el('th', {}, h)))),
    el('tbody', {}, rows.map((row) => el('tr', {}, row.map((cell) => el('td', {}, cell)))))),
};

// Internet wale version mein database nahi hota. Build ne asli results yahan save kiye hain.
const recorded = document.querySelector('meta[name=mode]')?.content === 'static'
  ? await (await fetch('recorded.json')).json()
  : null;

async function runDemo(page, id) {
  if (recorded) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return recorded.results[page][id];
  }
  let response;
  try {
    response = await fetch(`run/${page}/${id}`, { method: 'POST' });
  } catch {
    throw new Error('Server is off. Run: npm run ui');
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

function runCard(page, run) {
  const result = el('div', { class: 'result', 'aria-live': 'polite' }, el('p', { class: 'hint' }, 'Press the button to see the result here.'));
  const button = el('button', {
    onclick: async () => {
      button.disabled = true;
      button.textContent = 'Running...';
      try {
        const data = await runDemo(page, run.id);
        result.replaceChildren(
          el('p', { class: `verdict ${data.good ? 'ok' : 'no'}` }, data.verdict),
          ...data.views.map((view) => views[view.type](view)));
      } catch (error) {
        result.replaceChildren(el('p', { class: 'verdict no' }, error.message));
      }
      button.disabled = false;
      button.textContent = recorded ? 'Show again' : 'Run again';
    },
  }, recorded ? 'Show result' : 'Run');
  return el('section', { class: `card ${run.tone}` }, el('header', {}, el('h3', {}, run.label), button), result);
}

function diffView(diff) {
  return el('pre', { class: 'diff', tabindex: '0' }, diff.replace(/^\n/, '').split('\n').map((line) => {
    const kind = line.startsWith('+') ? 'add' : line.startsWith('-') ? 'del' : '';
    return el('span', { class: kind }, line || ' ');
  }));
}

function partView(page, part) {
  return el('article', {}, [
    el('h2', {}, part.title),
    el('p', { class: 'problem' }, part.problem),
    part.render ? part.render(el) : el('div', { class: 'cards' }, part.runs.map((run) => runCard(page, run))),
    part.diff ? [el('h3', {}, 'What changed in the code'), diffView(part.diff)] : [],
    part.why ? el('p', {}, part.why) : [],
    part.ask ? el('details', {}, el('summary', {}, part.ask), el('p', {}, part.answer)) : [],
  ].flat());
}

function guessView({ question, options, right, why }) {
  const verdict = el('div', { 'aria-live': 'polite' });
  return el('div', { class: 'panel quiz' }, el('p', {}, el('b', {}, 'Guess first: '), question),
    el('div', { class: 'choices' }, options.map((option, i) => el('button', {
      onclick: () => verdict.replaceChildren(el('p', { class: `verdict ${i === right ? 'ok' : 'no'}` }, `${i === right ? 'Correct.' : 'Not quite.'} ${why}`)),
    }, option))), verdict);
}

const interviewView = (questions, english = []) => el('article', {}, el('h2', {}, 'Interview questions'),
  el('p', { class: 'problem' }, 'Say your answer out loud first, then open it.'),
  questions.map(([question, answer], i) => el('details', {}, el('summary', {}, question), el('p', {}, answer),
    english[i]?.[1] ? el('div', { class: 'english', lang: 'en' }, el('b', {}, 'In English'), el('p', {}, el('i', {}, english[i][0])), el('p', {}, english[i][1])) : '')));

const listView = (title, items) => el('article', {}, el('h2', {}, title), el('ul', {}, items.map((item) => el('li', {}, item))));

// Theory "Read" mein, practical "Practice" mein
function readAndDo(page, book, readerView, body) {
  const work = el('div', { hidden: true }, body);
  const open = (doing) => {
    work.hidden = !doing;
    reading.hidden = doing;
    [read, act].forEach((tab, i) => tab.setAttribute('aria-pressed', Boolean(i) === doing));
    scrollTo(0, 0);
  };
  const read = el('button', { class: 'tab', 'aria-pressed': 'true', onclick: () => open(false) }, 'Read');
  const act = el('button', { class: 'tab', 'aria-pressed': 'false', onclick: () => open(true) }, 'Practice');
  const reading = readerView(page, book, () => open(true));
  return [el('div', { class: 'choices modes' }, read, act), reading, work];
}

const currentPage = () => (IDS.includes(location.hash.slice(1)) ? location.hash.slice(1) : IDS[0]);

async function show() {
  const page = currentPage();
  document.querySelector('#nav').replaceChildren(
    ...[['System Design', PAGES], ['AI Engineer', AI_PAGES]].flatMap(([title, pages]) => [
      el('strong', {}, title),
      el('ol', {}, pages.map(([id, name]) => el('li', {},
        el('a', { href: `#${id}`, 'aria-current': id === page && 'page' }, el('span', {}, Number(id.replace('ai', ''))), name)))),
    ]),
    el('p', {}, 'System Design idea: ', el('a', { href: 'https://x.com/_jaydeepkarale/status/2136069405733974491' }, 'Jaydeep Karale')));

  const { default: lesson } = await import(`./lessons/${page}.js`);
  const practice = lesson.practice && (await import('./practice/editor.js')).practiceView(page, lesson.practice);
  const [book, reader] = lesson.book ? await Promise.all([import(`./books/${page}.js`), import('./reader.js')]) : [];
  const english = lesson.interview && (await import('./interview-english.js')).default;
  if (page !== currentPage()) return; // tab tak doosra page khul gaya
  document.title = `${lesson.title} - System Design`;
  const body = [
    ...(recorded && lesson.parts ? [el('p', { class: 'note' }, `These results were saved on ${recorded.date} by running the real code. The button shows the saved result.`)] : []),
    ...(lesson.guess ? [guessView(lesson.guess)] : []),
    ...(lesson.parts ?? []).map((part) => partView(page, part)),
    ...(practice ? [practice] : []),
    ...(lesson.fails ? [listView('Where this fails', lesson.fails)] : []),
    ...(lesson.interview ? [interviewView(lesson.interview, english?.[page])] : []),
    ...(lesson.sources ? [listView('Read more', lesson.sources.map(([name, href]) => el('a', { href }, name)))] : []),
    ...(lesson.render ? [lesson.render(el)].flat() : []),
  ];
  document.querySelector('#main').replaceChildren(el('h1', {}, lesson.title),
    ...(book ? readAndDo(page, book, reader.readerView, body) : body));
  scrollTo(0, 0);
}

addEventListener('hashchange', show);
show();
