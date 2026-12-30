const js = {
  name: 'JavaScript',
  starter: `// call()        AI ko bulata hai: jawab deta hai ya error throw karta hai
// error.status      429, 529, 400...  (timeout par null)
// error.retryAfter  second mein, ya null
// sleep(ms)     rukta hai (test mein nakli, sach mein nahi rukta)
// backup()      doosra model, ya null
function callWithRetry(call, { sleep, maxTries = 3, backup = null }) {
  try {
    return call();
  } catch (error) {
    sleep(1000);
    return call();
  }
}
`,
  solution: `function canRetry(error) {
  return error.status === null || error.status === 429 || error.status >= 500;
}

function waitTime(error, attempt) {
  if (error.retryAfter !== null) return error.retryAfter * 1000;
  const full = 1000 * 2 ** attempt;
  return full / 2 + (Math.random() * full) / 2;
}

function callWithRetry(call, { sleep, maxTries = 3, backup = null }) {
  let lastError;

  for (let attempt = 0; attempt < maxTries; attempt++) {
    try {
      return call();
    } catch (error) {
      if (!canRetry(error)) throw error;
      lastError = error;
      if (attempt < maxTries - 1) sleep(waitTime(error, attempt));
    }
  }

  if (backup) return backup();
  throw lastError;
}
`,
  tests: `
const fail = (status, retryAfter = null) => Object.assign(new Error('HTTP ' + status), { status, retryAfter });
const setup = (...steps) => {
  const log = { calls: 0, waits: [] };
  const call = () => { const step = steps[Math.min(log.calls, steps.length - 1)]; log.calls += 1; if (step instanceof Error) throw step; return step; };
  return { log, call, sleep: (ms) => { log.waits.push(ms); } };
};
const caught = (work) => { try { work(); return null; } catch (error) { return error; } };

check('Pehli baar mein chal jaye', 'call() ka jawab lautao, bina ruke.', () => { const s = setup('Rs 56,000'); return callWithRetry(s.call, s) === 'Rs 56,000' && s.log.calls === 1 && s.log.waits.length === 0; });
check('529 aur timeout par dobara koshish', 'for loop mein maxTries baar call() karo. status null (timeout), 429 aur 500 se upar par dobara.', () => { const s = setup(fail(529), fail(null), 'Rs 56,000'); return callWithRetry(s.call, s) === 'Rs 56,000' && s.log.calls === 3; });
check('400 aur 401 par turant ruk jao', 'Aise error ko usi waqt throw karo. sleep, dobara call ya backup kuch nahi.', () => [400, 401].every((status) => {
  const s = setup(fail(status)); let usedBackup = false;
  const error = caught(() => callWithRetry(s.call, { ...s, backup: () => { usedBackup = true; } }));
  return error?.status === status && s.log.calls === 1 && s.log.waits.length === 0 && !usedBackup;
}));
check('Sahi der ruko', 'retryAfter mile to theek utne second (x 1000 ms). Warna pehli baar 500-1000 ms, doosri baar 1000-2000 ms, thoda random jod kar.', () => {
  const s = setup(fail(429, 7), 'ok'); callWithRetry(s.call, s);
  const runs = Array.from({ length: 8 }, () => { const x = setup(fail(529), fail(529), 'ok'); callWithRetry(x.call, x); return x.log.waits; });
  return s.log.waits[0] === 7000 && runs.every(([a, b]) => a >= 500 && a <= 1000 && b >= 1000 && b <= 2000) && new Set(runs.map(([a]) => a)).size > 1;
});
check('Sab koshish fail: backup, warna error', 'maxTries ke baad backup() lautao. backup na ho to aakhri error throw karo. Aakhri koshish ke baad sleep mat karo.', () => {
  const a = setup(fail(529)), b = setup(fail(529));
  const answer = callWithRetry(a.call, { ...a, backup: () => 'backup ka jawab' });
  const error = caught(() => callWithRetry(b.call, { ...b, maxTries: 2 }));
  return answer === 'backup ka jawab' && a.log.calls === 3 && a.log.waits.length === 2 && error?.status === 529 && b.log.calls === 2;
});
`,
};

const py = {
  name: 'Python',
  starter: `# call()        AI ko bulata hai: jawab deta hai ya error raise karta hai
# error.status       429, 529, 400...  (timeout par None)
# error.retry_after  second mein, ya None
# sleep(seconds)     rukta hai (test mein nakli, sach mein nahi rukta)
# backup()      doosra model, ya None
def call_with_retry(call, sleep, max_tries=3, backup=None):
    try:
        return call()
    except Exception as error:
        sleep(1)
        return call()
`,
  solution: `import random

def can_retry(error):
    return error.status is None or error.status == 429 or error.status >= 500

def wait_time(error, attempt):
    if error.retry_after is not None:
        return error.retry_after
    full = 2 ** attempt
    return full / 2 + random.random() * full / 2

def call_with_retry(call, sleep, max_tries=3, backup=None):
    last_error = None

    for attempt in range(max_tries):
        try:
            return call()
        except Exception as error:
            if not can_retry(error):
                raise
            last_error = error
            if attempt < max_tries - 1:
                sleep(wait_time(error, attempt))

    if backup:
        return backup()
    raise last_error
`,
  tests: `
class _ApiError(Exception):
    def __init__(self, status, retry_after=None):
        super().__init__(f"HTTP {status}")
        self.status = status
        self.retry_after = retry_after

class _Setup:
    def __init__(self, *steps):
        self.steps, self.calls, self.waits = steps, 0, []
    def call(self):
        step = self.steps[min(self.calls, len(self.steps) - 1)]
        self.calls += 1
        if isinstance(step, Exception):
            raise step
        return step
    def sleep(self, seconds):
        self.waits.append(seconds)

def _caught(work):
    try:
        work()
    except _ApiError as error:
        return error.status
    return "koi error nahi"

def _t1():
    s = _Setup("Rs 56,000")
    return call_with_retry(s.call, s.sleep) == "Rs 56,000" and s.calls == 1 and s.waits == []
check("Pehli baar mein chal jaye", "call() ka jawab lautao, bina ruke.", _t1)

def _t2():
    s = _Setup(_ApiError(529), _ApiError(None), "Rs 56,000")
    return call_with_retry(s.call, s.sleep) == "Rs 56,000" and s.calls == 3
check("529 aur timeout par dobara koshish", "for loop mein max_tries baar call() karo. status None (timeout), 429 aur 500 se upar par dobara.", _t2)

def _t3():
    for status in (400, 401):
        s, used = _Setup(_ApiError(status)), []
        got = _caught(lambda: call_with_retry(s.call, s.sleep, backup=lambda: used.append(1)))
        if got != status or s.calls != 1 or s.waits or used:
            return False
    return True
check("400 aur 401 par turant ruk jao", "Aise error ko usi waqt raise karo. sleep, dobara call ya backup kuch nahi.", _t3)

def _t4():
    s = _Setup(_ApiError(429, 7), "ok")
    call_with_retry(s.call, s.sleep)
    runs = []
    for _ in range(8):
        x = _Setup(_ApiError(529), _ApiError(529), "ok")
        call_with_retry(x.call, x.sleep)
        runs.append(x.waits)
    return s.waits == [7] and all(0.5 <= a <= 1 and 1 <= b <= 2 for a, b in runs) and len({a for a, b in runs}) > 1
check("Sahi der ruko", "retry_after mile to theek utne second. Warna pehli baar 0.5-1 second, doosri baar 1-2 second, thoda random jod kar.", _t4)

def _t5():
    a, b = _Setup(_ApiError(529)), _Setup(_ApiError(529))
    answer = call_with_retry(a.call, a.sleep, backup=lambda: "backup ka jawab")
    got = _caught(lambda: call_with_retry(b.call, b.sleep, max_tries=2))
    return answer == "backup ka jawab" and a.calls == 3 and len(a.waits) == 2 and got == 529 and b.calls == 2
check("Sab koshish fail: backup, warna error", "max_tries ke baad backup() lautao. backup na ho to aakhri error raise karo. Aakhri koshish ke baad sleep mat karo.", _t5)
`,
};

export default {
  title: 'Timeout, retry, backup',
  book: true, // theory: books/ai04.js
  guess: {
    question: 'AI band hai. SDK 3 koshish karta hai, aapka loop 3, aur Laravel job bhi 3. Ek sawaal par AI ko kitni call jayegi?',
    options: ['3', '9', '27'],
    right: 2,
    why: 'Retry judti nahi, guna hoti hai: 3 x 3 x 3. Aur ye theek us waqt hota hai jab AI par pehle se bheed hai. Neeche chala kar dekho.',
  },
  parts: [
    {
      title: 'Kis error par dobara',
      problem: 'Chaar alag din, chaar alag error. (AI nakli hai aur ghadi bhi, taaki aapko rukna na pade. Retry ka code asli chalta hai.)',
      runs: [
        { id: 'retryAll', label: 'Har error par 5 koshish', tone: 'bad' },
        { id: 'retryRight', label: 'Error dekh kar', tone: 'good' },
      ],
      diff: `
  } catch (error) {
-   await sleep(1);
+   if (error.status !== 429 && error.status < 500) throw error;
+   await sleep(error.retryAfter ?? 2 ** attempt);
  }`,
      why: 'Galat key 5 baar bhejne se sahi nahi hoti. Aur 429 par server ne khud bataya tha 8 second, 1-1 second ki jaldi mein paanchon koshish barbaad hui. (Yahan jitter nahi hai, practice mein aap jodoge.)',
    },
    {
      title: 'Retry ke upar retry',
      problem: 'AI poori tarah band hai. Customer ka ek hi sawaal hai.',
      runs: [
        { id: 'threeLayers', label: 'Teeno parat retry karein', tone: 'bad' },
        { id: 'oneLayer', label: 'Ek parat, phir backup', tone: 'good' },
      ],
      diff: `
- // SDK 3 x mera loop 3 x job 3
- await retry(3, () => client.messages.create(params));
+ // sirf SDK retry karta hai (default: 2 retry)
+ try { return await client.messages.create(params); }
+ catch (error) { return await askBackupModel(params); }`,
      why: 'Job mein $tries = 1 rakho, ya job wali retry kai minute baad ho. Asli code mein catch ke andar pehle error dekho: 400 ko backup par bhejne se kuch nahi milega.',
    },
    {
      title: 'Timeout hua, par order ban chuka tha',
      problem: 'AI ne create_order tool maanga. Server ne order likh diya, par "ho gaya" wala jawab raaste mein kho gaya. Code ne dobara koshish ki.',
      runs: [
        { id: 'noKey', label: 'Seedha retry', tone: 'bad' },
        { id: 'withKey', label: 'Idempotency key ke saath', tone: 'good' },
      ],
      diff: `
+ const key = 'order-' + message.id;   // retry se PEHLE
  await retry(3, () => createOrder({
    qty: 200,
+   key,
  }));`,
      why: 'Timeout ka matlab "nahi hua" nahi, "pata nahi" hai. Key ek hi rahe to server doosri baar kaam nahi karta, purana jawab lauta deta hai.',
    },
  ],
  practice: {
    task: 'callWithRetry() poora karo: sahi error par retry, sahi der rukna, aur ant mein backup. sleep bahar se diya hai, taaki test turant chale. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'SDK ka default timeout 10 minute aur 3 koshish: ek call aapka worker 30 minute tak rok sakti hai. Timeout khud set karo.',
    'Idempotency key retry ke andar banayi. Har baar nayi key, to do order phir bhi bane.',
    'Backup model kabhi test nahi kiya. Outage ke din pata chala ki uski key purani ho chuki hai.',
    'Kharche ki limit khatam hone par bhi 429 aata hai. Code raat bhar retry karta raha, kisi ko alert nahi gaya.',
    'Practice ka code seekhne ke liye hai. Isme total time ka budget nahi hai, aur retry-after 1 ghanta ho to ye 1 ghanta rukega. Asli kaam mein SDK ki retry use karo aur budget lagao.',
  ],
  interview: [
    ['AI API fail ho rahi hai. Kaise sambhaloge?', 'Pehle error ka type. 400 ya 401 meri galti hai, retry nahi, alert. 429, 5xx, 529 ya timeout par do-teen koshish, backoff aur jitter ke saath, retry-after maan kar. Phir backup model. Woh bhi na chale to saaf message aur kaam queue mein. Sab par ek total time ki hadd.'],
    ['Jitter kyun chahiye, backoff kaafi nahi?', 'Backoff se sab zyada rukte hain, par sab ek jitna rukte hain. 300 request ek saath fail hui to 300 ek saath wapas aayengi, aur server phir baith jayega. Jitter unhe phaila deta hai. AWS ke test mein bina jitter wala tarika kaam aur time dono mein sabse kharab nikla tha.'],
    ['Retry se do order ban gaye. Kaise rokoge?', 'Timeout par pata nahi hota ki kaam hua ya nahi, isliye kaam ko idempotent banaunga. Customer ke message id se ek key, pehli koshish se pehle bani, har retry mein same. Database mein us par unique index, taaki ek saath aayi do request mein bhi ek hi order bane.'],
    ['Backup model rakhne ka nuksaan?', 'Do model par test karna padta hai, kyunki same prompt alag bolta hai. Doosri company ho to alag SDK aur tool format bhi. Isliye pehle dekhunga ki 2 ghante band rehne ka nuksaan kitna hai. Chhoti app ke liye ek saaf message aur queue sasta aur kaafi hai.'],
    ['Circuit breaker kab lagaoge?', 'Jab traffic itna ho ki har request ka apni koshish karke haarna mehnga pade. Fail ka hissa ek hadd se upar jaye to thodi der seedha backup, phir ek call bhej kar jaancho. Ginti Redis mein, kyunki PHP mein request ke beech memory common nahi hoti. Kam traffic mein iski zaroorat nahi.'],
    ['Follow-up: streaming ke beech mein error aaye to?', 'Pehla shabd dikhne se pehle ho to chup-chaap retry ya backup. Uske baad nahi, kyunki aadha jawab dikh chuka hai. Tab adhura nishaan laga kar Dobara button dunga. SDK bhi stream shuru hone ke baad khud retry nahi karta.'],
  ],
  sources: [
    ['Claude: error code aur SDK ki retry', 'https://platform.claude.com/docs/en/api/errors'],
    ['Claude: rate limit aur retry-after', 'https://platform.claude.com/docs/en/api/rate-limits'],
    ['Claude: TypeScript SDK, retry aur timeout', 'https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript'],
    ['Claude: fallbacks setting (sirf refusal ke liye)', 'https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/server-side-fallback'],
    ['Amazon: timeout, retry, backoff aur jitter (243 wala hisaab)', 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/'],
    ['AWS: backoff aur jitter ka test', 'https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/'],
    ['Stripe: idempotency key', 'https://docs.stripe.com/api/idempotent_requests'],
    ['Martin Fowler: Circuit Breaker', 'https://martinfowler.com/bliki/CircuitBreaker.html'],
    ['OpenAI: June 2025 outage ki report', 'https://status.openai.com/incidents/01JXCAW3K3JAE0EP56AEZ7CBG3/write-up'],
    ['Assembled: LLM band ho to backup (June 2025)', 'https://www.assembled.com/blog/your-llm-provider-will-go-down-but-you-dont-have-to'],
    ['Salesforce: Agentforce ka failover (October 2025)', 'https://www.salesforce.com/blog/failover-design/'],
  ],
};
