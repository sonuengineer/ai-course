const js = {
  name: 'JavaScript',
  starter: `// steps = [{ name: 'get_price', ms: 120, data: { qty: 20 } },
//          { name: 'ai', ms: 900, model: 'claude-opus-5-6', input: 3000, output: 400, data: 'text' }]
// model sirf AI wale step mein hota hai. error sirf fail hue step mein. data text ya object.
// prices = { 'claude-opus-5-6': { input: 4, output: 20 } }   dollar, har 10 lakh token par
function traceReport(traceId, steps, prices) {
  return {
    traceId,
    cost: 0,              // dollar
    slowest: null,        // sabse dheeme step ka naam
    status: 'ok',         // koi step fail ho to 'error'
    steps,                // data mein phone -> [phone], email -> [email]
  };
}
`,
  solution: `const EMAIL = /[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+/g;
const PHONE = /(?<!\\d)(?:\\+91[ -]?)?[6-9]\\d{4}[ -]?\\d{5}(?!\\d)/g;

function mask(value) {
  if (typeof value === 'string') return value.replace(EMAIL, '[email]').replace(PHONE, '[phone]');
  if (Array.isArray(value)) return value.map(mask);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, mask(inner)]));
  }
  return value;
}

function traceReport(traceId, steps, prices) {
  let cost = 0;
  let slowest = null;
  for (const step of steps) {
    if (step.model) {
      const price = prices[step.model];
      cost += (step.input * price.input + step.output * price.output) / 1_000_000;
    }
    if (!slowest || step.ms > slowest.ms) slowest = step;
  }
  return {
    traceId,
    cost,
    slowest: slowest?.name ?? null,
    status: steps.some((step) => step.error) ? 'error' : 'ok',
    steps: steps.map((step) => ({ ...step, data: mask(step.data) })),
  };
}
`,
  tests: `
const prices = { 'claude-opus-5-6': { input: 4, output: 20 }, 'claude-haiku-5-5': { input: 0.1, output: 0.5 } };
const ai = (extra = {}) => ({ name: 'ai', ms: 900, model: 'claude-opus-5-6', input: 3000, output: 400, data: 'ok', ...extra });
const tool = (extra = {}) => ({ name: 'get_price', ms: 120, data: { qty: 20 }, ...extra });
const near = (a, b) => Math.abs(a - b) < 1e-9;
const oneStep = (data) => traceReport('t', [tool({ data })], prices).steps[0].data;

check('Trace id aur har step report mein ho', 'traceId aur steps lautao, kram wahi.', () => {
  const r = traceReport('7f3a', [ai(), tool()], prices);
  return r.traceId === '7f3a' && r.steps.map((s) => s.name).join() === 'ai,get_price';
});
check('Kul kharcha: har model ka apna daam', 'Jis step mein model ho: (input x daam + output x daam) / 10 lakh. Sab jodo. Tool ka 0.', () =>
  near(traceReport('t', [ai(), tool(), ai({ model: 'claude-haiku-5-5' })], prices).cost, 0.0205));
check('Sabse dheema step, aur koi fail to status error', "Sabse bade ms wale step ka naam slowest mein. Kisi step mein error ho to status 'error'.", () => {
  const good = traceReport('t', [ai(), ai({ name: 'ai-likho', ms: 2800 }), tool()], prices);
  const bad = traceReport('t', [ai(), tool({ error: 'system band' })], prices);
  return good.slowest === 'ai-likho' && good.status === 'ok' && bad.status === 'error';
});
check('Phone aur email chhupao, daam nahi', 'data text ho to replace. Phone: 98765 43210, 9876543210, +91 98765-43210. "Rs 56,000" waisa hi rahe.', () =>
  oneStep('Ravi 98765 43210 ravi@abc.in, total Rs 56,000') === 'Ravi [phone] [email], total Rs 56,000' &&
  oneStep('call 9876543210 ya +91 98765-43210') === 'call [phone] ya [phone]');
check('Object ke andar tak chhupao, asli data mat badlo', 'mask() khud ko bulaye: text, list, object. Number waise hi. Naya object banao, steps ko mat chhedo.', () => {
  const data = { qty: 200, customer: { phone: '9876543210', emails: ['a@b.com', 'c.d@e.in'] } };
  const out = oneStep(data);
  return out.qty === 200 && out.customer.phone === '[phone]' && out.customer.emails.join() === '[email],[email]' && data.customer.phone === '9876543210';
});
`,
};

const py = {
  name: 'Python',
  starter: `# steps = [{"name": "get_price", "ms": 120, "data": {"qty": 20}},
#          {"name": "ai", "ms": 900, "model": "claude-opus-5-6", "input": 3000, "output": 400, "data": "text"}]
# model sirf AI wale step mein hota hai. error sirf fail hue step mein. data text ya dict.
# prices = {"claude-opus-5-6": {"input": 4, "output": 20}}   dollar, har 10 lakh token par
def trace_report(trace_id, steps, prices):
    return {
        "trace_id": trace_id,
        "cost": 0,          # dollar
        "slowest": None,    # sabse dheeme step ka naam
        "status": "ok",     # koi step fail ho to "error"
        "steps": steps,     # data mein phone -> [phone], email -> [email]
    }
`,
  solution: `import re

EMAIL = re.compile(r"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+")
PHONE = re.compile(r"(?<!\\d)(?:\\+91[ -]?)?[6-9]\\d{4}[ -]?\\d{5}(?!\\d)")

def mask(value):
    if isinstance(value, str):
        return PHONE.sub("[phone]", EMAIL.sub("[email]", value))
    if isinstance(value, list):
        return [mask(inner) for inner in value]
    if isinstance(value, dict):
        return {key: mask(inner) for key, inner in value.items()}
    return value

def trace_report(trace_id, steps, prices):
    cost = 0
    for step in steps:
        if step.get("model"):
            price = prices[step["model"]]
            cost += (step["input"] * price["input"] + step["output"] * price["output"]) / 1_000_000

    slowest = max(steps, key=lambda step: step["ms"], default=None)
    return {
        "trace_id": trace_id,
        "cost": cost,
        "slowest": slowest["name"] if slowest else None,
        "status": "error" if any(step.get("error") for step in steps) else "ok",
        "steps": [{**step, "data": mask(step.get("data"))} for step in steps],
    }
`,
  tests: `
_prices = {"claude-opus-5-6": {"input": 4, "output": 20}, "claude-haiku-5-5": {"input": 0.1, "output": 0.5}}

def _ai(**extra):
    return {"name": "ai", "ms": 900, "model": "claude-opus-5-6", "input": 3000, "output": 400, "data": "ok", **extra}

def _tool(**extra):
    return {"name": "get_price", "ms": 120, "data": {"qty": 20}, **extra}

def _one(data):
    return trace_report("t", [_tool(data=data)], _prices)["steps"][0]["data"]

def _t1():
    r = trace_report("7f3a", [_ai(), _tool()], _prices)
    return r["trace_id"] == "7f3a" and [s["name"] for s in r["steps"]] == ["ai", "get_price"]
check("Trace id aur har step report mein ho", "trace_id aur steps lautao, kram wahi.", _t1)

check("Kul kharcha: har model ka apna daam", "Jis step mein model ho: (input x daam + output x daam) / 10 lakh. Sab jodo. Tool ka 0.",
      lambda: abs(trace_report("t", [_ai(), _tool(), _ai(model="claude-haiku-5-5")], _prices)["cost"] - 0.0205) < 1e-9)

def _t3():
    good = trace_report("t", [_ai(), _ai(name="ai-likho", ms=2800), _tool()], _prices)
    bad = trace_report("t", [_ai(), _tool(error="system band")], _prices)
    return good["slowest"] == "ai-likho" and good["status"] == "ok" and bad["status"] == "error"
check("Sabse dheema step, aur koi fail to status error", 'Sabse bade ms wale step ka naam slowest mein. Kisi step mein error ho to status "error".', _t3)

def _t4():
    return (_one("Ravi 98765 43210 ravi@abc.in, total Rs 56,000") == "Ravi [phone] [email], total Rs 56,000"
            and _one("call 9876543210 ya +91 98765-43210") == "call [phone] ya [phone]")
check("Phone aur email chhupao, daam nahi", 'data text ho to re.sub. Phone: 98765 43210, 9876543210, +91 98765-43210. "Rs 56,000" waisa hi rahe.', _t4)

def _t5():
    data = {"qty": 200, "customer": {"phone": "9876543210", "emails": ["a@b.com", "c.d@e.in"]}}
    out = _one(data)
    return out["qty"] == 200 and out["customer"] == {"phone": "[phone]", "emails": ["[email]", "[email]"]} and data["customer"]["phone"] == "9876543210"
check("Object ke andar tak chhupao, asli data mat badlo", "mask() khud ko bulaye: str, list, dict. Number waise hi. Naya dict banao, steps ko mat chhedo.", _t5)
`,
};

export default {
  title: 'Logs: what happened inside',
  book: true, // theory: books/ai19.js
  guess: {
    question: 'Naya prompt live hua. Ab har 7 mein se 1 quote ka total galat ja raha hai. Aapka alert "error 2% se upar" par hai. Woh kab bajega?',
    options: ['Kuch minute mein', 'Din ke ant tak', 'Kabhi nahi'],
    right: 2,
    why: 'Galat quote error nahi hai. Server ne har baar 200 OK diya. Ye alert crash ginta hai, sach nahi. Teesre demo mein dekho.',
  },
  parts: [
    {
      title: 'Rs 64,000 kahan se aaya',
      problem: 'Customer: "200 steel bottle, 20 din mein chahiye". Sahi total Rs 56,000 tha, gaya Rs 64,000. Wajah dhundho. (AI yahan nakli hai aur jaan-boojh kar 20 ko qty samajhta hai. Time likha hua hai, naapa nahi. Dono log ek hi run se bane hain.)',
      runs: [
        { id: 'plainLog', label: 'Sirf server ka log', tone: 'bad' },
        { id: 'fullTrace', label: 'Har kadam ka span', tone: 'good' },
      ],
      diff: `
- const output = tools[reply.tool](reply.args);
+ const output = await step(trace, reply.tool, reply.args,
+   () => tools[reply.tool](reply.args));`,
      why: 'Tool theek tha, AI ka hisaab bhi theek tha: 200 x 320 = 64,000. Galti sirf args mein thi. Args likhe bina ye kabhi nahi dikhta.',
    },
    {
      title: 'Log mein customer ka phone',
      problem: 'Debug ke liye customer ka message log karna hai. Log ko poori team padhti hai. (Message nakli hai, dhundhne aur mitane ka code asli.)',
      runs: [
        { id: 'rawLog', label: 'Jaisa aaya, likh diya', tone: 'bad' },
        { id: 'maskedLog', label: 'Mita kar likha', tone: 'good' },
      ],
      diff: `
- log.info(message);
+ log.info(mask(message));   // likhne se PEHLE`,
      why: 'Qty aur daam bach gaye, to debug ab bhi ho sakta hai. Par naam "Ravi" reh gaya: pattern naam nahi pakadta. Isliye naam ki jagah customer ki id likhna behtar hai.',
    },
    {
      title: 'Hara dashboard, galat quote',
      problem: 'Do din, 200-200 quote. Doosre din naya prompt v12 gaya. (Data code se banaya hua hai: kis quote mein galti hai ye hamne tay kiya. Dono alert sach mein usi data par chalte hain.)',
      runs: [
        { id: 'errorAlert', label: 'Alert: error 2% se upar', tone: 'bad' },
        { id: 'qualityAlert', label: 'Alert: galat total 5% se upar', tone: 'good' },
      ],
      diff: `
  const bad = quotes.filter((q) => q.httpStatus >= 500);
  alertIf(bad.length / quotes.length > 0.02);
+ const wrong = quotes.filter((q) => q.total !== q.qty * q.rate);
+ alertIf(wrong.length / quotes.length > 0.05, { by: 'promptVersion' });`,
      why: 'Ye jaanch muft hai aur har quote par chalti hai. Par ye sirf hisaab ki galti pakadti hai. Pehle demo wali galti (galat rate) isme nahi pakdi jaati, uske liye qty bhi milani padegi.',
    },
  ],
  practice: {
    task: 'traceReport() poora karo: ek quote ke saare kadam lo, kul kharcha, sabse dheema kadam aur status nikaalo, aur phone-email chhupao. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'Trace id web request tak hi raha. Queue ki job ne naya id bana liya, aur kahani beech mein toot gayi.',
    'Log bhejne wala system band hua, aur uske saath quote bhi fail hone lage. Log likhna kabhi customer ka kaam na roke.',
    'Sab trace rakhe, hamesha ke liye. Log ka bill AI ke bill se bada ho gaya, aur customer ka data har jagah.',
    'Thumbs down ka dabba bhar gaya, kisi ne khola nahi. Hafte mein ek baar 10 trace padhne ka time tay karo.',
    'Practice ka phone pattern sirf India ke mobile number pakadta hai. Landline, GST number, naam aur pata isse nahi rukenge.',
  ],
  interview: [
    ['Customer bola "galat quote mila". Kaise pata karoge?', 'Quote par likhe ref se trace kholta hun. Phir kram se: AI ko sahi jaankari mili? Tool ke args sahi the? Tool ka nateeja sahi tha? Sab sahi to AI ne jodne mein galti ki. Wajah milne par code mein check lagata hun, aur wahi case test set mein daalta hun.'],
    ['AI app mein kya-kya log karoge?', 'Ek kaam par ek trace id, har kadam par ek span. AI ke span mein model, token, kharcha, time, stop_reason. Tool mein args aur nateeja. Search mein mile hue tukde. Poore trace par tenant aur prompt ka version. Phone, email likhne se pehle mask, aur raaz wale field naam se hi hata deta hun.'],
    ['Error rate zero hai. AI theek chal raha hai?', 'Zaroori nahi. AI galat jawab bhi 200 OK ke saath deta hai. Isliye quality ke signal chahiye: code ki jaanch jaise total = qty x rate, insaan maangne walon ka hissa, thumbs down, aur roz kuch jawab ka online eval. Sab prompt version ke hisaab se, taaki pata chale kis badlaav se gira.'],
    ['Privacy aur debug, dono kaise sambhaloge?', 'Likhne se pehle mask, naam ki jagah id. Number sabke liye khule, poora text alag jagah, kam logon ke liye, kam din ke liye. Sach ye hai ki isse debug thoda mushkil hota hai. Isliye user ke "report karo" button par uski ijazat se woh ek baatcheet dekhne ka raasta rakhta hun.'],
    ['OpenTelemetry kyun, apna table kyun nahi?', 'Chhote app mein apni table kaafi hai, main wahin se shuru karunga. Kai service hon to OpenTelemetry, kyunki trace id khud saath chalta hai aur dekhne ka tool badalna aasan hai. GenAI wale naam abhi Development status mein hain, isliye unhe ek hi jagah rakhunga taaki badalna pade to aasan ho.'],
    ['Follow-up: din ke 10 lakh trace hain. Sab rakhoge?', 'Nahi. Trace khatam hone ke baad faisla: error, thumbs down, mehnge aur dheeme sab rakho, baaki mein se 1 se 10%. Number sab ke rakho, kyunki woh chhote hain aur ginti unhi se sahi rehti hai. Text 30 din. Nuksaan: jo trace nahi rakha, us par shikayat aaye to sirf number milenge.'],
  ],
  sources: [
    ['OpenTelemetry GenAI: AI call ka span', 'https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/registry/spans/gen_ai.client.inference.md'],
    ['OpenTelemetry GenAI: tool ka span (args opt-in)', 'https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/registry/spans/gen_ai.execute_tool.md'],
    ['OpenTelemetry kya hai aur kahan se aaya', 'https://opentelemetry.io/docs/what-is-opentelemetry/'],
    ['Google Dapper paper (2010)', 'https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/'],
    ['Anthropic: teen bug ka postmortem (September 2025)', 'https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues'],
    ['OpenAI: sycophancy wale update mein kya chhoota (May 2025)', 'https://openai.com/index/expanding-on-sycophancy/'],
    ['Air Canada chatbot ka faisla (The Register, 2024)', 'https://www.theregister.com/2024/02/15/air_canada_chatbot_fine/'],
    ['DPDP Rules 2025 ki mukhya baatein (SCC Online)', 'https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/'],
  ],
};
