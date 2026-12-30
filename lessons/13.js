export default {
  title: 'Ticket app V1',
  parts: [
    {
      title: '4 API, 3 tables, 1 server',
      problem: 'Pehle 100 users ke liye itna kaafi hai. Asha aur Ravi dono seat 14C chahte hain.',
      runs: [{ id: 'flow', label: 'Poora safar', tone: 'good' }],
      diff: `
+ events   (id, name)
+ seats    (event_id, seat, held_by, held_until, booked)
+          -- PRIMARY KEY (event_id, seat): ek seat ki ek hi row
+ bookings (id, event_id, seat, user_id, payment_key)
+          -- payment_key UNIQUE: ek payment, ek booking`,
      why: 'Server baad mein badhana aasan hai, tables badalna mushkil. Isliye pehle tables sahi karo.',
      ask: '409 ka matlab?',
      answer: 'Conflict: request theek thi, par seat abhi kisi aur ke paas hai. App ise dekh kar "doosri seat chuno" dikha sakti hai.',
    },
    {
      title: 'Internet slow tha, dobara click kiya',
      problem: 'Asha ka pehla payment ho gaya, par jawab nahi dikha. Usne dobara Pay dabaya.',
      runs: [
        { id: 'newKey', label: 'Har click par nayi key', tone: 'bad' },
        { id: 'sameKey', label: 'Dono click par wahi key', tone: 'good' },
      ],
      diff: `
- const key = crypto.randomUUID();       // click ke andar
+ const key = savedKey ?? crypto.randomUUID(); // page khulte hi, ek baar
  post('/bookings', { seat: '14C', payment_key: key });`,
      why: 'Same key se server samajh jata hai ki ye nayi booking nahi, purani ka retry hai. To wahi ticket lauta deta hai.',
      ask: 'Key browser banaye ya server?',
      answer: 'Browser (ya checkout page). Server banayega to har request nayi lagegi aur retry pehchana nahi jayega.',
    },
  ],
};
