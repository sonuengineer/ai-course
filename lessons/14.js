export default {
  title: 'One seat, 100 buyers',
  parts: [
    {
      title: 'Race condition',
      problem: '100 log ek hi second mein seat 14C kharidna chahte hain. Har dot ek buyer hai.',
      runs: [
        { id: 'race', label: 'Pehle check, phir write', tone: 'bad' },
        { id: 'fixed', label: 'Ek hi query mein dono', tone: 'good' },
      ],
      diff: `
- SELECT booked FROM seats WHERE seat = '14C';
- -- app: khaali hai? to book karo
- UPDATE seats SET booked = true WHERE seat = '14C';

+ UPDATE seats
+ SET held_by = :me, held_until = now() + interval '5 minutes'
+ WHERE seat = '14C' AND NOT booked
+   AND (held_until IS NULL OR held_until < now());
+ -- 1 row badli = seat mili, 0 row = kisi aur ne le li`,
      why: 'Check aur write ke beech ke gap mein sab ne "khaali hai" dekh liya. Ek query mein Postgres row ko lock karta hai, to buyers line mein lagte hain.',
      ask: 'App ke 10 server hon to bhi ye chalega?',
      answer: 'Haan. Faisla database leta hai, app nahi. Isliye app ke kitne bhi server hon, winner ek hi hoga.',
    },
    {
      title: 'Hold khatam ho gaya, phir payment aaya',
      problem: 'Buyer 1 ne seat roki par payment mein der ki. Tab tak Buyer 2 ne rok li. (Yahan hold 1 second ka hai.)',
      runs: [
        { id: 'noOwnerCheck', label: 'Hold kiska hai, check nahi', tone: 'bad' },
        { id: 'ownerCheck', label: 'Hold check karke', tone: 'good' },
      ],
      diff: `
  UPDATE seats SET booked = true
  WHERE seat = '14C' AND NOT booked
+   AND held_by = :me
+   AND held_until > now();`,
      why: 'Payment ke baad dobara dekho ki hold abhi bhi isi buyer ka hai. Nahi hai to seat mat do, paise wapas karo.',
      ask: 'Yahi tarika aur kahan kaam aata hai?',
      answer: 'Stock ka aakhri item, ek baar chalne wala coupon, wallet balance.',
    },
  ],
};
