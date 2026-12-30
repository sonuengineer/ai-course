export default {
  title: 'Index and transaction',
  parts: [
    {
      title: 'Index: query ko tez karna',
      problem: '20 lakh orders mein se ek user ke 10 naye orders chahiye.',
      runs: [
        { id: 'noIndex', label: 'Bina index', tone: 'bad' },
        { id: 'withIndex', label: 'Index ke saath', tone: 'good' },
        { id: 'wrongQuery', label: 'Wahi index, doosri query', tone: 'plain' },
      ],
      diff: `
+ CREATE INDEX orders_user_date
+   ON orders (user_id, created_at DESC);

  SELECT * FROM orders
  WHERE user_id = 500
  ORDER BY created_at DESC LIMIT 10;`,
      why: 'Query wahi hai, bas index juda. Index kitab ke peeche wali list jaisa hai: poori kitab nahi padhni padti.',
      ask: 'Teesra button index hone par bhi slow kyun hai?',
      answer: 'Index pehle user_id se sorted hai. "Aaj ke orders" mein user_id hai hi nahi, isliye Postgres ko poori table padhni padi. Uske liye created_at par alag index chahiye.',
    },
    {
      title: 'Transaction: ya sab, ya kuch nahi',
      problem: 'Asha se Ravi ko 50 bhej rahe hain. Beech mein server crash ho gaya.',
      runs: [
        { id: 'noTransaction', label: 'Bina transaction', tone: 'bad' },
        { id: 'withTransaction', label: 'Transaction ke saath', tone: 'good' },
      ],
      diff: `
+ BEGIN;
  UPDATE accounts SET balance = balance - 50 WHERE id = 1;
  -- yahan crash ho gaya
  UPDATE accounts SET balance = balance + 50 WHERE id = 2;
+ COMMIT;`,
      why: 'COMMIT se pehle kuch bhi pakka save nahi hota. Crash hua to Postgres pehla UPDATE bhi wapas le leta hai.',
      ask: 'Laravel mein ye kaise likhte hain?',
      answer: 'DB::transaction(function () { ... }); Andar exception aaye to Laravel khud rollback karta hai.',
    },
  ],
};
