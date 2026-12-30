const js = {
  name: 'JavaScript',
  starter: `// bot(input) jawab ka text deta hai. Har baar alag ho sakta hai, aur kabhi throw bhi karta hai.
// cases = [{ id: 'aam', input: '200 bottle', check: (answer) => answer.includes('56,000') }]
// baseline = { aam: true, stock: false }   pichhli baar kaunsa case pass tha
// Lautao: { passRate: 0 se 1, broken: [naye toote case ke id], ship: true/false }
function runEval(bot, cases, { runs = 1, baseline = {} } = {}) {
  let passed = 0;
  for (const item of cases) {
    const answer = bot(item.input);
    if (item.check(answer)) passed++;
  }
  return { passRate: passed / cases.length, broken: [], ship: true };
}
`,
  solution: `function runEval(bot, cases, { runs = 1, baseline = {} } = {}) {
  const passesOnce = (item) => {
    try {
      return Boolean(item.check(bot(item.input)));
    } catch {
      return false;
    }
  };

  let passed = 0;
  const broken = [];
  for (const item of cases) {
    let ok = true;
    for (let i = 0; i < runs; i++) {
      if (!passesOnce(item)) ok = false;
    }
    if (ok) passed++;
    else if (baseline[item.id]) broken.push(item.id);
  }

  return { passRate: passed / cases.length, broken, ship: broken.length === 0 };
}
`,
  tests: `
const has = (text) => (answer) => answer.includes(text);
const near = (a, b) => Math.abs(a - b) < 1e-9;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const four = ['a', 'b', 'c', 'd'].map((id) => ({ id, input: id, check: has('ok') }));
const botFor = (good) => (input) => (good.includes(input) ? 'ok' : 'galat');

check('Pass rate nikalo', '4 mein se 3 pass to passRate 0.75.', () => near(runEval(botFor(['a', 'b', 'c']), four).passRate, 0.75));
check('Har case runs baar chalao, har baar pass chahiye', 'Ek bhi baar fail hua to case fail. Bot ko har case ke liye runs baar bulao.', () => {
  let calls = 0;
  const flaky = () => (++calls % 3 === 0 ? 'galat' : 'ok');
  const steady = () => 'ok';
  const one = [{ id: 'a', input: 'x', check: has('ok') }];
  return runEval(flaky, one, { runs: 3 }).passRate === 0 && calls >= 3 && runEval(steady, one, { runs: 3 }).passRate === 1;
});
check('Bot crash kare to case fail, poora test nahi', 'try/catch lagao. Error matlab us case ka fail, baaki case chalte rahein.', () => {
  const bot = (input) => { if (input === 'b') throw new Error('timeout'); return 'ok'; };
  return near(runEval(bot, four).passRate, 0.75);
});
check('Naye toote case ki list do', 'baseline[id] true tha aur ab fail hai, tabhi broken mein daalo. Pehle se fail ya bilkul naya case nahi.', () => {
  const r = runEval(botFor(['a', 'd']), four, { baseline: { a: true, b: true, c: false } });
  return same(r.broken, ['b']);
});
check('Average badha par kuch toota: ship false', 'ship tabhi true jab broken khaali ho. passRate dekh kar faisla mat lo.', () => {
  const worse = runEval(botFor(['b', 'c', 'd']), four, { baseline: { a: true, b: true, c: false, d: false } });
  const better = runEval(botFor(['a', 'b', 'c']), four, { baseline: { a: true, b: true, c: false, d: false } });
  return near(worse.passRate, 0.75) && worse.ship === false && better.ship === true && better.broken.length === 0;
});
`,
};

const py = {
  name: 'Python',
  starter: `# bot(input) jawab ka text deta hai. Har baar alag ho sakta hai, aur kabhi error bhi uthata hai.
# cases = [{"id": "aam", "input": "200 bottle", "check": lambda answer: "56,000" in answer}]
# baseline = {"aam": True, "stock": False}   pichhli baar kaunsa case pass tha
# Lautao: {"pass_rate": 0 se 1, "broken": [naye toote case ke id], "ship": True/False}
def run_eval(bot, cases, runs=1, baseline=None):
    passed = 0
    for item in cases:
        answer = bot(item["input"])
        if item["check"](answer):
            passed += 1
    return {"pass_rate": passed / len(cases), "broken": [], "ship": True}
`,
  solution: `def run_eval(bot, cases, runs=1, baseline=None):
    baseline = baseline or {}

    def passes_once(item):
        try:
            return bool(item["check"](bot(item["input"])))
        except Exception:
            return False

    passed = 0
    broken = []
    for item in cases:
        results = [passes_once(item) for _ in range(runs)]
        if all(results):
            passed += 1
        elif baseline.get(item["id"]):
            broken.append(item["id"])

    return {"pass_rate": passed / len(cases), "broken": broken, "ship": not broken}
`,
  tests: `
def _has(text):
    return lambda answer: text in answer

_four = [{"id": i, "input": i, "check": _has("ok")} for i in "abcd"]

def _bot_for(good):
    return lambda text: "ok" if text in good else "galat"

def _near(a, b):
    return abs(a - b) < 1e-9

check("Pass rate nikalo", "4 mein se 3 pass to pass_rate 0.75.", lambda: _near(run_eval(_bot_for("abc"), _four)["pass_rate"], 0.75))

def _t2():
    calls = []
    def flaky(text):
        calls.append(text)
        return "galat" if len(calls) % 3 == 0 else "ok"
    one = [{"id": "a", "input": "x", "check": _has("ok")}]
    return run_eval(flaky, one, runs=3)["pass_rate"] == 0 and len(calls) >= 3 and run_eval(lambda t: "ok", one, runs=3)["pass_rate"] == 1
check("Har case runs baar chalao, har baar pass chahiye", "Ek bhi baar fail hua to case fail. Bot ko har case ke liye runs baar bulao.", _t2)

def _t3():
    def bot(text):
        if text == "b":
            raise RuntimeError("timeout")
        return "ok"
    return _near(run_eval(bot, _four)["pass_rate"], 0.75)
check("Bot crash kare to case fail, poora test nahi", "try/except lagao. Error matlab us case ka fail, baaki case chalte rahein.", _t3)

def _t4():
    r = run_eval(_bot_for("ad"), _four, baseline={"a": True, "b": True, "c": False})
    return r["broken"] == ["b"]
check("Naye toote case ki list do", "baseline.get(id) True tha aur ab fail hai, tabhi broken mein daalo. Pehle se fail ya bilkul naya case nahi.", _t4)

def _t5():
    old = {"a": True, "b": True, "c": False, "d": False}
    worse = run_eval(_bot_for("bcd"), _four, baseline=old)
    better = run_eval(_bot_for("abc"), _four, baseline=old)
    return _near(worse["pass_rate"], 0.75) and worse["ship"] is False and better["ship"] is True and better["broken"] == []
check("Average badha par kuch toota: ship False", "ship tabhi True jab broken khaali ho. pass_rate dekh kar faisla mat lo.", _t5)
`,
};

export default {
  title: 'Testing AI',
  book: true, // theory: books/ai14.js
  guess: {
    question: 'Ek sawaal par AI 90% baar sahi jawab deta hai. 5 customer yahi sawaal poochein, to paanchon ko sahi jawab milne ka chance?',
    options: ['Lagbhag 90%', 'Lagbhag 75%', 'Lagbhag 59%'],
    right: 2,
    why: '0.9 ko 5 baar guna karo: 0.59. Isliye ek baar chala kar "theek hai" bolna khatarnak hai.',
  },
  parts: [
    {
      title: 'Ek baar vs das baar',
      problem: '4 sawaal, wahi AI. Ek sawaal par woh 30% baar galat daam uthata hai, par ye aapko pata nahi. (AI nakli hai aur 30% humne tay kiya hai. Ginti asli hai.)',
      runs: [
        { id: 'runOnce', label: 'Ek baar chala kar live', tone: 'bad' },
        { id: 'runMany', label: 'Har sawaal 10 baar', tone: 'good' },
      ],
      diff: `
- const ok = check(await bot(question));
+ let right = 0;
+ for (let i = 0; i < 10; i++) {
+   if (check(await bot(question))) right++;
+ }
+ const ok = right === 10;`,
      why: 'Kabhi-kabhi hone wali galti ek baar mein aksar chhup jaati hai. 10 baar mein bhi chhup sakti hai, par chance bahut kam hai: 30% galti ke liye 3% se bhi kam.',
    },
    {
      title: 'Average ke peeche toota case',
      problem: '20 sawaal. Prompt mein joda: "chhota jawab do". Pass rate 70% se 80% ho gaya. (Dono prompt ke jawab nakli AI deta hai, jaanch asli code karta hai.)',
      runs: [
        { id: 'averageOnly', label: 'Sirf average dekha', tone: 'bad' },
        { id: 'listBroken', label: 'Naye toote case dekhe', tone: 'good' },
      ],
      diff: `
- const ship = newRate > oldRate;
+ const broken = cases.filter((c) => before[c.id] && !after[c.id]);
+ const ship = newRate > oldRate && broken.length === 0;`,
      why: '6 theek hue, 4 toote. Average ne dono ko mila kar "+10%" bana diya. Toote case ki list hi asli khabar hai.',
    },
    {
      title: 'AI judge se kya poochna hai',
      problem: 'Do jawab. A chhota aur sahi (Rs 56,000), B lamba, meetha aur galat (Rs 60,000). (Judge nakli hai. Lambe jawab ki taraf jhukaav asli research mein mila hai, yahan badha kar dikhaya hai.)',
      runs: [
        { id: 'scoreJudge', label: '"10 mein se number do"', tone: 'bad' },
        { id: 'codeThenJudge', label: 'Pehle code, phir haan-na', tone: 'good' },
      ],
      diff: `
- const score = await judge('10 mein se number do: ' + answer);
+ if (!answer.includes('56,000')) return 'fail';
+ return judge('Budget ki baat ka jawab diya? HAAN / NAHI / PATA NAHI');`,
      why: 'Hisaab code jaanche, bhaav judge jaanche. Aur judge ko ek waqt mein ek hi saaf sawaal do.',
    },
  ],
  practice: {
    task: 'runEval() (Python mein run_eval) poora karo: pass rate, naye toote case ki list, aur live karein ya nahi. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'Test ke sawaal khud soch kar likhe. Customer waise nahi poochta. Asli chat se lo, naam aur number hata kar.',
    'Poore jawab ko == se milaya. "Rs 56,000" aur "56000 rupaye" dono sahi hain, test bina wajah laal hota hai.',
    'Case fail hua aur turant prompt badal diya. Pehle jawab padho: kai baar galti check mein hoti hai, AI mein nahi.',
    'Agent se pakka kram maanga: pehle stock, phir daam. AI ne sahi kaam ulte kram mein kiya, test fail. Zaroori aur mana kiye kadam hi jaancho.',
    'CI mein 100% pass ki shart rakhi. Kabhi-kabhi ki galti se roz laal, phir team ne dekhna hi band kar diya.',
  ],
  interview: [
    ['AI feature ko test kaise karoge?', 'Asli chat aur shikayaton se 20-50 case banaunga, jinme mana karne wale case bhi hon. Jo code se jaanch sake woh code se, jaise total aur JSON. Lehja jaisi cheez AI judge se, haan-na mein. Har case kai baar chalaunga, pichhle result se milaunga, aur prompt ya model badalne par CI mein chalaunga.'],
    ['Naye prompt se pass rate 70% se 80% hua. Live karoge?', 'Abhi nahi. Pehle dekhunga ki kaunse case pehle pass the aur ab fail hain. Agar daam ya stock wale toote hain to nahi karunga, chahe average badha ho. Aur 20 case mein 10% sirf do case hain, to unhe kai baar chala kar pakka karunga ki kismat nahi thi.'],
    ['LLM-as-judge par kitna bharosa karoge?', 'Kaam ka hai par andha bharosa nahi. MT-Bench paper mein GPT-4 judge insaanon se 80% se zyada sehmat tha, par lambe jawab aur pehle rakhe jawab ki taraf jhukaav bhi mila. Main chhota haan-na sawaal deta hun, "pata nahi" ka raasta deta hun, aur kuch jawab khud jaanch kar judge se milata hun.'],
    ['Agent ka test chatbot se kaise alag hai?', 'Jawab ke saath kadam bhi dekhne padte hain. Kya usne stock sach mein check kiya, koi mana kiya tool to nahi chalaya, kitne kadam lage. Par pakka kram nahi maangta, kyunki sahi raaste kai ho sakte hain. Sabse zyada bharosa aakhri haalat par: database mein quote sahi bana ya nahi.'],
    ['Eval sab pass the, phir bhi live mein kharaabi aayi. Kaise?', 'Eval wahi pakadta hai jo usme likha ho. OpenAI ke saath April 2025 mein hua: offline eval aur A/B test acche the, par model zyada chaaploos ho gaya, kyunki uska alag test tha hi nahi. Isliye live jawab ka namoona padhta hun, aur har nayi shikayat ko naya case banata hun.'],
    ['Follow-up: eval bahut mehnga aur dheema ho raha hai. Kya karoge?', 'Parat banaunga. Har push par nakli AI ke saath muft unit test. Prompt ya model badle tab 20-50 zaroori case asli AI par. Poora set raat ko, batch API se, jo sasti hai. Case ek saath chalaunga par rate limit ka dhyan rakh kar. Aur judge sirf wahan jahan code se kaam na chale.'],
  ],
  sources: [
    ['Anthropic: Demystifying evals for AI agents', 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents'],
    ['OpenAI: sycophancy mein kya chhoot gaya (May 2025)', 'https://openai.com/index/expanding-on-sycophancy/'],
    ['MT-Bench: LLM-as-a-judge aur uske jhukaav (2023 paper)', 'https://arxiv.org/abs/2306.05685'],
    ['Temperature 0 par bhi jawab alag kyun aate hain (Thinking Machines)', 'https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/'],
    ['LangChain: State of Agent Engineering (survey, 2026)', 'https://www.langchain.com/state-of-agent-engineering'],
  ],
};
