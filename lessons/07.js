export default {
  title: 'Queue',
  parts: [
    {
      title: 'User ko wait mat karao',
      problem: 'Signup ke baad welcome email jaata hai. Email mein 800 ms lagte hain.',
      runs: [
        { id: 'direct', label: 'Email turant bhejo', tone: 'bad' },
        { id: 'queued', label: 'Queue mein daalo', tone: 'good' },
      ],
      diff: `
- await sendEmail(user);
+ await redis.lPush('jobs', { to: user }); // bas parchi daal di

+ // worker.js, alag program:
+ while (job = await redis.rPop('jobs')) await sendEmail(job);`,
      why: 'Restaurant jaisa: waiter order ki parchi kitchen mein dekar agle customer ke paas jata hai, khana banne tak khada nahi rehta.',
      ask: 'Worker beech mein mar jaye to?',
      answer: 'Is chhote code mein woh job kho jayegi. Asli queue (Laravel queue, SQS) job ko tab tak rakhti hai jab tak worker "ho gaya" na bole. Isi wajah se job kabhi 2 baar bhi aa sakti hai, neeche dekho.',
    },
    {
      title: 'Job 2 baar aa jaye to',
      problem: 'Queue ne payment wali job galti se 2 baar de di.',
      runs: [
        { id: 'twice', label: 'Bina key', tone: 'bad' },
        { id: 'once', label: 'Unique key ke saath', tone: 'good' },
      ],
      diff: `
- INSERT INTO charges VALUES ('order-812', 80);
+ -- order_key par UNIQUE lagao
+ INSERT INTO charges VALUES ('order-812', 80)
+ ON CONFLICT (order_key) DO NOTHING;`,
      why: 'Ise idempotent kehte hain: kaam 1 baar karo ya 5 baar, nateeja ek hi rahe.',
      ask: 'Email mein bhi ye zaroori hai?',
      answer: 'Email 2 baar jana chalta hai, bas thoda ajeeb lagega. Paise aur stock mein ye hamesha zaroori hai.',
    },
  ],
};
