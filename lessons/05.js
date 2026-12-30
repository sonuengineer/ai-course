export default {
  title: 'Data copies (replica)',
  parts: [
    {
      title: 'Copy thodi purani hoti hai',
      problem: 'Asha ne naam badal kar save kiya. Page turant khula. Kaunsa naam dikhega? (Yahan replica jaan-boojh kar 1 second peeche hai.)',
      runs: [
        { id: 'fromReplica', label: 'Replica se padho', tone: 'bad' },
        { id: 'fromPrimary', label: 'Apna data primary se', tone: 'good' },
      ],
      diff: `
  await primary.query("UPDATE users SET name = 'Asha Sharma' ...");
- const user = await replica.query('SELECT name ...');
+ const user = await primary.query('SELECT name ...');`,
      why: 'Write primary par hota hai, phir copy replica tak pahunchti hai. Jisne abhi badla hai, use primary se dikhao. Baaki logon ko replica se dikhana theek hai.',
      ask: 'Laravel mein?',
      answer: "config/database.php mein read, write aur 'sticky' => true. Sticky usi request mein write ke baad primary se padhta hai. Agli request ke liye aapko khud sochna padega.",
    },
  ],
};
