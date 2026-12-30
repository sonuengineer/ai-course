const PLAN = [
  ['Din 1-7: ek server, ek database', ['3 tables khud banao (page 13)', 'Ek slow query ko index se tez karo (page 4)']],
  ['Din 8-14: seat rokna', ['Hold jo khud khatam ho (page 14)', '100 buyers, 1 seat, 1 winner (page 14)']],
  ['Din 15-21: cache aur queue', ['Seat map cache karo (page 6)', 'Worker ko beech mein band karo, ticket na khoye (page 15)']],
  ['Din 22-30: load test', ['k6 se tab tak load badhao jab tak app toote', 'Ek page likho: pehle kya toota aur kyun']],
  ['Main ab ye kar sakta hun', ['Users se requests/sec nikalna', 'Har box kyun hai, ye batana', 'Payment retry bina 2 baar paise kaate', 'Bheed mein pehle kya band karunga, batana']],
];
const KEY = 'system-design-plan';

export default {
  title: '30-day plan',
  render: (el) => {
    let done;
    try { done = new Set(JSON.parse(localStorage.getItem(KEY)) ?? []); } catch { done = new Set(); }
    const total = PLAN.flatMap((p) => p[1]).length;
    const count = el('p', { class: 'problem', 'aria-live': 'polite' });
    const update = () => { count.textContent = `${done.size} / ${total} ho gaya. Tick isi browser mein save rehta hai.`; };
    update();
    return [count, ...PLAN.map(([title, items]) => el('div', { class: 'panel quiz' }, el('h3', {}, title),
      items.map((item) => {
        const box = el('input', { type: 'checkbox', checked: done.has(item), onchange: () => {
          if (box.checked) done.add(item); else done.delete(item);
          localStorage.setItem(KEY, JSON.stringify([...done]));
          update();
        } });
        return el('label', { class: 'check' }, box, item);
      })))];
  },
};
