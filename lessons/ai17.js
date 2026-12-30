const js = {
  name: 'JavaScript',
  starter: `// job   = { status: 'queued', attempts: 0, done: {} }   done mein { stepKaNaam: nateeja }
// steps = [{ name: 'padho', run: (done) => 'nateeja' }, ...]
// save(job) database mein likhta hai. Ek baar bulana = ek koshish.
function runJob(job, steps, save) {
  for (const step of steps) {
    job.done[step.name] = step.run(job.done);
  }
  job.status = 'done';
  return job;
}
`,
  solution: `function runJob(job, steps, save) {
  if (job.status === 'done' || job.status === 'failed') return job;

  job.attempts += 1;
  job.status = 'running';
  save(job);

  for (const step of steps) {
    if (step.name in job.done) continue; // pichhli koshish mein ho chuka

    try {
      job.done[step.name] = step.run(job.done);
    } catch (error) {
      job.error = error.message;
      job.status = job.attempts >= 3 ? 'failed' : 'queued';
      save(job);
      return job;
    }
    save(job);
  }

  job.status = 'done';
  save(job);
  return job;
}
`,
  tests: `
const copy = (x) => JSON.parse(JSON.stringify(x));
const newJob = (extra = {}) => ({ status: 'queued', attempts: 0, done: {}, ...extra });
const store = () => { const saved = []; return { saved, save: (job) => { saved.push(copy(job)); } }; };

check('Step kram se chalein, pichhla nateeja agle ko mile', 'step.run(job.done) do. Ant mein status done.', () => {
  const job = runJob(newJob(), [{ name: 'price', run: () => 280 }, { name: 'total', run: (done) => done.price * 200 }], () => {});
  return job.done.total === 56000 && job.status === 'done';
});
check('Har step ke turant baad save', 'Step ke theek baad save(job). Agla step chalne se pehle pichhla database mein hona chahiye.', () => {
  const db = store();
  let before;
  runJob(newJob(), [{ name: 'a', run: () => 1 }, { name: 'b', run: () => { before = db.saved.at(-1); return 2; } }], db.save);
  return before?.done.a === 1 && db.saved.at(-1).status === 'done' && db.saved.at(-1).done.b === 2;
});
check('Jo ho chuka use dobara mat chalao', 'step.name in job.done ho to continue. Nateeja khaali ("" ya null) ho tab bhi step ho chuka hai.', () => {
  const ran = [];
  const job = newJob({ attempts: 1, done: { padho: '40 item', note: null } });
  runJob(job, ['padho', 'note', 'likho'].map((name) => ({ name, run: () => { ran.push(name); return 'naya'; } })), () => {});
  return ran.join() === 'likho' && job.done.padho === '40 item';
});
check('Step fail ho: crash nahi, wapas line mein', "try/catch. attempts 1 badhao, error mein message, status 'queued', save, return. Purane nateeje bachein.", () => {
  const db = store();
  const job = runJob(newJob(), [{ name: 'likho', run: () => 'quote' }, { name: 'pdf', run: () => { throw new Error('PDF band hai'); } }], db.save);
  return job.status === 'queued' && job.attempts === 1 && job.error === 'PDF band hai' && db.saved.at(-1).status === 'queued' && db.saved.at(-1).done.likho === 'quote';
});
check('Teesri koshish ke baad failed, aur phir kabhi nahi', "attempts 3 par status 'failed'. Status done ya failed ho to runJob kuch chalaye bina job lautaye.", () => {
  let calls = 0;
  const job = newJob();
  const steps = [{ name: 'pdf', run: () => { calls++; throw new Error('x'); } }];
  const seen = [1, 2, 3, 4].map(() => runJob(job, steps, () => {}).status);
  let again = 0;
  runJob(newJob({ status: 'done', attempts: 1 }), [{ name: 'email', run: () => { again++; } }], () => {});
  return seen.join() === 'queued,queued,failed,failed' && calls === 3 && again === 0;
});
`,
};

const py = {
  name: 'Python',
  starter: `# job   = {"status": "queued", "attempts": 0, "done": {}}   done mein {step_ka_naam: nateeja}
# steps = [{"name": "padho", "run": lambda done: "nateeja"}, ...]
# save(job) database mein likhta hai. Ek baar bulana = ek koshish.
def run_job(job, steps, save):
    for step in steps:
        job["done"][step["name"]] = step["run"](job["done"])
    job["status"] = "done"
    return job
`,
  solution: `def run_job(job, steps, save):
    if job["status"] in ("done", "failed"):
        return job

    job["attempts"] += 1
    job["status"] = "running"
    save(job)

    for step in steps:
        if step["name"] in job["done"]:
            continue  # pichhli koshish mein ho chuka

        try:
            job["done"][step["name"]] = step["run"](job["done"])
        except Exception as error:
            job["error"] = str(error)
            job["status"] = "failed" if job["attempts"] >= 3 else "queued"
            save(job)
            return job
        save(job)

    job["status"] = "done"
    save(job)
    return job
`,
  tests: `
import copy as _copy

def _job(**extra):
    return {"status": "queued", "attempts": 0, "done": {}, **extra}

def _store():
    saved = []
    return saved, lambda job: saved.append(_copy.deepcopy(job))

def _boom(message):
    def run(done):
        raise RuntimeError(message)
    return run

def _t1():
    steps = [{"name": "price", "run": lambda d: 280}, {"name": "total", "run": lambda d: d["price"] * 200}]
    job = run_job(_job(), steps, lambda j: None)
    return job["done"]["total"] == 56000 and job["status"] == "done"
check("Step kram se chalein, pichhla nateeja agle ko mile", 'step["run"](job["done"]) do. Ant mein status done.', _t1)

def _t2():
    saved, save = _store()
    before = []
    def b(done):
        before.append(saved[-1] if saved else None)
        return 2
    run_job(_job(), [{"name": "a", "run": lambda d: 1}, {"name": "b", "run": b}], save)
    return bool(before[0]) and before[0]["done"].get("a") == 1 and saved[-1]["status"] == "done" and saved[-1]["done"].get("b") == 2
check("Har step ke turant baad save", "Step ke theek baad save(job). Agla step chalne se pehle pichhla database mein hona chahiye.", _t2)

def _t3():
    ran = []
    def make(name):
        def run(done):
            ran.append(name)
            return "naya"
        return {"name": name, "run": run}
    job = _job(attempts=1, done={"padho": "40 item", "note": None})
    run_job(job, [make(n) for n in ("padho", "note", "likho")], lambda j: None)
    return ran == ["likho"] and job["done"]["padho"] == "40 item"
check("Jo ho chuka use dobara mat chalao", 'step["name"] in job["done"] ho to continue. Nateeja khaali ("" ya None) ho tab bhi step ho chuka hai.', _t3)

def _t4():
    saved, save = _store()
    job = run_job(_job(), [{"name": "likho", "run": lambda d: "quote"}, {"name": "pdf", "run": _boom("PDF band hai")}], save)
    return job["status"] == "queued" and job["attempts"] == 1 and job.get("error") == "PDF band hai" and saved[-1]["status"] == "queued" and saved[-1]["done"].get("likho") == "quote"
check("Step fail ho: crash nahi, wapas line mein", 'try/except. attempts 1 badhao, error mein message, status "queued", save, return. Purane nateeje bachein.', _t4)

def _t5():
    calls = []
    def pdf(done):
        calls.append(1)
        raise RuntimeError("x")
    job = _job()
    seen = [run_job(job, [{"name": "pdf", "run": pdf}], lambda j: None)["status"] for _ in range(4)]
    again = []
    run_job(_job(status="done", attempts=1), [{"name": "email", "run": lambda d: again.append(1)}], lambda j: None)
    return seen == ["queued", "queued", "failed", "failed"] and len(calls) == 3 and again == []
check("Teesri koshish ke baad failed, aur phir kabhi nahi", 'attempts 3 par status "failed". Status done ya failed ho to run_job kuch chalaye bina job lautaye.', _t5)
`,
};

export default {
  title: 'AI work in a queue',
  book: true, // theory: books/ai17.js
  guess: {
    question: 'Server par 2 process hain, CPU khaali hai. 4 log 60 second wala AI quote maangte hain. 1 second baad koi homepage kholta hai. Use kitna rukna padega?',
    options: ['Bilkul nahi, CPU to khaali hai', 'Lagbhag 1 minute', 'Lagbhag 2 minute'],
    right: 2,
    why: '2 process pehle 2 quote mein 60 second, phir agle 2 mein 60 second phase hain. Homepage sabse peeche hai. Neeche chala kar dekho.',
  },
  parts: [
    {
      title: 'Homepage kyun ruka',
      problem: '2 web process, 4 quote (60 second har ek), phir ek homepage. (Ghadi yahan nakli hai taaki 2 minute rukna na pade. Line lagne ka hisaab sach mein chalta hai: jo process pehle khaali, woh agli request le.)',
      runs: [
        { id: 'inRequest', label: 'AI kaam request ke andar', tone: 'bad' },
        { id: 'inQueue', label: 'Request sirf job banaye', tone: 'good' },
      ],
      diff: `
- const quote = await makeQuote(pdf);   // 60 second
- return res.json(quote);
+ const id = await jobs.create({ pdf, status: 'queued' });
+ return res.status(202).json({ id });  // turant`,
      why: 'Quote ab bhi 60 second mein banta hai, worker ke paas. Bas web ke process azaad hain. Queue speed nahi deti, jagah khaali karti hai.',
    },
    {
      title: 'Crash ke baad kahan se',
      problem: 'Quote ke 5 step. Pehli koshish mein PDF wala step gir gaya, doosri mein theek chala. (Step nakli hain aur unka daam maana hua hai, par crash aur retry sach mein chalte hain.)',
      runs: [
        { id: 'restart', label: 'Shuru se dobara', tone: 'bad' },
        { id: 'resume', label: 'Save kiye step chhodo', tone: 'good' },
      ],
      diff: `
  for (const step of steps) {
+   if (step.name in job.done) continue;
    job.done[step.name] = await step.run(job.done);
+   await save(job);
  }`,
      why: 'Paisa to bacha hi, ek aur baat: AI doosri baar alag quote likh sakta tha. Save karne se customer ne jo dekha wahi PDF mein jata hai.',
    },
    {
      title: 'Ek job, do worker',
      problem: 'Job 120 second ki, par retry_after 90. Isliye doosre worker ko bhi wahi job mil gayi. Dono ek saath email bhejne pahunche. (Email nakli hai, dono worker sach mein saath chalte hain.)',
      runs: [
        { id: 'checkFirst', label: 'Dekho, bhejo, phir likho', tone: 'bad' },
        { id: 'claimFirst', label: 'Pehle claim karo', tone: 'good' },
      ],
      diff: `
- if (await db.alreadySent(jobId)) return;
- await sendEmail(quote);
- await db.markSent(jobId);
+ // sent_emails.job_id par UNIQUE hai: ek hi worker jeetega
+ const won = await db.insertIfNew('sent_emails', jobId);
+ if (!won) return;
+ await sendEmail(quote);`,
      why: 'Pehle wale code mein check to tha! Par dekhne aur likhne ke beech gap hai, dono worker usi gap mein ghus gaye. Claim ek hi kadam hai, uske beech koi nahi ghus sakta.',
    },
  ],
  practice: {
    task: 'runJob() poora karo: step chalaye, har step save kare, fail par wahin se dobara chale. Abhi ye sab kuch ek saans mein chalata hai. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'Browser ka chakka hamesha ghoomta raha, kyunki worker mar gaya aur status "running" hi raha. Heartbeat aur safaai wali job chahiye.',
    'Claim kiya, phir email bhejne se pehle crash. Ab email kabhi nahi jayega. Email ke liye safaai job se dobara bhejo, payment ke liye saamne wale ko idempotency key do.',
    'AI ke 60 second wale kaam aur "password reset" email ek hi queue mein. Chhota kaam bade ke peeche phas gaya.',
    'Worker 10 se 100 kiye. Speed nahi badhi, 429 badhe. Hadd AI company ki thi.',
    'Practice mein ek worker maana hai. Asli duniya mein runJob se pehle job ko claim karna padta hai, warna do worker wahi step saath chala denge.',
  ],
  interview: [
    ['60 second ka AI kaam hai. API kaise design karoge?', 'POST turant 202 aur job id de. Worker queue se uthakar kaam kare, har step ka status database mein likhe. Browser polling ya SSE se dekhe. Aur khatam hone par email, taaki tab band karna chale. Request mein karta to process phas jaate, aur Cloudflare 125 second par kaat deta.'],
    ['Same job do baar chal gayi. Kyun, aur kya karoge?', 'Queue aam taur par "kam se kam ek baar" deti hai. Laravel mein aksar wajah ye ki retry_after, job ke timeout se chhota tha. Number theek karunga, par bharosa us par nahi: claim ek hi atomic query mein, bahar ke asar par UNIQUE record, aur payment par idempotency key.'],
    ['5 step ka AI kaam 4 par fail hua. Retry kaise?', 'Har step ka nateeja save karta hun, to retry 4 se chalta hai. Do fayde: pehle 3 ka paisa dobara nahi, aur AI alag jawab nahi likhta. 3 koshish ke baad failed, aur insaan ko. Step bahut zyada hon ya din bhar ka intezaar ho to Temporal jaisa tool sochunga.'],
    ['Polling ya SSE?', 'Quote jaise kaam ke liye polling, har 2-3 second. Seedha hai aur kahin bhi chalta hai. Likhta hua text dikhana ho to SSE. Par PHP-FPM par SSE ek process pakad leta hai, isliye wahan alag server chahiye. Dono mein step dikhata hun, sirf chakka nahi.'],
    ['Kitne worker chalaoge?', 'AI ki rate limit se ginta hun. 50 request har minute, ek call 20 second ki, to ek worker 3 call karta hai, yaani lagbhag 16. Thoda kam, 12 rakhunga. Token ki limit ka alag hisaab, jo kam number de woh. Phir 429 aur sabse purani job ki umar dekh kar badlunga.'],
    ['Follow-up: ek customer ne 500 quote ek saath daal diye. Baaki sab ruk gaye?', 'Har tenant par ek saath 3-4 job ki hadd, baaki uski apni line mein. Interactive aur bulk ki alag queue. 500 jaise bulk ko batch API par bhej sakte hain, aadha daam, par jawab der se. Aur use screen par saaf dikhaunga: 120 / 500 ho gaye.'],
  ],
  sources: [
    ['Laravel: Queues (retry_after, timeout, RateLimited)', 'https://laravel.com/docs/12.x/queues'],
    ['Cloudflare: error 524 aur 125 second', 'https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/'],
    ['OpenAI: Background mode', 'https://developers.openai.com/api/docs/guides/background'],
    ['Claude: rate limits aur retry-after', 'https://platform.claude.com/docs/en/api/rate-limits'],
    ['Claude: batch processing', 'https://platform.claude.com/docs/en/build-with-claude/batch-processing'],
    ['Stripe: idempotent requests', 'https://docs.stripe.com/api/idempotent_requests'],
    ['Anthropic: multi-agent research, wahin se uthna (June 2025)', 'https://www.anthropic.com/engineering/multi-agent-research-system'],
    ['Temporal + OpenAI Agents SDK (vendor ka blog)', 'https://temporal.io/blog/announcing-openai-agents-sdk-integration'],
    ['GitHub Copilot coding agent', 'https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent'],
  ],
};
