export default {
  title: 'Measuring: average vs p99',
  parts: [
    {
      title: 'Average dhokha deta hai',
      problem: '100 requests aayi. 98 ko 50 ms lage, 2 ko 3 second.',
      runs: [
        { id: 'average', label: 'Average dekho', tone: 'bad' },
        { id: 'p99', label: 'p99 dekho', tone: 'good' },
      ],
      diff: `
- const average = sum(times) / times.length;
+ times.sort((a, b) => a - b);
+ const p99 = times[98]; // 100 mein se 99va`,
      why: 'p99 ka matlab: 100 mein se 99 requests isse tez thi. Average mein slow users chhup jaate hain.',
      ask: 'p50, p95 aur p99 mein kya farq hai?',
      answer: 'p50 = beech wala user. p95 = 100 mein 5 isse bhi slow. p99 = 100 mein 1 isse bhi slow. Jitna bada number, utne bure experience ko dikhata hai.',
    },
    {
      title: 'Chhoti slowness judkar badi banti hai',
      problem: 'Har API sirf 1% baar slow hai. Par ek page kitni API bulata hai?',
      runs: [
        { id: 'tenCalls', label: 'Page 10 API bulaye', tone: 'bad' },
        { id: 'oneCall', label: 'Page 1 API bulaye', tone: 'good' },
      ],
      diff: `
- await Promise.all([getUser(), getCart(), getOffers(), /* 7 aur */]);
+ await getHomePage(); // server ek hi jawab mein sab de`,
      why: '10 API mein se koi ek bhi slow hui to poora page slow. 1% ka 1% nahi rehta, lagbhag 10% ho jata hai.',
      ask: 'To kya hamesha ek hi API banayein?',
      answer: 'Nahi. Ek API ke andar bhi 10 slow kaam hon to wahi problem hai. Asli hal: kam calls, aur jo zaroori nahi use baad mein load karo.',
    },
  ],
};
