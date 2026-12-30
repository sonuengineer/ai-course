const js = {
  name: 'JavaScript',
  starter: `// models = { small: { name, input: 0.1, output: 0.5 }, big: { name, input: 4, output: 20 } }
//          daam dollar mein, har 10 lakh token par. 1 dollar = Rs 94.
// task   = { level: 'easy' ya 'hard', inputTokens: 3000, maxTokens: 1000 }
// budget = { cap: 500, spent: 120, pending: 6 }   sab Rs mein. pending = abhi chal rahi calls
// Lautao: { model: naam ya null, cost: Rs mein zyada se zyada, note: '...' }
function planCall(task, budget, models) {
  return { model: models.small.name, cost: 0, note: 'ok' };
}
`,
  solution: `function planCall(task, budget, models) {
  const costOf = (model) =>
    ((task.inputTokens * model.input + task.maxTokens * model.output) / 1_000_000) * 94;

  const left = budget.cap - budget.spent - budget.pending;
  const choices = task.level === 'hard' ? [models.big, models.small] : [models.small];

  for (const model of choices) {
    const cost = costOf(model);
    if (cost <= left) {
      return { model: model.name, cost, note: model === choices[0] ? 'ok' : 'budget kam, chhota model' };
    }
  }
  return { model: null, cost: 0, note: 'budget khatam' };
}
`,
  tests: `
const models = { small: { name: 'claude-haiku-5-5', input: 0.1, output: 0.5 }, big: { name: 'claude-opus-5-6', input: 4, output: 20 } };
const task = (level) => ({ level, inputTokens: 3000, maxTokens: 1000 });
const rich = { cap: 500, spent: 0, pending: 0 };
const near = (a, b) => Math.abs(a - b) < 1e-6;

check('Aasan kaam chhote model ko', "level 'easy' ho to models.small.name.", () => planCall(task('easy'), rich, models).model === 'claude-haiku-5-5');
check('Mushkil kaam bade model ko', "level 'hard' ho to models.big.name.", () => { const p = planCall(task('hard'), rich, models); return p.model === 'claude-opus-5-6' && p.note === 'ok'; });
check('Kharcha Rs mein, chune hue model ke daam se', '(input x daam + maxTokens x output daam) / 10 lakh x 94. Opus par yahan 3.008 aana chahiye.', () =>
  near(planCall(task('hard'), rich, models).cost, 3.008) && near(planCall(task('easy'), rich, models).cost, 0.0752));
check('Bada model budget mein nahi: chhota lo aur batao', "cap - spent mein bada na aaye par chhota aaye, to chhota model, note 'budget kam, chhota model'. Chupke se mat badlo.", () => {
  const p = planCall(task('hard'), { cap: 500, spent: 499, pending: 0 }, models);
  return p.model === 'claude-haiku-5-5' && near(p.cost, 0.0752) && p.note === 'budget kam, chhota model';
});
check('Chal rahi calls bhi gino, aur khatam ho to mana karo', "Bacha hua = cap - spent - pending. Koi model na aaye to { model: null, cost: 0, note: 'budget khatam' }.", () => {
  const some = planCall(task('hard'), { cap: 500, spent: 490, pending: 8 }, models);
  const none = planCall(task('easy'), { cap: 500, spent: 490, pending: 9.95 }, models);
  return some.model === 'claude-haiku-5-5' && none.model === null && none.cost === 0 && none.note === 'budget khatam';
});
`,
};

const py = {
  name: 'Python',
  starter: `# models = {"small": {"name", "input": 0.1, "output": 0.5}, "big": {"name", "input": 4, "output": 20}}
#          daam dollar mein, har 10 lakh token par. 1 dollar = Rs 94.
# task   = {"level": "easy" ya "hard", "input_tokens": 3000, "max_tokens": 1000}
# budget = {"cap": 500, "spent": 120, "pending": 6}   sab Rs mein. pending = abhi chal rahi calls
# Lautao: {"model": naam ya None, "cost": Rs mein zyada se zyada, "note": "..."}
def plan_call(task, budget, models):
    return {"model": models["small"]["name"], "cost": 0, "note": "ok"}
`,
  solution: `def plan_call(task, budget, models):
    def cost_of(model):
        dollars = (
            task["input_tokens"] * model["input"] + task["max_tokens"] * model["output"]
        ) / 1_000_000
        return dollars * 94

    left = budget["cap"] - budget["spent"] - budget["pending"]
    names = ["big", "small"] if task["level"] == "hard" else ["small"]

    for name in names:
        cost = cost_of(models[name])
        if cost <= left:
            note = "ok" if name == names[0] else "budget kam, chhota model"
            return {"model": models[name]["name"], "cost": cost, "note": note}

    return {"model": None, "cost": 0, "note": "budget khatam"}
`,
  tests: `
_models = {"small": {"name": "claude-haiku-5-5", "input": 0.1, "output": 0.5}, "big": {"name": "claude-opus-5-6", "input": 4, "output": 20}}
_rich = {"cap": 500, "spent": 0, "pending": 0}

def _task(level):
    return {"level": level, "input_tokens": 3000, "max_tokens": 1000}

def _near(a, b):
    return abs(a - b) < 1e-6

check("Aasan kaam chhote model ko", 'level "easy" ho to models["small"]["name"].', lambda: plan_call(_task("easy"), _rich, _models)["model"] == "claude-haiku-5-5")

def _t2():
    p = plan_call(_task("hard"), _rich, _models)
    return p["model"] == "claude-opus-5-6" and p["note"] == "ok"
check("Mushkil kaam bade model ko", 'level "hard" ho to models["big"]["name"].', _t2)

check("Kharcha Rs mein, chune hue model ke daam se", "(input x daam + max_tokens x output daam) / 10 lakh x 94. Opus par yahan 3.008 aana chahiye.",
      lambda: _near(plan_call(_task("hard"), _rich, _models)["cost"], 3.008) and _near(plan_call(_task("easy"), _rich, _models)["cost"], 0.0752))

def _t4():
    p = plan_call(_task("hard"), {"cap": 500, "spent": 499, "pending": 0}, _models)
    return p["model"] == "claude-haiku-5-5" and _near(p["cost"], 0.0752) and p["note"] == "budget kam, chhota model"
check("Bada model budget mein nahi: chhota lo aur batao", 'cap - spent mein bada na aaye par chhota aaye, to chhota model, note "budget kam, chhota model". Chupke se mat badlo.', _t4)

def _t5():
    some = plan_call(_task("hard"), {"cap": 500, "spent": 490, "pending": 8}, _models)
    none = plan_call(_task("easy"), {"cap": 500, "spent": 490, "pending": 9.95}, _models)
    return some["model"] == "claude-haiku-5-5" and none == {"model": None, "cost": 0, "note": "budget khatam"}
check("Chal rahi calls bhi gino, aur khatam ho to mana karo", 'Bacha hua = cap - spent - pending. Koi model na aaye to {"model": None, "cost": 0, "note": "budget khatam"}.', _t5)
`,
};

export default {
  title: 'Cost and speed',
  book: true, // theory: books/ai18.js
  guess: {
    question: 'Prompt cache on kar diya. Par prompt ki pehli line mein "Abhi time: 10:42:07" hai, uske neeche lambe niyam. Bill ka kya hoga?',
    options: ['Bahut ghatega, niyam to same hain', 'Thoda sa ghatega', 'Badh jayega'],
    right: 2,
    why: 'Pehli line har baar badalti hai, to uske neeche ka sab naya mana jata hai. Aur cache mein likhna aam padhne se 1.25 guna mehnga hai. Neeche chala kar dekho.',
  },
  parts: [
    {
      title: 'Ek line ka kram',
      problem: '100 sawaal, har ek ke saath wahi niyam aur product list. Cache dono taraf on hai. Daam Sonnet 5.6 ke, sirf input, 1 dollar = Rs 94. (Token sach mein gine hain, OpenAI ke tokenizer se. Cache ka vyavhaar yahan code mein nakal kiya hai: shuru ka hissa same ho tabhi sasta.)',
      runs: [
        { id: 'timeOnTop', label: 'Time sabse upar', tone: 'bad' },
        { id: 'timeBelow', label: 'Time neeche', tone: 'good' },
      ],
      diff: `
- const cached = 'Abhi time: ' + now + '\\n' + rules;
- const fresh = question;
+ const cached = rules;                 // kabhi nahi badalta
+ const fresh = 'Abhi time: ' + now + '\\n' + question;`,
      why: 'AI ko dono baar bilkul same jaankari mili. Sirf jagah badli. Isliye cache lagane ke baad usage mein cache_read_input_tokens zaroor dekho.',
    },
    {
      title: 'Sasta model sach mein sasta hai?',
      problem: '100 quote, unme 30 mushkil. Galat quote theek karne mein insaan ka Rs 50 maana hai. (Dono model nakli hain: chhota mushkil wale mein qty galat padhta hai, bada sirf 2 mein. Ye galti ki dar maani hui hai. Daam asli hain, aur jaanch ka code sach mein chalta hai.)',
      runs: [
        { id: 'allSmall', label: 'Sab Haiku 5.5', tone: 'bad' },
        { id: 'allBig', label: 'Sab Opus 5.6', tone: 'plain' },
        { id: 'cascade', label: 'Haiku, jaanch, phir Opus', tone: 'good' },
      ],
      diff: `
- const quote = await ask('claude-haiku-5-5', message);
+ let quote = await ask('claude-haiku-5-5', message);
+ if (!looksRight(quote, message)) {
+   quote = await ask('claude-opus-5-6', message);
+ }`,
      why: 'looksRight() aam code hai: message wali qty aur quote ki qty mili ya nahi. Muft jaanch hi cascade ko fayde ka banati hai. Yahan sahi qty pehle se pata hai. Asli message se use nikalna khud mushkil ho sakta hai, tab customer se form mein qty lo. Jaanch na likh pao to seedha bada model lo.',
    },
    {
      title: 'Ek ke baad ek, ya saath',
      problem: 'Quote se pehle teen cheez chahiye: stock, daam, delivery. Koi kisi par nirbhar nahi. (Teeno nakli hain, 120, 150 aur 200 ms rukte hain. Time sach mein naapa hai.)',
      runs: [
        { id: 'oneByOne', label: 'Ek ke baad ek', tone: 'bad' },
        { id: 'together', label: 'Teeno saath', tone: 'good' },
      ],
      diff: `
- const stock = await getStock();
- const price = await getPrice();
- const delivery = await getDelivery();
+ const [stock, price, delivery] =
+   await Promise.all([getStock(), getPrice(), getDelivery()]);`,
      why: 'Ab poora time sabse dheeme wale jitna hai. Kharcha utna hi raha. Isse aur tez karna ho to sirf delivery ko dekho, baaki do ko chhedne se kuch nahi hoga.',
    },
  ],
  practice: {
    task: 'planCall() poora karo: kaam ke hisaab se model chuno, par dukaan ke mahine ke budget ke andar. Abhi ye hamesha chhota model deta hai aur kharcha 0 batata hai. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'Chhota model lagaya, bill ghata, par galat quote badhe. Kisi ne insaan ka time gina hi nahi.',
    'Jawab cache kiya: "haan, 200 bottle hain". Stock khatam ho gaya, cache ne nahi suna.',
    '20 same request ek saath bheji. Cache tab tak bana hi nahi tha, sabne poora daam diya.',
    'Budget sirf spent se check kiya. 10 request ek saath aayi, sabko "haan" mila. Asli code mein jagah rokna ek hi atomic UPDATE mein karo.',
    'Haiku 5.5 par 1 lakh token se bade prompt ka daam zyada hai. Practice ke code mein ek hi daam maana hai.',
  ],
  interview: [
    ['AI feature ka kharcha kaise naapoge?', 'Per call nahi, per sahi poora kaam. Usme retry, bade model ki doosri koshish aur galti theek karne ka insaani time bhi jodta hun. Har call ka usage trace id, tenant aur feature ke saath save karta hun. Tab dikhta hai ki sasta model sach mein sasta hai ya nahi.'],
    ['Prompt cache laga diya, bill nahi ghata. Kya dekhoge?', 'usage mein cache_read_input_tokens. Zero hai to shuru ka hissa badal raha hai: time, naam, tools ka kram. Un sabko breakpoint ke neeche bhejunga. Phir dekhunga prompt minimum se bada hai ya nahi, request 5 minute ke andar aati hain ya nahi, aur kahin sab parallel to nahi ja rahi.'],
    ['Chhota aur bada model kaise baantoge?', 'Pehle kaam ke naam se, seedha if-else: classify chhota, lamba quote bada. Phir cascade: chhota try kare, code jaanche, fail ho to bada. Ye tabhi fayde ka hai jab jaanch sasti ho aur zyada tar kaam chhote par pass ho jaye. Nuksaan: mushkil kaam mein do call, to p95 badhta hai.'],
    ['Jawab 12 second mein aata hai. Tez kaise karoge?', 'Pehle todunga: kitni call, pehla shabd kab, kitna output, tool mein kitna. Phir jo bada ho: alag tool saath chalao, output chhota, streaming taaki customer ko turant kuch dikhe, cache, aur aakhir mein chhota model. Average nahi, p95 naapunga, aur quality ka test saath chalega.'],
    ['Response cache kab khatarnak hai?', 'Jab jawab badalta ho ya kisi ek ka ho: stock, daam, order. Milte-julte sawaal wala semantic cache aur bhi, kyunki "logo ke saath" aur "logo ke bina" bahut milte hain par daam alag. Main sirf FAQ jaisi cheez cache karta hun, key mein tenant, aur policy badle to cache saaf.'],
    ['Follow-up: har customer par Rs 200 mahina ki hadd kaise lagaoge?', 'Call se pehle zyada se zyada kharcha nikalta hun, max_tokens se, aur ek atomic UPDATE mein utni jagah rokta hun. Call ke baad asli usage likh kar baaki chhod deta hun. 80% par email, uske baad chhota model aur customer ko saaf likha hua, 100% par insaan ka raasta. Retry aur background job bhi usi budget mein ginta hun.'],
  ],
  sources: [
    ['Claude: aaj ke daam, cache aur batch', 'https://platform.claude.com/docs/en/about-claude/pricing'],
    ['Claude: prompt caching (kram, minimum, parallel)', 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching'],
    ['Claude: batch processing', 'https://platform.claude.com/docs/en/build-with-claude/batch-processing'],
    ['Claude: latency kam karna aur TTFT', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency'],
    ['RouteLLM paper (2024)', 'https://arxiv.org/abs/2406.18665'],
    ['GitHub Copilot: token ke hisaab se billing (2026)', 'https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/'],
    ['Anthropic: multi-agent research, 90% aur 15 guna (June 2025)', 'https://www.anthropic.com/engineering/multi-agent-research-system'],
    ['InfoQ: bank ke sawaal aur semantic cache ki galtiyan', 'https://www.infoq.com/articles/reducing-false-positives-retrieval-augmented-generation'],
  ],
};
