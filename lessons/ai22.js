const js = {
  name: 'JavaScript',
  starter: `// plan = {
//   docs: 50000, tokensPerDoc: 5000, chunkSize: 500, overlap: 50,
//   dims: 1536,                              // ek vector mein kitne number
//   questions: 220000,                       // mahine ke sawaal
//   inputTokens: 5000, outputTokens: 500,    // har sawaal ke
// }
// price = { input: 2, output: 10 }           (dollar, 10 lakh token par)
function estimate(plan, price) {
  const chunks = (plan.docs * plan.tokensPerDoc) / plan.chunkSize;
  const storageGB = (chunks * plan.dims) / 1e9;
  const tokens = plan.inputTokens + plan.outputTokens;
  const monthlyCost = (plan.questions * tokens * price.input) / 1_000_000;
  return { chunks, storageGB, monthlyCost };
}
`,
  solution: `function estimate(plan, price) {
  const step = plan.chunkSize - plan.overlap;
  const perDoc = Math.max(1, Math.ceil((plan.tokensPerDoc - plan.overlap) / step));
  const chunks = plan.docs * perDoc;

  const bytesPerVector = 4 * plan.dims + 8;
  const storageGB = (chunks * bytesPerVector) / 1e9;

  const perQuestion = plan.inputTokens * price.input + plan.outputTokens * price.output;
  const monthlyCost = (plan.questions * perQuestion) / 1_000_000;

  return { chunks, storageGB, monthlyCost };
}
`,
  tests: `
const price = { input: 2, output: 10 };
const plan = (extra = {}) => ({ docs: 100, tokensPerDoc: 1000, chunkSize: 500, overlap: 0, dims: 1536, questions: 1000, inputTokens: 5000, outputTokens: 500, ...extra });
const near = (a, b) => Math.abs(a - b) < 1e-6;

check('100 document, 1,000 token, 500 ke tukde: 200', 'Har document ke 2 tukde.', () => estimate(plan(), price).chunks === 200);
check('Aakhri chhota tukda bhi gino', '1,001 token ke 3 tukde bante hain. Har document ke tukde Math.ceil se nikalo, phir docs se guna.', () => estimate(plan({ tokensPerDoc: 1001 }), price).chunks === 300);
check('Vector ki storage', 'Ek vector = 4 x dims + 8 byte. Phir tukdon se guna, 1e9 se bhaag.', () => near(estimate(plan({ docs: 500000 }), price).storageGB, 6.152));
check('Input aur output ka alag daam', 'Ek sawaal = input x input daam + output x output daam. 2,20,000 sawaal ka 3,300 dollar.', () => near(estimate(plan({ questions: 220000 }), price).monthlyCost, 3300));
check('Overlap jodo, aur chhota document bhi 1 tukda', 'step = chunkSize - overlap. Tukde = ceil((token - overlap) / step), kam se kam 1. 50,000 document ka jawab 5,50,000.', () =>
  estimate(plan({ docs: 50000, tokensPerDoc: 5000, overlap: 50 }), price).chunks === 550000 && estimate(plan({ docs: 7, tokensPerDoc: 30, overlap: 50 }), price).chunks === 7);
`,
};

const py = {
  name: 'Python',
  starter: `# plan = {
#   "docs": 50000, "tokens_per_doc": 5000, "chunk_size": 500, "overlap": 50,
#   "dims": 1536,                                # ek vector mein kitne number
#   "questions": 220000,                         # mahine ke sawaal
#   "input_tokens": 5000, "output_tokens": 500,  # har sawaal ke
# }
# price = {"input": 2, "output": 10}             (dollar, 10 lakh token par)
def estimate(plan, price):
    chunks = plan["docs"] * plan["tokens_per_doc"] / plan["chunk_size"]
    storage_gb = chunks * plan["dims"] / 1e9
    tokens = plan["input_tokens"] + plan["output_tokens"]
    monthly_cost = plan["questions"] * tokens * price["input"] / 1_000_000
    return {"chunks": chunks, "storage_gb": storage_gb, "monthly_cost": monthly_cost}
`,
  solution: `import math

def estimate(plan, price):
    step = plan["chunk_size"] - plan["overlap"]
    per_doc = max(1, math.ceil((plan["tokens_per_doc"] - plan["overlap"]) / step))
    chunks = plan["docs"] * per_doc

    bytes_per_vector = 4 * plan["dims"] + 8
    storage_gb = chunks * bytes_per_vector / 1e9

    per_question = plan["input_tokens"] * price["input"] + plan["output_tokens"] * price["output"]
    monthly_cost = plan["questions"] * per_question / 1_000_000

    return {"chunks": chunks, "storage_gb": storage_gb, "monthly_cost": monthly_cost}
`,
  tests: `
_price = {"input": 2, "output": 10}

def _plan(**extra):
    base = {"docs": 100, "tokens_per_doc": 1000, "chunk_size": 500, "overlap": 0, "dims": 1536, "questions": 1000, "input_tokens": 5000, "output_tokens": 500}
    return {**base, **extra}

def _near(a, b):
    return abs(a - b) < 1e-6

check("100 document, 1,000 token, 500 ke tukde: 200", "Har document ke 2 tukde.", lambda: estimate(_plan(), _price)["chunks"] == 200)
check("Aakhri chhota tukda bhi gino", "1,001 token ke 3 tukde bante hain. Har document ke tukde math.ceil se nikalo, phir docs se guna.", lambda: estimate(_plan(tokens_per_doc=1001), _price)["chunks"] == 300)
check("Vector ki storage", "Ek vector = 4 x dims + 8 byte. Phir tukdon se guna, 1e9 se bhaag.", lambda: _near(estimate(_plan(docs=500000), _price)["storage_gb"], 6.152))
check("Input aur output ka alag daam", "Ek sawaal = input x input daam + output x output daam. 2,20,000 sawaal ka 3,300 dollar.", lambda: _near(estimate(_plan(questions=220000), _price)["monthly_cost"], 3300))
check("Overlap jodo, aur chhota document bhi 1 tukda", "step = chunk_size - overlap. Tukde = ceil((token - overlap) / step), kam se kam 1. 50,000 document ka jawab 5,50,000.",
      lambda: estimate(_plan(docs=50000, tokens_per_doc=5000, overlap=50), _price)["chunks"] == 550000 and estimate(_plan(docs=7, tokens_per_doc=30, overlap=50), _price)["chunks"] == 7)
`,
};

export default {
  title: 'RAG design in 45 minutes',
  book: true, // theory: books/ai22.js
  guess: {
    question: '50,000 documents ka embedding (ek baar) aur 2,000 logon ke ek mahine ke jawab. Kharcha kiska zyada?',
    options: ['Embedding ka, documents bahut hain', 'Lagbhag barabar', 'Jawab ka, sainkdon guna'],
    right: 2,
    why: 'Hamare hisaab mein embedding 5.5 dollar, jawab 3,300 dollar mahina. 600 guna. Neeche hisaab chala kar dekho.',
  },
  parts: [
    {
      title: 'Permission: search ke baad ya andar',
      problem: 'Sales ka Ravi poochta hai: "Diwali bonus kab milega?" Upar ke 3 tukde AI ko jaate hain. (Search yahan simple shabd ki ginti hai aur AI nahi hai. Filter ka code asli hai.)',
      runs: [
        { id: 'filterAfter', label: 'Pehle top 3, phir filter', tone: 'bad' },
        { id: 'filterBefore', label: 'Pehle filter, phir top 3', tone: 'good' },
      ],
      diff: `
- const found = search(chunks, question, 3);
- const allowed = found.filter((c) => canSee(user, c));
+ const mine = chunks.filter((c) => canSee(user, c));
+ const allowed = search(mine, question, 3);`,
      why: 'Baad mein filter karne se leak nahi hua, par sahi jawab bhi kho gaya. Asli database mein ye filter SQL ke WHERE mein hota hai, 5 lakh tukde code mein nahi laate.',
    },
    {
      title: 'Permission purani ho gayi',
      problem: 'Salary sheet raat ko galti se sabke liye khuli thi, tab index bana. Subah 10 baje Drive mein theek kar di. Ravi 11 baje poochta hai.',
      runs: [
        { id: 'oldPermission', label: 'Sirf index par bharosa', tone: 'bad' },
        { id: 'freshPermission', label: 'Bhejne se pehle Drive se poocha', tone: 'good' },
      ],
      diff: `
  let found = search(index, question, user.groups);
+ found = found.filter((c) => drive.canSee(user, c.doc));
  return askAI(question, found);`,
      why: 'Index mein permission ki copy hai, aur copy purani ho sakti hai. Sirf chune hue 8 tukde dobara poochne hain, isliye thodi si der mein bada khatra khatam.',
    },
    {
      title: 'Kaunsa andaza bill hilata hai',
      problem: 'Interviewer poochega: "Ye number kitna pakka hai?" Ek-ek cheez badal kar dekho. (Sonnet 5.6 aur Haiku 5.5 ke December 2026 ke daam, 1 dollar = Rs 94 maan kar.)',
      runs: [{ id: 'whatMoves', label: 'Hisaab chalao', tone: 'plain' }],
      why: 'Haiku 20 guna sasta hai, par quality test kiye bina ye faisla mat bolna. Aur 4 tukde bhejne se sahi tukda chhoot bhi sakta hai.',
    },
  ],
  practice: {
    task: 'estimate() poora karo: tukde, vector ki storage (GB), aur mahine ka kharcha (dollar). 5 check pass karane hain. Ek bhasha mein kar lo, phir yahi hisaab kagaz par bina dekhe karo.',
    languages: { js, py },
  },
  fails: [
    'Hisaab kiya, par usse koi faisla nahi nikala. "3.38 GB" ke baad bolo: "isliye ek Postgres kaafi hai".',
    'user ke groups browser ya AI se le liye. Koi bhi "hr" likh kar bhej dega. Groups login se, server par.',
    'Document delete hua, tukde index mein reh gaye. AI us document ka jawab deta rehta hai jo ab hai hi nahi.',
    'Har cheez ka box bana diya: 3 database, 2 cache, 5 service. 2 sawaal har second ke liye itna nahi chahiye.',
    'Yahan ke number maane hue hain. Asli company mein 100 document ki lambai aur ek hafte ke sawaal naap kar hisaab dobara karo.',
  ],
  interview: [
    ['Alag vector database kyun nahi liya?', 'Hisaab se 5.5 lakh tukde aur lagbhag 10 GB hai, jo ek Postgres aaram se sambhalta hai. Fayda ye ki tukda, permission aur document ek hi transaction mein badalte hain, aur team Postgres pehle se jaanti hai. Trade-off: karodon vector ya bahut zyada search par alag vector database behtar ho sakta hai. Main ek function ke peeche search rakhunga, taaki baad mein badalna aasan ho. Kab badlunga: jab naapi hui search dheemi ho, shauk se nahi.'],
    ['Permission har document par hai. Search mein kaise lagaoge?', 'Har tukde ke saath allowed_groups rakhta hun. User ke groups login se aate hain. Search ki query mein hi filter lagta hai, taaki top 8 sab uske apne hon. Baad mein filter karunga to saare hat sakte hain aur jawab kho jayega. Phir chune hue 8 ko asli system se dobara poochta hun, kyunki index ki copy purani ho sakti hai. Trade-off: do check, thodi si zyada der, par salary sheet leak hone se sasta.'],
    ['Document badla to assistant ko kab pata chalega?', 'Source system se webhook aaye to turant job, aur webhook chhoot jaye to har 15 minute mein badle hue documents ki jaanch. Worker hash milata hai, same ho to kuch nahi. Badla ho to naye tukde bana kar ek transaction mein purane se badalta hun. Delete aur permission ke badlaav sabse aage ki queue mein, kyunki unka der se hona leak hai. Trade-off: 15 minute se tez chahiye to zyada call aur zyada kharcha.'],
    ['Jawab galat aane ki shikayat aayi. Kahan se shuru karoge?', 'Trace kholunga: sawaal, kaunse tukde mile, AI ko kya gaya, kya likha. Sahi tukda mila hi nahi, to search ki galti: tukda, hybrid ya filter. Mila tha par AI ne galat padha, to prompt ya model. Document hi purana tha, to uske maalik ko batana. Phir us sawaal ko test set mein jodta hun. Zyada tar log seedha prompt badalte hain, jabki aksar galti search mein hoti hai. Ye main pehle naap kar hi bolunga.'],
    ['100 guna documents ho jayein to kya tootega?', '5.5 crore tukde, vector akele 338 GB. Ek server ki memory mein index mushkil hoga. Pehle vector chhote karunga: pgvector ka halfvec har number ko 4 ki jagah 2 byte mein rakhta hai, to lagbhag aadha. Phir data ko department ya saal se baantunga, kyunki zyada tar log apne department mein hi dhundhte hain. Tab alag vector database bhi sochunga. Trade-off: vector chhote karne se search thodi kamzor ho sakti hai, test set par dekhna padega. Bill utna nahi badhega, kyunki AI ko phir bhi 8 hi tukde jaate hain.'],
    ['Kharcha aadha karna hai. Kya karoge?', 'Pehle dekhunga paisa kahan hai: input 1 cent, output aadha cent. Pehla kadam, 8 ki jagah 4-5 tukde, par test set par dekh kar. Doosra, chhota jawab. Teesra, aasan sawaal chhote model ko, jaise "leave kitni milti hai". Niyam wala hissa har baar same hai to cache bhi. Trade-off: har kadam quality ko chhoo sakta hai, isliye ek-ek karke, har baar naap kar. Sab ek saath badla to pata nahi chalega ki kisne bigaada.'],
    ['Follow-up: do din mein pehla version chahiye to?', 'Sirf woh documents jo sabke liye khule hain, jaise policy aur handbook. Isse permission ka sabse bada khatra hi hat jata hai. Ek Postgres, simple search, source ke saath jawab, aur 30 sawaal ka test. Jo nahi hai woh saaf bataunga: private document, scan ki PDF, ginti wale sawaal. Trade-off: kam kaam ka hai, par surakshit hai, aur asli sawaal ikattha hone lagte hain. Agla version unhi se tay hoga.'],
  ],
  sources: [
    ['pgvector: vector ki storage, filter, iterative scan', 'https://github.com/pgvector/pgvector'],
    ['pgvector 0.8.7: filter baad mein lagta hai (4 row wala example)', 'https://github.com/pgvector/pgvector/tree/v0.8.7#filtering'],
    ['OpenAI: text-embedding-3-small ka daam', 'https://developers.openai.com/api/docs/models/text-embedding-3-small'],
    ['OpenAI: embedding ki lambai (1536)', 'https://platform.openai.com/docs/guides/embeddings'],
    ['Claude: aaj ke daam', 'https://platform.claude.com/docs/en/about-claude/pricing'],
    ['Anthropic: Contextual Retrieval, aur RAG kab nahi chahiye', 'https://www.anthropic.com/news/contextual-retrieval'],
    ['Microsoft 365 Copilot: permission kaise chalti hai', 'https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy'],
    ['Glean: connector permission kaise laate hain', 'https://docs.glean.com/connectors/about'],
    ['Glean: Notion mein permission ki seema', 'https://docs.glean.com/connectors/native/notion/about'],
    ['RAG ka paper (2020)', 'https://arxiv.org/abs/2005.11401'],
  ],
};
