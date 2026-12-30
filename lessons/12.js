export default {
  title: 'Doing the math',
  render: (el) => {
    const fields = [
      ['users', 'Total users', 10000000],
      ['active', 'Roz aane wale (%)', 10],
      ['requests', 'Ek user ki requests', 20],
      ['peak', 'Bheed mein kitna guna', 10],
      ['server', 'Ek server kitni requests/sec', 500],
    ];
    const inputs = {};
    const body = el('tbody', { 'aria-live': 'polite' });
    const show = (n) => Math.round(n).toLocaleString('en-IN');

    const update = () => {
      const v = Object.fromEntries(Object.entries(inputs).map(([k, input]) => [k, Math.max(0, Number(input.value) || 0)]));
      const daily = v.users * v.active / 100;
      const average = daily * v.requests / 86400; // 1 din = 86,400 second
      const busy = average * v.peak;
      const servers = v.server ? Math.ceil(busy / v.server) : 0;
      body.replaceChildren(...[
        ['Roz ke users', 'users x %', show(daily)],
        ['Average requests/sec', 'users x requests / 86,400', show(average)],
        ['Bheed mein requests/sec', 'average x guna', show(busy)],
        ['Servers', 'bheed / ek server', show(servers)],
        ['Servers, ek zone gir jaye to bhi', '3 zone, 2 se kaam chale', show(Math.ceil(servers / 2) * 3)],
      ].map((row) => el('tr', {}, row.map((cell) => el('td', {}, cell)))));
    };

    const form = el('div', { class: 'fields' }, fields.map(([key, label, value]) => {
      inputs[key] = el('input', { type: 'number', min: 0, value, oninput: update });
      return el('label', {}, label, inputs[key]);
    }));
    update();
    return [
      el('p', { class: 'problem' }, 'Number badlo aur dekho kitne server lagenge. Ye andaza hai: asli number load test se hi pata chalta hai.'),
      el('div', { class: 'panel' }, form, el('table', {},
        el('thead', {}, el('tr', {}, ['Kya', 'Kaise', 'Jawab'].map((h) => el('th', {}, h)))), body)),
      el('p', {}, 'Yaad rakho: 1 din mein 10 lakh requests = lagbhag 12 requests per second. Sunne mein bada, asal mein chhota.'),
    ];
  },
};
