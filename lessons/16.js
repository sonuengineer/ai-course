export default {
  title: 'Waiting room',
  parts: [
    {
      title: 'Sale khulte hi bheed',
      problem: '300 log ek saath aaye. Server ek waqt par 10 ko sambhal sakta hai. 500 ms mein jawab na mile to timeout.',
      runs: [
        { id: 'rush', label: 'Sab ek saath andar', tone: 'bad' },
        { id: 'room', label: 'Waiting room', tone: 'good' },
      ],
      diff: `
- for (const user of everyone) enter(user);
+ while (line.length) {
+   line.splice(0, 10).forEach(enter); // agle 10
+   await wait(60);                    // server ko saans lene do
+ }`,
      why: 'Total time ghata nahi. Farq ye hai ki log bahar aaram se number dekhte hain, aur andar aane par app tez chalti hai.',
      ask: 'Waiting room usi server par chala sakte hain?',
      answer: 'Nahi. Bheed waiting room par hi toot padegi aur app ko bhi saath le jayegi. Ise alag rakho, jaise CDN ya Cloudflare par.',
    },
  ],
};
