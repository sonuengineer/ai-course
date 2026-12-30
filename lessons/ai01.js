const js = {
  name: 'JavaScript',
  starter: `// response aisa dikhta hai:
// { content: [{ type: 'text', text: 'Rs 56,000' }],
//   stop_reason: 'end_turn',
//   usage: { input_tokens: 3000, output_tokens: 400 } }
// price = { input: 2, output: 10, cacheRead: 0.1 }   (dollar, har 10 lakh token par)
function readReply(response, price) {
  const { usage } = response;
  return {
    text: response.content[0].text,
    cost: ((usage.input_tokens + usage.output_tokens) * price.input) / 1_000_000,
    ok: true,
  };
}
`,
  solution: `function readReply(response, price) {
  const { usage } = response;

  const text = response.content
    .filter((block) => block.type === 'text')
    .map((block) => block.text)
    .join('');

  const cost = (
    usage.input_tokens * price.input +
    usage.output_tokens * price.output +
    (usage.cache_read_input_tokens ?? 0) * price.cacheRead
  ) / 1_000_000;

  return { text, cost, ok: response.stop_reason === 'end_turn' };
}
`,
  tests: `
const price = { input: 2, output: 10, cacheRead: 0.1 };
const reply = (extra = {}) => ({ content: [{ type: 'text', text: 'Rs 56,000' }], stop_reason: 'end_turn', usage: { input_tokens: 3000, output_tokens: 400 }, ...extra });
const near = (a, b) => Math.abs(a - b) < 1e-9;

check('Seedha jawab ka text nikalo', 'text mein "Rs 56,000" aana chahiye.', () => { const r = readReply(reply(), price); return r.text === 'Rs 56,000' && r.ok === true; });
check('Output ka daam alag jodo', '3000 input x 2 + 400 output x 10, phir 10 lakh se bhaag. Jawab 0.01 dollar.', () => near(readReply(reply(), price).cost, 0.01));
check('Pehla block text na ho to bhi chalo', "content mein se sirf type 'text' wale block chuno aur jodo.", () =>
  readReply(reply({ content: [{ type: 'thinking', thinking: '' }, { type: 'text', text: 'Total ' }, { type: 'text', text: 'Rs 56,000' }] }), price).text === 'Total Rs 56,000');
check('Adha ya mana kiya jawab: ok false', "ok tabhi true jab stop_reason 'end_turn' ho.", () =>
  readReply(reply({ stop_reason: 'max_tokens' }), price).ok === false && readReply(reply({ stop_reason: 'refusal', content: [] }), price).ok === false);
check('Cache se padhe token ka sasta daam jodo', 'usage.cache_read_input_tokens x price.cacheRead. Ye field na ho to 0 maano.', () =>
  near(readReply(reply({ usage: { input_tokens: 1000, output_tokens: 400, cache_read_input_tokens: 20000 } }), price).cost, 0.008));
`,
};

const py = {
  name: 'Python',
  starter: `# response aisa dikhta hai:
# {"content": [{"type": "text", "text": "Rs 56,000"}],
#  "stop_reason": "end_turn",
#  "usage": {"input_tokens": 3000, "output_tokens": 400}}
# price = {"input": 2, "output": 10, "cache_read": 0.1}   (dollar, har 10 lakh token par)
def read_reply(response, price):
    usage = response["usage"]
    return {
        "text": response["content"][0]["text"],
        "cost": (usage["input_tokens"] + usage["output_tokens"]) * price["input"] / 1_000_000,
        "ok": True,
    }
`,
  solution: `def read_reply(response, price):
    usage = response["usage"]

    text = "".join(
        block["text"] for block in response["content"] if block["type"] == "text"
    )

    cost = (
        usage["input_tokens"] * price["input"]
        + usage["output_tokens"] * price["output"]
        + usage.get("cache_read_input_tokens", 0) * price["cache_read"]
    ) / 1_000_000

    return {"text": text, "cost": cost, "ok": response["stop_reason"] == "end_turn"}
`,
  tests: `
_price = {"input": 2, "output": 10, "cache_read": 0.1}

def _reply(**extra):
    base = {"content": [{"type": "text", "text": "Rs 56,000"}], "stop_reason": "end_turn", "usage": {"input_tokens": 3000, "output_tokens": 400}}
    return {**base, **extra}

def _near(a, b):
    return abs(a - b) < 1e-9

def _t1():
    r = read_reply(_reply(), _price)
    return r["text"] == "Rs 56,000" and r["ok"] is True
check("Seedha jawab ka text nikalo", 'text mein "Rs 56,000" aana chahiye.', _t1)

check("Output ka daam alag jodo", "3000 input x 2 + 400 output x 10, phir 10 lakh se bhaag. Jawab 0.01 dollar.", lambda: _near(read_reply(_reply(), _price)["cost"], 0.01))

def _t3():
    blocks = [{"type": "thinking", "thinking": ""}, {"type": "text", "text": "Total "}, {"type": "text", "text": "Rs 56,000"}]
    return read_reply(_reply(content=blocks), _price)["text"] == "Total Rs 56,000"
check("Pehla block text na ho to bhi chalo", 'content mein se sirf type "text" wale block chuno aur jodo.', _t3)

def _t4():
    return read_reply(_reply(stop_reason="max_tokens"), _price)["ok"] is False and read_reply(_reply(stop_reason="refusal", content=[]), _price)["ok"] is False
check("Adha ya mana kiya jawab: ok False", 'ok tabhi True jab stop_reason "end_turn" ho.', _t4)

def _t5():
    usage = {"input_tokens": 1000, "output_tokens": 400, "cache_read_input_tokens": 20000}
    return _near(read_reply(_reply(usage=usage), _price)["cost"], 0.008)
check("Cache se padhe token ka sasta daam jodo", 'usage.get("cache_read_input_tokens", 0) x price["cache_read"]', _t5)
`,
};

export default {
  title: 'LLM API call and cost',
  book: true, // theory: books/ai01.js
  guess: {
    question: 'Har sawaal ke saath 500 product ki poori list bhej rahe ho. Sirf kaam ke 5 product bhejo to input ka bill kitna kam hoga?',
    options: ['Lagbhag aadha', 'Lagbhag 10 guna kam', '80 guna se bhi kam'],
    right: 2,
    why: 'Input ka bill bheje gaye token se seedha judta hai, aur poori list har sawaal ke saath dobara jaati hai. Neeche chala kar dekho.',
  },
  parts: [
    {
      title: 'Adha jawab pakadna',
      problem: 'Jawab ki limit chhoti rakhi hai. Quote theek daam ke beech mein kat jata hai. (AI yahan nakli hai, token ki ginti asli hai.)',
      runs: [
        { id: 'cutBlind', label: 'Jaisa aaya, bhej diya', tone: 'bad' },
        { id: 'cutChecked', label: 'stop_reason dekha', tone: 'good' },
      ],
      diff: `
  let reply = await ask(messages, { max_tokens: 18 });
+ if (reply.stop_reason === 'max_tokens') {
+   reply = await ask(messages, { max_tokens: 500 });
+ }`,
      why: 'Kata hua jawab error nahi deta, status 200 hi aata hai. "Total Rs 56" ko customer 56 rupaye hi padhega.',
    },
    {
      title: 'Kam bhejo, kam bharo',
      problem: 'Mahine ke 10,000 sawaal. Daam: Claude Sonnet 5.6, input ke 10 lakh token par 2 dollar, 1 dollar = Rs 94 maan kar.',
      runs: [
        { id: 'sendAll', label: 'Saare 500 product bheje', tone: 'bad' },
        { id: 'sendFew', label: 'Kaam ke 5 product bheje', tone: 'good' },
      ],
      diff: `
- const products = await db.allProducts();
+ const products = await db.findProducts('steel bottle', { limit: 5 });
  const prompt = products.join('\\n') + question;`,
      why: 'Sahi 5 product dhundhna hi agla bada topic hai: search aur RAG (lesson 5 se 8).',
    },
    {
      title: 'Wahi baat, alag bhasha',
      problem: 'Ek hi line teen bhashaon mein: "Diwali se pehle logo ke saath 200 steel bottle chahiye."',
      runs: [{ id: 'languages', label: 'Token gino', tone: 'plain' }],
      why: 'Ye OpenAI ke teen purane-naye tokenizer hain. Hindi 78 token se 18 par aa gayi. Isliye "Hindi hamesha mehngi hai" ab aankh band karke mat bolo: apne model par gino.',
    },
  ],
  practice: {
    task: 'readReply() poora karo: jawab ka text, kharcha, aur ye ki jawab bharose layak hai ya nahi. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'API key React code mein daal di. Browser mein jo gaya, woh sab dekh sakte hain. VITE_ se shuru hone wali env bhi browser mein pahunch jaati hai.',
    'content[0].text likha. Naye model pehle "thinking" block bhej sakte hain, tab yahan undefined milta hai.',
    'max_tokens bahut chhota rakha. Sochne wale token bhi isi mein ginte hain, to kabhi jawab aata hi nahi, bill phir bhi aata hai.',
    'Kharche ki limit nahi lagayi. Ek bot ya ek galat loop raat bhar mein bada bill bana sakta hai.',
    'Yahan token OpenAI ke tokenizer se gine hain. Claude ke liye uska apna count_tokens use karo, ginti alag aati hai.',
  ],
  interview: [
    ['Token kya hai, aur kharcha kaise nikaloge?', 'Token text ka tukda hai, model isi mein padhta aur likhta hai. Kharcha = input token x input daam + output token x output daam. Output aksar kai guna mehnga hota hai. Asli ginti har response ke usage mein aati hai, main use database mein save karta hun.'],
    ['AI ka bill achanak 5 guna ho gaya. Kya karoge?', 'Pehle usage log dekhunga: request badhi, ya har request ke token? Input badha to lambi history ya poora data bhejna dekhunga. Output badha to lambe jawab. Phir: kam context, cache, chhota model aasan kaam par, aur har user par limit.'],
    ['LLM ko pichhli baat kaise yaad rehti hai?', 'Nahi rehti. API stateless hai, hum har baar purani baatcheet bhejte hain. Isliye lambi chat mehngi hoti jaati hai. Kuch API history apne paas rakhne ki suvidha deti hain, par model tab bhi use dobara padhta hai.'],
    ['Context window 10 lakh token hai, to sab kuch kyun na bhej dein?', 'Teen wajah: har sawaal par paisa, jawab mein der, aur kaam ki baat bheed mein chhoot sakti hai. "Lost in the Middle" paper ne dikhaya ki beech mein rakhi jaankari models kam pakadte the. Kaam ka hissa chun kar bhejna behtar hai.'],
    ['Temperature kya hai?', 'Jawab mein kitni vividhta ho, uski setting. Kam matlab lagbhag same jawab, zyada matlab alag-alag. 0 par bhi har baar bilkul same hone ki guarantee nahi. Aur ye har model mein nahi: Claude ke naye model ise lete hi nahi.'],
    ['Follow-up: kaunsa model chunoge?', 'Pehle 20 asli sawaal ka test set. Usme jo sabse sasta model quality par khara utre, woh. Kharcha per request nahi, per poora kaam dekhunga: sasta model 3 baar try kare to sasta nahi raha.'],
  ],
  sources: [
    ['Claude: aaj ke daam', 'https://platform.claude.com/docs/en/about-claude/pricing'],
    ['Claude: prompt caching ke niyam', 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching'],
    ['OpenAI: aaj ke daam', 'https://openai.com/api/pricing/'],
    ['OpenAI: gpt-3.5-turbo, 10 guna sasta (March 2023)', 'https://openai.com/index/introducing-chatgpt-and-whisper-apis/'],
    ['Epoch AI: LLM ke daam kitni tezi se gire (2025)', 'https://epoch.ai/data-insights/llm-inference-price-trends'],
    ['Cursor: pricing par maafi aur refund (July 2025)', 'https://cursor.com/blog/june-2025-pricing'],
    ['Notion aur prompt caching (Claude ka customer page)', 'https://claude.com/customers/notion'],
    ['Lost in the Middle (2023 paper)', 'https://arxiv.org/abs/2307.03172'],
  ],
};
