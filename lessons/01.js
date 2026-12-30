const BOXES = [
  ['16', 'Waiting room', 'Bheed ko dheere-dheere andar bhejo'],
  ['03', 'App servers', 'Ek se zyada, taaki ek gire to chale'],
  ['06', 'Cache', 'Baar-baar poocha gaya jawab yaad rakho'],
  ['14', 'Primary database', 'Seat kisko mili, ye yahin tay hota hai'],
  ['05', 'Replica', 'Database ki copy, sirf padhne ke liye'],
  ['07', 'Queue', 'Slow kaam ki parchi'],
  ['15', 'Worker', 'Parchi uthakar ticket bhejta hai'],
  ['10', 'Rate limit', 'Ek user sab kuch na kha jaye'],
];

export default {
  title: 'The full map',
  render: (el) => [
    el('p', { class: 'problem' }, 'Ek ticket app, jo lakhon logon ki bheed jhel sake. Har box ek lesson hai. Kahin se bhi shuru karo, par page 4 sabse accha hai.'),
    el('div', { class: 'map' }, BOXES.map(([page, name, what]) => el('a', { href: `#${page}` }, el('b', {}, name), el('small', {}, what)))),
    el('h3', { style: 'margin:28px 0 8px' }, 'Har lesson kaise karein'),
    el('ol', {},
      el('li', {}, 'Problem padho.'),
      el('li', {}, 'Laal wala chalao aur dekho kya toota.'),
      el('li', {}, 'Hara wala chalao aur farq dekho.'),
      el('li', {}, 'Code mein sirf badli hui lines padho.'),
      el('li', {}, 'Neeche wale sawaal ka jawab khud socho, phir kholo.')),
  ],
};
