const js = {
  name: 'JavaScript',
  starter: `// ask(messages) AI ko bulata hai aur ye deta hai:
//   { text: '{"item":"steel bottle","qty":200,"budget":300}',
//     stop_reason: 'end_turn' }
// Lautana hai:  { ok: true, order }  ya  { ok: false, error: '...' }
function readOrder(ask, message) {
  const messages = [{ role: 'user', content: message }];

  const reply = ask(messages);
  return { ok: true, order: JSON.parse(reply.text) };
}
`,
  solution: `function findProblem(order) {
  if (typeof order?.item !== 'string' || !order.item) return 'item text hona chahiye';
  if (!Number.isInteger(order.qty) || order.qty < 1) return 'qty 1 ya zyada ka number hona chahiye';
  if (order.budget !== null && typeof order.budget !== 'number') return 'budget number ya null hona chahiye';
  return null;
}

function readOrder(ask, message) {
  const messages = [{ role: 'user', content: message }];
  let problem;

  for (let attempt = 0; attempt < 2; attempt++) {
    const reply = ask(messages);
    if (reply.stop_reason !== 'end_turn') {
      return { ok: false, error: 'Jawab poora nahi: ' + reply.stop_reason };
    }

    try {
      const order = JSON.parse(reply.text);
      problem = findProblem(order);
      if (!problem) return { ok: true, order };
    } catch (error) {
      problem = 'Ye sahi JSON nahi hai';
    }

    messages.push({ role: 'assistant', content: reply.text });
    messages.push({ role: 'user', content: 'Galti: ' + problem + '. Theek karo.' });
  }
  return { ok: false, error: problem };
}
`,
  tests: `
const copy = (x) => JSON.parse(JSON.stringify(x));
const good = '{"item":"steel bottle","qty":200,"budget":300}';
const script = (...replies) => { const seen = []; const ask = (m) => { seen.push(copy(m)); const r = replies[Math.min(seen.length, replies.length) - 1]; return typeof r === 'string' ? { text: r, stop_reason: 'end_turn' } : r; }; return { ask, seen }; };

check('Sahi JSON ho to order lautao', '{ ok: true, order } lautao.', () => { const r = readOrder(script(good).ask, 'x'); return r.ok === true && r.order.qty === 200; });
check('JSON hi na ho: crash nahi, ok false', 'JSON.parse ko try/catch mein rakho. Zyada se zyada 2 baar ask() karo, phir { ok: false, error } lautao.', () => {
  const s = script('Zaroor! Ye raha JSON');
  const r = readOrder(s.ask, 'x');
  return r.ok === false && Boolean(r.error) && s.seen.length === 2;
});
check('Galat field ho to ek baar aur poocho', 'qty poora number ho aur 1 ya zyada. budget number ya null ho, gayab nahi. Galat ho to dobara ask() karo.', () => {
  const words = script('{"item":"steel bottle","qty":"do sau","budget":300}', good);
  const missing = script('{"item":"steel bottle","qty":200}', good);
  const a = readOrder(words.ask, 'x'), b = readOrder(missing.ask, 'x');
  return a.ok && a.order.qty === 200 && words.seen.length === 2 && b.ok && b.order.budget === 300 && missing.seen.length === 2;
});
check('Dobara poochte waqt galti batao', "messages mein pehle AI ka purana jawab jodo (role 'assistant'), phir role 'user' mein galti. Galti mein field ka naam ho, jaise qty.", () => {
  const bad = '{"item":"steel bottle","qty":-5,"budget":null}';
  const s = script(bad, good);
  readOrder(s.ask, '200 bottle');
  const m = s.seen[1] ?? [];
  return m.length === 3 && m[1].role === 'assistant' && m[1].content === bad && m[2].role === 'user' && m[2].content.includes('qty');
});
check('Adhura jawab: parse hi mat karo', "stop_reason 'end_turn' na ho to turant { ok: false, error } lautao, chahe text theek dikhe. Error mein stop_reason likho.", () => {
  const s = script({ text: good, stop_reason: 'max_tokens' });
  const r = readOrder(s.ask, 'x');
  return r.ok === false && String(r.error).includes('max_tokens') && s.seen.length === 1;
});
`,
};

const py = {
  name: 'Python',
  starter: `import json

# ask(messages) AI ko bulata hai aur ye deta hai:
#   {"text": '{"item":"steel bottle","qty":200,"budget":300}',
#    "stop_reason": "end_turn"}
# Lautana hai:  {"ok": True, "order": order}  ya  {"ok": False, "error": "..."}
def read_order(ask, message):
    messages = [{"role": "user", "content": message}]

    reply = ask(messages)
    return {"ok": True, "order": json.loads(reply["text"])}
`,
  solution: `import json

def find_problem(order):
    if not isinstance(order, dict):
        return "JSON object hona chahiye"
    if not isinstance(order.get("item"), str) or not order["item"]:
        return "item text hona chahiye"
    if type(order.get("qty")) is not int or order["qty"] < 1:
        return "qty 1 ya zyada ka number hona chahiye"
    if "budget" not in order or type(order["budget"]) not in (int, float, type(None)):
        return "budget number ya null hona chahiye"
    return None

def read_order(ask, message):
    messages = [{"role": "user", "content": message}]
    problem = None

    for _ in range(2):
        reply = ask(messages)
        if reply["stop_reason"] != "end_turn":
            return {"ok": False, "error": "Jawab poora nahi: " + reply["stop_reason"]}

        try:
            order = json.loads(reply["text"])
            problem = find_problem(order)
            if problem is None:
                return {"ok": True, "order": order}
        except json.JSONDecodeError:
            problem = "Ye sahi JSON nahi hai"

        messages.append({"role": "assistant", "content": reply["text"]})
        messages.append({"role": "user", "content": f"Galti: {problem}. Theek karo."})

    return {"ok": False, "error": problem}
`,
  tests: `
import copy as _copy

_good = '{"item":"steel bottle","qty":200,"budget":300}'

def _script(*replies):
    seen = []
    def ask(messages):
        seen.append(_copy.deepcopy(messages))
        r = replies[min(len(seen), len(replies)) - 1]
        return {"text": r, "stop_reason": "end_turn"} if isinstance(r, str) else r
    return ask, seen

def _t1():
    r = read_order(_script(_good)[0], "x")
    return r["ok"] is True and r["order"]["qty"] == 200
check("Sahi JSON ho to order lautao", '{"ok": True, "order": order} lautao.', _t1)

def _t2():
    ask, seen = _script("Zaroor! Ye raha JSON")
    r = read_order(ask, "x")
    return r["ok"] is False and bool(r["error"]) and len(seen) == 2
check("JSON hi na ho: crash nahi, ok False", 'json.loads ko try/except mein rakho. Zyada se zyada 2 baar ask() karo, phir {"ok": False, "error": ...} lautao.', _t2)

def _t3():
    ask_a, seen_a = _script('{"item":"steel bottle","qty":"do sau","budget":300}', _good)
    ask_b, seen_b = _script('{"item":"steel bottle","qty":200}', _good)
    a, b = read_order(ask_a, "x"), read_order(ask_b, "x")
    return a["ok"] and a["order"]["qty"] == 200 and len(seen_a) == 2 and b["ok"] and b["order"]["budget"] == 300 and len(seen_b) == 2
check("Galat field ho to ek baar aur poocho", "qty poora number ho aur 1 ya zyada. budget number ya None ho, gayab nahi. Galat ho to dobara ask() karo.", _t3)

def _t4():
    bad = '{"item":"steel bottle","qty":-5,"budget":null}'
    ask, seen = _script(bad, _good)
    read_order(ask, "200 bottle")
    m = seen[1] if len(seen) > 1 else []
    return len(m) == 3 and m[1]["role"] == "assistant" and m[1]["content"] == bad and m[2]["role"] == "user" and "qty" in m[2]["content"]
check("Dobara poochte waqt galti batao", 'messages mein pehle AI ka purana jawab jodo (role "assistant"), phir role "user" mein galti. Galti mein field ka naam ho, jaise qty.', _t4)

def _t5():
    ask, seen = _script({"text": _good, "stop_reason": "max_tokens"})
    r = read_order(ask, "x")
    return r["ok"] is False and "max_tokens" in str(r["error"]) and len(seen) == 1
check("Adhura jawab: parse hi mat karo", 'stop_reason "end_turn" na ho to turant {"ok": False, "error": ...} lautao, chahe text theek dikhe. Error mein stop_reason likho.', _t5)
`,
};

export default {
  title: 'Reliable JSON from AI',
  book: true, // theory: books/ai02.js
  guess: {
    question: 'Schema laga hai: qty integer honi chahiye. Customer ne 200 likha, AI ne 2000 nikala. API kya karegi?',
    options: ['Error degi', 'Khud 200 kar degi', 'Kuch nahi, sab theek batayegi'],
    right: 2,
    why: 'Schema sirf shakal dekhta hai: number hai ya nahi. Woh number sahi hai ya nahi, ye aapke code ko dekhna hai. Neeche chala kar dekho.',
  },
  parts: [
    {
      title: 'Prompt se JSON, ya schema se',
      problem: 'Chaar customer, wahi code. (AI yahan nakli hai, uske jawab pehle se likhe hain. Parse, jaanch aur hisaab asli chalta hai.)',
      runs: [
        { id: 'promptOnly', label: 'Prompt: "JSON do"', tone: 'bad' },
        { id: 'withSchema', label: 'Schema bheja', tone: 'good' },
      ],
      diff: `
  const response = await client.messages.create({
    model, max_tokens, messages,
+   output_config: { format: { type: 'json_schema', schema } },
  });`,
      why: 'Crash dikh jata hai, NaN nahi dikhta. Schema dono rokta hai. Aur qty mein null ki jagah di, isliye AI ne number banaya nahi, code ne customer se pooch liya.',
    },
    {
      title: 'Schema pass, quote galat',
      problem: 'Message: "200 steel bottle chahiye, Rs 300 se kam mein". AI ne qty 2000 likh di.',
      runs: [
        { id: 'trustSchema', label: 'Schema par bharosa', tone: 'bad' },
        { id: 'checkValue', label: 'Apni jaanch bhi', tone: 'good' },
      ],
      diff: `
  const order = JSON.parse(text);
+ const numbers = message.match(/\\d+/g) ?? [];
+ if (!numbers.includes(String(order.qty))) return askAgain();
+ if (order.qty > stock) return askCustomer();
  sendQuote(order);`,
      why: 'Ye jaanch bhi adhuri hai. "do sau" likha ho to 200 nahi milega, aur qty-budget aapas mein badal jayein to dono mil jayenge. Isliye bade order par customer se confirm karo.',
    },
    {
      title: 'Dobara poocho, par galti bata kar',
      problem: 'Jaanch fail hui, ek mauka aur dena hai. (Nakli AI jaan-boojh kar aisa bana hai ki galti batane par hi sudhre. Asli AI kabhi bina bataye bhi sudhar jata hai, par bharosa nahi.)',
      runs: [
        { id: 'askAgainBlind', label: 'Wahi sawaal dobara', tone: 'bad' },
        { id: 'askAgainWithError', label: 'Galti bata kar', tone: 'good' },
      ],
      diff: `
+ messages.push({ role: 'assistant', content: text });
+ messages.push({ role: 'user', content: 'Galti: ' + problem });
  text = await ask(messages);`,
      why: 'AI ko apna pichhla jawab yaad nahi. Uska jawab aur galti dono bhejo. Aur bas ek baar, phir insaan ko do.',
    },
  ],
  practice: {
    task: 'readOrder() poora karo: parse, jaanch, aur galti bata kar ek retry. Yahan AI nakli hai. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'qty required rakhi, null ki ijaazat nahi di. Customer ne qty batayi hi nahi, to AI ne apne mann se 100 likh diya.',
    'Retry ki limit nahi. Message mein jaankari hai hi nahi, aur code 20 baar pooch kar paisa jala raha hai.',
    'Schema mein minimum: 1 seedha API ko bheja. Claude ka API ye niyam nahi leta, 400 error aata hai. Ye jaanch apne code mein rakho.',
    'Sirf parse error log kiya. Jo galat value chup-chaap nikal gayi, uski ginti kisi ke paas nahi.',
    'AI ke jawab ko seedha SQL ya HTML mein daal diya. Schema se aaya text bhi user ka text hi maano, saaf karke use karo.',
  ],
  interview: [
    ['LLM se bharosemand JSON kaise loge?', 'Char kadam. Schema bhejunga, structured outputs ke saath, taaki shakal pakki ho. Phir stop_reason dekhunga ki jawab poora hai. Phir apne code mein value jaanchunga: stock, daam, message se milaan. Fail ho to galti bata kar ek retry, uske baad insaan.'],
    ['Structured outputs andar kaise kaam karta hai?', 'Model har kadam par agla token chunta hai. Schema se ek grammar banti hai, aur jo token use tod de woh us kadam par chun hi nahi sakte. Isliye ye prompt se alag hai: prompt vinati hai, ye rok hai. Par rok sirf shakal par hai, matlab par nahi.'],
    ['Schema hai to apni validation kyun?', 'Schema bata sakta hai ki qty integer hai, ye nahi ki customer ne 200 kaha tha ya 2000. Aur stock ya daam ke niyam sirf mera database jaanta hai. Main schema ko pehli deewar maanta hun, business check ko doosri.'],
    ['Customer ne jaankari di hi nahi to?', 'Field required rakhunga par null ki ijaazat ke saath. Warna schema hi AI ko number banane par majboor karta hai. null aaye to customer se poochunga. Field optional karne mein khatra ye hai ki AI use tab bhi chhod de jab jawab message mein ho.'],
    ['JSON mode aur structured outputs mein farq?', 'JSON mode kehta hai: jo aayega woh sahi JSON hoga. Structured outputs kehta hai: woh mere schema wala JSON hoga. Pehle mein field gayab ya naam alag ho sakta hai. Value galat hone ka khatra dono mein hai.'],
    ['Follow-up: kaise pata chalega ki extraction accha chal raha hai?', '100-200 asli message lunga, haath se sahi jawab likhunga, aur har field ki accuracy alag napunga. qty ki galti item ki spelling se mehngi hai. Live mein retry ka rate, null ka rate aur insaan ne kitne badle, ye dekhunga. Prompt ya model badle to pehle yahi test chalega.'],
  ],
  sources: [
    ['Claude: structured outputs', 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs'],
    ['Claude: structured outputs mein gadbad ho to', 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting'],
    ['Claude: schema ke niyam aur limit', 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules'],
    ['OpenAI: Structured Outputs (August 2024), 100% aur 40% wale number', 'https://openai.com/index/introducing-structured-outputs-in-the-api/'],
    ['OpenAI: Function calling (June 2023)', 'https://openai.com/index/function-calling-and-other-api-updates'],
    ['Etsy: LLM se product ki field nikalna (ZenML ka saransh, 2025)', 'https://www.zenml.io/llmops-database/llm-powered-product-attribute-extraction-from-unstructured-marketplace-data'],
    ['JSON Schema: shuruaat', 'https://json-schema.org/learn/getting-started-step-by-step'],
  ],
};
