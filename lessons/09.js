const QUESTIONS = [
  ['Payment hua ya nahi?', 'Relational (MySQL, Postgres)', 'Transaction chahiye: ya sab, ya kuch nahi.'],
  ['User login hai kya?', 'Key-value (Redis)', 'Ek key do, turant ek jawab.'],
  ['"Laal joote, 2000 se kam"', 'Search (Elasticsearch, Meilisearch)', 'Text mein dhundhna aur saath mein filter.'],
  ['Product ki photo', 'Object storage (S3)', 'Badi file hai. Database mein sirf uska link rakho.'],
  ['Chat ke aakhri 50 message, crore log', 'Wide-column (Cassandra, ScyllaDB)', 'Bahut zyada writes, aur hamesha time ke order mein padhna.'],
];
const OPTIONS = QUESTIONS.map((q) => q[1]);

export default {
  title: 'Choosing a database',
  render: (el) => [
    el('p', { class: 'problem' }, 'Pehle ye dekho ki app kya poochti hai, phir database chuno. Shak ho to MySQL ya Postgres se shuru karo.'),
    ...QUESTIONS.map(([question, right, why]) => {
      const verdict = el('div', { 'aria-live': 'polite' });
      return el('div', { class: 'panel quiz' }, el('p', {}, el('b', {}, question)),
        el('div', { class: 'choices' }, OPTIONS.map((option) => el('button', {
          onclick: () => verdict.replaceChildren(el('p', { class: `verdict ${option === right ? 'ok' : 'no'}` },
            option === right ? `Sahi. ${why}` : 'Ye nahi. Phir socho.')),
        }, option))), verdict);
    }),
  ],
};
