export default {
  title: 'Adding servers',
  parts: [
    {
      title: '1 server ya 3',
      problem: '60 requests ek saath. Har server ek waqt par ek hi request karta hai (20 ms).',
      runs: [
        { id: 'one', label: '1 server', tone: 'bad' },
        { id: 'three', label: '3 server', tone: 'good' },
      ],
      diff: `
- fetch(server1);
+ fetch(servers[i % 3]); // baari-baari: 1, 2, 3, 1, 2, 3...`,
      why: 'Ye baantne wala hissa load balancer kehlata hai. Asli duniya mein ye kaam Nginx ya cloud ka load balancer karta hai.',
      ask: '3 server se hamesha 3 guna speed milegi?',
      answer: 'Nahi. Sab server ek hi database use karte hain. Database hi slow ho to server badhane se kuch nahi hoga.',
    },
    {
      title: 'Ek server mar gaya',
      problem: '3 mein se server 2 band ho gaya. 60 users aaye.',
      runs: [
        { id: 'noHealth', label: 'Bina health check', tone: 'bad' },
        { id: 'health', label: 'Health check ke saath', tone: 'good' },
      ],
      diff: `
+ const alive = servers.filter((s) => s.isHealthy);
- fetch(servers[i % servers.length]);
+ fetch(alive[i % alive.length]);`,
      why: 'Load balancer har server se poochta rehta hai "zinda ho?". Jo jawab na de, use traffic nahi bhejta.',
      ask: 'Health check mein kya check karein?',
      answer: 'Ek chhota /health URL jo 200 de. Usme bhaari kaam mat rakho, warna check khud load ban jata hai.',
    },
    {
      title: 'Login server ki yaad mein mat rakho',
      problem: 'Asha ne server 1 par login kiya. Agli request server 2 par gayi.',
      runs: [
        { id: 'memoryLogin', label: 'Login server ki memory mein', tone: 'bad' },
        { id: 'redisLogin', label: 'Login Redis mein', tone: 'good' },
      ],
      diff: `
- memory.add('asha');              // sirf is server ko pata
+ redis.set('session:asha', '1');  // sab servers ko pata`,
      why: 'Ise stateless server kehte hain: server kuch yaad nahi rakhta, to koi bhi server kisi bhi user ko sambhal sakta hai.',
      ask: 'Laravel mein ye kaise hota hai?',
      answer: '.env mein SESSION_DRIVER=redis (ya database). file driver sirf ek server par theek hai. Upload ki files ke saath bhi yahi baat hai: S3 jaisi common jagah chahiye.',
    },
  ],
};
