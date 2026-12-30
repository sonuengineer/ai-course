export default {
  title: 'Rate limit',
  parts: [
    {
      title: 'Ek user bahut zyada requests bheje',
      problem: 'Ek user ne 100 requests ek saath bhej di. Limit: 1 minute mein 20.',
      runs: [
        { id: 'noLimit', label: 'Bina limit', tone: 'bad' },
        { id: 'limit', label: 'Limit 20', tone: 'good' },
      ],
      diff: `
+ const count = await redis.incr('rate:user5');
+ if (count === 1) await redis.expire('rate:user5', 60);
+ if (count > 20) return res.status(429).send('Thoda ruko');`,
      why: 'Har request par ginti badhao. 60 second baad ginti apne aap zero. 429 ka matlab: bahut zyada requests.',
      ask: 'Laravel mein?',
      answer: "Route par middleware('throttle:20,1') lagao: 1 minute mein 20.",
    },
    {
      title: 'Sab ko andar lena galat hai',
      problem: 'Server ek waqt par 10 kaam kar sakta hai. 100 log ek saath aa gaye.',
      runs: [
        { id: 'takeAll', label: 'Sab ko andar lo', tone: 'bad' },
        { id: 'shed', label: 'Zyada ho to mana karo', tone: 'good' },
      ],
      diff: `
+ if (inside >= 20) return res.status(503).send('Baad mein aao');
+ inside++;
  await doWork();
+ inside--;`,
      why: 'Ise load shedding kehte hain. Kuch logon ko turant mana karna, sabko lamba wait karane se behtar hai.',
      ask: 'Mana hue user ko kya karna chahiye?',
      answer: 'Thoda random time ruk kar dobara try kare. Sab ek hi waqt par retry karenge to bheed dobara ban jayegi.',
    },
  ],
};
