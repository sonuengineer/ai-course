export default {
  title: 'Growing the app',
  parts: [
    {
      title: 'Booking hui, ticket nahi gaya',
      problem: 'Seat book ho gayi. Ticket bhejne ki job banane se pehle server crash ho gaya.',
      runs: [
        { id: 'separate', label: 'Alag-alag save', tone: 'bad' },
        { id: 'together', label: 'Ek transaction mein', tone: 'good' },
      ],
      diff: `
+ BEGIN;
  INSERT INTO bookings (seat) VALUES ('14C');
- redis.lPush('jobs', 'send_ticket'); -- crash hua to ye kabhi nahi chala
+ INSERT INTO jobs (kind, booking_id) VALUES ('send_ticket', 1);
+ COMMIT;`,
      why: 'Ise outbox pattern kehte hain. Job bhi usi database mein likho, to booking aur job ya dono save honge ya koi nahi.',
      ask: 'Laravel mein?',
      answer: 'QUEUE_CONNECTION=database ho to jobs table usi database mein hai. DB::transaction ke andar dispatch karo, dono saath save honge.',
    },
    {
      title: 'Do worker, ek hi job',
      problem: '10 tickets bhejne hain. Do worker ek saath kaam kar rahe hain.',
      runs: [
        { id: 'noLock', label: 'Bina lock', tone: 'bad' },
        { id: 'skipLocked', label: 'SKIP LOCKED', tone: 'good' },
      ],
      diff: `
  SELECT id FROM jobs WHERE NOT done
  ORDER BY id LIMIT 1
+ FOR UPDATE SKIP LOCKED;`,
      why: 'Jo job ek worker ne utha li, doosra use chhod kar agli leta hai. Dono bina takraye kaam karte hain.',
      ask: 'Kab kya jodein?',
      answer: 'Pehle naapo. Page slow: cache. Email ka wait: queue. Database par reads zyada: replica. Server bhar gaya: aur server. Jis box ki problem nahi bata sakte, use mat jodo.',
    },
  ],
};
