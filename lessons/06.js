export default {
  title: 'Cache',
  parts: [
    {
      title: 'Ek hi sawaal baar-baar',
      problem: '20 log ek hi slow report dekh rahe hain.',
      runs: [
        { id: 'noCache', label: 'Bina cache', tone: 'bad' },
        { id: 'cache', label: 'Cache ke saath', tone: 'good' },
      ],
      diff: `
+ const saved = await redis.get('sales');
+ if (saved !== null) return saved;

  const total = await db.query('SELECT sum(amount) ...');

+ await redis.set('sales', total, { EX: 60 }); // 60 second yaad rakho
  return total;`,
      why: 'Pehli request database se laati hai, baaki 19 Redis ki memory se. Jawab taiyaar pada hai to dobara mehnat kyun.',
      ask: 'Laravel mein?',
      answer: "Cache::remember('sales', 60, fn () => Order::today()->sum('amount'));",
    },
    {
      title: 'Cache purana ho sakta hai',
      problem: 'Daam 500 se 400 kar diya. Customer ko kya dikhega?',
      runs: [
        { id: 'stale', label: 'Sirf database badla', tone: 'bad' },
        { id: 'fresh', label: 'Cache bhi hataya', tone: 'good' },
      ],
      diff: `
  await db.query('UPDATE products SET price = 400 WHERE id = 1');
+ await redis.del('price:1');`,
      why: 'Cache sach ki doosri copy hai. Asli data badle to copy hatao, warna customer purana daam dekhega.',
      ask: 'Hatana bhool gaye to kya hamesha purana rahega?',
      answer: 'Nahi, isiliye EX (expiry) lagate hain. 60 second baad apne aap hat jayega. Expiry suraksha ka doosra jaal hai.',
    },
    {
      title: 'Cache khatam hote hi bheed',
      problem: 'Cache expire hua aur usi pal 50 log aa gaye.',
      runs: [
        { id: 'rush', label: 'Sab database par', tone: 'bad' },
        { id: 'lock', label: 'Ek jaye, baaki rukein', tone: 'good' },
      ],
      diff: `
+ if (await redis.set('lock', '1', { NX: true, EX: 5 })) {
    const total = await slowQuery();
    await redis.set('sales', total, { EX: 60 });
+ } else {
+   await wait(20); // koi aur bhar raha hai, phir cache dekho
+ }`,
      why: 'NX ka matlab: tabhi likho jab pehle se na ho. To lock sirf ek ko milta hai, wahi database jata hai.',
      ask: 'Lock mein EX: 5 kyun?',
      answer: 'Lock lene wala crash ho gaya to lock hamesha ke liye atak jata. 5 second baad khud khul jayega.',
    },
  ],
};
