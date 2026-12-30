export default {
  title: 'When something goes down',
  parts: [
    {
      title: 'Spare rakhna',
      problem: 'Har server 99.9% time chalta hai. Do server hon to? (Ye hisaab hai, asli test nahi.)',
      runs: [
        { id: 'bothNeeded', label: 'Dono zaroori hain', tone: 'bad' },
        { id: 'eitherWorks', label: 'Koi ek kaafi hai', tone: 'good' },
      ],
      diff: `
- const up = 0.999 * 0.999;             // dono chalne chahiye
+ const up = 1 - (0.001 * 0.001);       // dono ek saath girein tabhi band`,
      why: 'App ke liye 5 cheezein zaroori hain to har ek naya khatra hai. Spare hai to khatra bahut kam.',
      ask: 'Dono server ek hi building mein hon to?',
      answer: 'Bijli gayi to dono saath girenge, aur ye hisaab galat ho jayega. Spare tabhi kaam ka hai jab woh usi wajah se na gire. Isliye alag zone mein rakhte hain.',
    },
    {
      title: 'Ek slow service poora page na roke',
      problem: 'Suggestions wali service atak gayi hai. Product page ka kya hoga?',
      runs: [
        { id: 'noTimeout', label: 'Bina timeout', tone: 'bad' },
        { id: 'timeout', label: 'Timeout + backup', tone: 'good' },
      ],
      diff: `
- const items = await getSuggestions();
+ const items = await withTimeout(getSuggestions(), 200)
+   .catch(() => popularItems); // backup list`,
      why: '200 ms mein jawab nahi aaya to aage badho. Page ka zaroori hissa dikhna chahiye, baaki sada chalega.',
      ask: 'Payment par bhi backup dikha sakte hain?',
      answer: 'Nahi. Payment mein "pata nahi" ka matlab fail nahi hota, paise kat bhi sakte hain. Page 17 mein isi ka hal hai.',
    },
  ],
};
