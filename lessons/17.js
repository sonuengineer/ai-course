const FAILS = [
  ['Cache band', 'Page thoda slow', 'Database se do, par bheed ko roko'],
  ['Replica band', 'Kuch nahi', 'Doosri replica se padho'],
  ['Primary band', 'Thodi der booking band', 'Replica ko primary banao'],
  ['Worker band', 'Ticket email der se', 'Doosra worker job uthayega'],
  ['Payment ka jawab nahi', '"Payment check ho raha hai"', 'Same key se dobara poocho'],
];

export default {
  title: 'What users see on failure',
  parts: [
    {
      title: 'Payment ka jawab kho gaya',
      problem: 'Payment company ne 500 kaat liye, par jawab aap tak nahi pahuncha. Aapne dobara try kiya. (Payment company yahan nakli hai.)',
      runs: [
        { id: 'noKey', label: 'Bina key', tone: 'bad' },
        { id: 'sameKey', label: 'Same key ke saath', tone: 'good' },
      ],
      diff: `
- await pay({ amount: 500 });
+ await pay({ amount: 500, idempotencyKey: 'order-812' });`,
      why: 'Jawab na aane ka matlab fail nahi hota. Same key bhejo to company samajh jati hai ki ye wahi payment hai.',
      ask: 'User ko tab tak kya dikhayein?',
      answer: '"Payment check ho raha hai." Kabhi "Fail ho gaya, dobara karo" mat likho jab tak pakka na ho.',
    },
    {
      title: 'Kya toota, user ko kya dikha',
      problem: 'Shak ho to bechna rok do. Ek seat do baar kabhi mat becho.',
      render: (el) => el('div', { class: 'panel' }, el('table', {},
        el('thead', {}, el('tr', {}, ['Kya toota', 'User ko kya dikhe', 'Hum kya karein'].map((h) => el('th', {}, h)))),
        el('tbody', {}, FAILS.map((row) => el('tr', {}, row.map((cell) => el('td', {}, cell))))))),
    },
  ],
};
