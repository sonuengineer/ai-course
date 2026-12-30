const STEPS = [
  [5, 'Kya banana hai, tay karo', '"Seat dekho, roko, pay karo. Seat kabhi 2 baar na bike."'],
  [10, 'Hisaab', '"Roz 10 lakh users, average 230 requests/sec, bheed mein 2,300."'],
  [15, 'API aur tables', '"3 tables. Pehle hold, phir payment key ke saath booking."'],
  [25, 'Sabse simple design', '"1 server, 1 Postgres. Har naye box ki wajah bataunga."'],
  [40, 'Ek mushkil hissa', '"Do buyer, ek seat. Ek UPDATE mein check aur write."'],
  [45, 'Kya toot sakta hai', '"Ek zone gire to baaki do aadha-aadha bojh lein."'],
];
let timer; // page badalne par purana timer band karne ke liye

export default {
  title: 'Interview',
  render: (el) => {
    clearInterval(timer);
    let end = 0;
    const clock = el('p', { class: 'clock', role: 'timer' }, '45:00');
    const rows = STEPS.map(([until, what, say], i) => el('tr', {}, el('td', {}, `${STEPS[i - 1]?.[0] ?? 0}-${until}`), el('td', {}, what), el('td', {}, say)));
    const tick = () => {
      const left = Math.max(0, Math.round((end - Date.now()) / 1000));
      const minutes = 45 - left / 60;
      clock.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
      const now = STEPS.findIndex(([until]) => minutes < until);
      rows.forEach((row, i) => row.classList.toggle('now', i === now));
      if (!left) clearInterval(timer);
    };
    const start = el('button', { onclick: () => {
      clearInterval(timer);
      end = Date.now() + 45 * 60 * 1000;
      timer = setInterval(tick, 1000);
      tick();
      start.textContent = 'Phir se shuru';
    } }, 'Shuru karo');
    return [
      el('p', { class: 'problem' }, 'Ticket app ko zor se bol kar samjhao. Hari line batati hai abhi kya bolna hai.'),
      el('div', { class: 'panel' }, clock, start, el('table', { style: 'margin-top:16px' },
        el('thead', {}, el('tr', {}, ['Minute', 'Kya karo', 'Kaise bolo'].map((h) => el('th', {}, h)))), el('tbody', {}, rows))),
      el('p', {}, 'Woh dekhte hain ki aap faisla kaise lete ho, kitne box banate ho ye nahi. Nuksaan khud batao, unke poochne se pehle.'),
    ];
  },
};
