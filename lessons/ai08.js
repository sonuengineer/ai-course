const js = {
  name: 'JavaScript',
  starter: `const FALLBACK = 'Mujhe pakka nahi pata. Team ko bhej raha hun.';

// answer  = { text: 'Rs 280 har ek', citations: [{ id: 'rate-card', quote: 'Rs 280 har ek' }] }
// sources = [{ id: 'rate-card', text: '200 ya zyada par Rs 280 har ek.' }, ...]   (jo AI ko diye the)
// Har citation sahi ho to answer.text lautao, warna FALLBACK
function safeAnswer(answer, sources) {
  return answer.text;
}
`,
  solution: `const FALLBACK = 'Mujhe pakka nahi pata. Team ko bhej raha hun.';

// Bade-chhote akshar aur extra space ka farq hata do
const clean = (text) => text.toLowerCase().replace(/\\s+/g, ' ').trim();

function safeAnswer(answer, sources) {
  const citations = answer.citations ?? [];
  if (citations.length === 0) return FALLBACK;

  const allReal = citations.every(({ id, quote }) => {
    const source = sources.find((s) => s.id === id);
    const wanted = clean(quote ?? '');
    // ''.includes wala jaal: khaali quote har text mein "mil" jata hai
    return Boolean(source) && wanted !== '' && clean(source.text).includes(wanted);
  });

  return allReal ? answer.text : FALLBACK;
}
`,
  tests: `
const NO = 'Mujhe pakka nahi pata. Team ko bhej raha hun.';
const sources = [
  { id: 'rate-card', text: 'Steel bottle 750 ml: 200 ya zyada par Rs 280 har ek.' },
  { id: 'delivery', text: 'Bharat mein delivery\\n10 din mein.' },
];
const ask = (...citations) => safeAnswer({ text: 'JAWAB', citations }, sources);

check('Sahi source, sahi quote', 'Sab theek ho to answer.text lautao.', () => ask({ id: 'rate-card', quote: 'Rs 280 har ek' }) === 'JAWAB');
check('Aisa source jo hai hi nahi', 'sources.find(...) se id dhundho. Na mile to FALLBACK.', () => ask({ id: 'discount-policy', quote: 'Rs 280 har ek' }) === NO);
check('Manghadant quote', "Quote us id wale source ke text mein hona chahiye, kisi doosre mein nahi. Ek bhi citation galat ho to poora jawab roko (every).", () =>
  ask({ id: 'rate-card', quote: 'Rs 250 har ek' }) === NO && ask({ id: 'delivery', quote: 'Rs 280 har ek' }) === NO &&
  ask({ id: 'rate-card', quote: 'Rs 280 har ek' }, { id: 'rate-card', quote: 'logo muft' }) === NO);
check('Citation nahi, ya quote khaali', "Khaali list par every() true deta hai, aur 'abc'.includes('') bhi true. Dono ko alag se FALLBACK do.", () =>
  ask() === NO && ask({ id: 'rate-card', quote: '' }) === NO && ask({ id: 'rate-card', quote: '   ' }) === NO && safeAnswer({ text: 'JAWAB' }, sources) === NO);
check('Space aur bade akshar maaf, badla hua number nahi', 'Milane se pehle dono text saaf karo: toLowerCase() aur replace(/\\\\s+/g, " "). Isse zyada dheel nahi.', () =>
  ask({ id: 'delivery', quote: 'bharat mein  Delivery 10 din' }) === 'JAWAB' && ask({ id: 'delivery', quote: 'bharat mein delivery 7 din' }) === NO);
`,
};

const py = {
  name: 'Python',
  starter: `FALLBACK = "Mujhe pakka nahi pata. Team ko bhej raha hun."

# answer  = {"text": "Rs 280 har ek", "citations": [{"id": "rate-card", "quote": "Rs 280 har ek"}]}
# sources = [{"id": "rate-card", "text": "200 ya zyada par Rs 280 har ek."}, ...]   (jo AI ko diye the)
# Har citation sahi ho to answer["text"] lautao, warna FALLBACK
def safe_answer(answer, sources):
    return answer["text"]
`,
  solution: `FALLBACK = "Mujhe pakka nahi pata. Team ko bhej raha hun."

# Bade-chhote akshar aur extra space ka farq hata do
def clean(text):
    return " ".join(text.lower().split())

def safe_answer(answer, sources):
    citations = answer.get("citations") or []
    if not citations:
        return FALLBACK

    texts = {s["id"]: clean(s["text"]) for s in sources}
    for citation in citations:
        quote = clean(citation.get("quote") or "")
        # Khaali quote har text mein "mil" jata hai, isliye alag se roko
        if citation["id"] not in texts or not quote or quote not in texts[citation["id"]]:
            return FALLBACK

    return answer["text"]
`,
  tests: `
_NO = "Mujhe pakka nahi pata. Team ko bhej raha hun."
_sources = [
    {"id": "rate-card", "text": "Steel bottle 750 ml: 200 ya zyada par Rs 280 har ek."},
    {"id": "delivery", "text": "Bharat mein delivery\\n10 din mein."},
]

def _ask(*pairs):
    citations = [{"id": id, "quote": quote} for id, quote in pairs]
    return safe_answer({"text": "JAWAB", "citations": citations}, _sources)

check("Sahi source, sahi quote", 'Sab theek ho to answer["text"] lautao.', lambda: _ask(("rate-card", "Rs 280 har ek")) == "JAWAB")
check("Aisa source jo hai hi nahi", "sources mein id dhundho. Na mile to FALLBACK.", lambda: _ask(("discount-policy", "Rs 280 har ek")) == _NO)
check("Manghadant quote", "Quote us id wale source ke text mein hona chahiye, kisi doosre mein nahi. Ek bhi citation galat ho to poora jawab roko.",
      lambda: _ask(("rate-card", "Rs 250 har ek")) == _NO and _ask(("delivery", "Rs 280 har ek")) == _NO
      and _ask(("rate-card", "Rs 280 har ek"), ("rate-card", "logo muft")) == _NO)
check("Citation nahi, ya quote khaali", 'Khaali list par all() True deta hai, aur "" in "abc" bhi True. Dono ko alag se FALLBACK do.',
      lambda: _ask() == _NO and _ask(("rate-card", "")) == _NO and _ask(("rate-card", "   ")) == _NO and safe_answer({"text": "JAWAB"}, _sources) == _NO)
check("Space aur bade akshar maaf, badla hua number nahi", 'Milane se pehle dono text saaf karo: " ".join(text.lower().split()). Isse zyada dheel nahi.',
      lambda: _ask(("delivery", "bharat mein  Delivery 10 din")) == "JAWAB" and _ask(("delivery", "bharat mein delivery 7 din")) == _NO)
`,
};

export default {
  title: 'Sources and "I don\'t know"',
  book: true, // theory: books/ai08.js
  guess: {
    question: 'AI ne jawab ke saath source diya, aur code ne jaanch liya ki quote document mein shabd-shabd hai. Kya ab jawab sahi hai?',
    options: ['Haan, quote asli hai', 'Zaroori nahi', 'Haan, agar model bada ho'],
    right: 1,
    why: 'Quote asli ho sakta hai aur baat phir bhi usse na nikle. "200 par Rs 280" padh kar AI bol sakta hai "100 par bhi Rs 280". Teesre hisse mein chala kar dekho.',
  },
  parts: [
    {
      title: 'Kuch mila, par kaam ka nahi',
      problem: 'Do sawaal: ek ka jawab document mein hai, Dubai wale ka nahi. (Vector haath se likhe hain. AI nakli hai: jo tukda mile, wahi bol deta hai.)',
      runs: [
        { id: 'alwaysAnswer', label: 'Jo mila, usi se jawab', tone: 'bad' },
        { id: 'withThreshold', label: 'Score 0.90 se kam to ruko', tone: 'good' },
      ],
      diff: `
  const best = findBest(question);
+ if (best.score < 0.9) return FALLBACK;
  return askAI(question, best);`,
      why: 'Search khaali haath nahi lautti, isliye rokna aapka kaam hai. 0.90 sirf in vector ke liye theek hai. Apna number apne sawaalon par naap kar nikalo.',
    },
    {
      title: 'Source bhi manghadant ho sakta hai',
      problem: 'AI ne quote ke saath bola ki 200 bottle par 10% discount hai. Rate card mein aisi koi line nahi. (AI ka jawab pehle se likha hua hai, jaanch asli hai.)',
      runs: [
        { id: 'trustQuote', label: 'Source dekh kar maan liya', tone: 'bad' },
        { id: 'checkQuote', label: 'Code ne quote dhundha', tone: 'good' },
      ],
      diff: `
+ const real = answer.citations.length > 0 && answer.citations.every(
+   ({ id, quote }) => quote && textOf(id)?.includes(quote));
+ if (!real) return FALLBACK;
  return answer.text;`,
      why: 'Citation bhi AI ne hi likhi thi. Jaanch mein koi AI nahi lagta, sirf ek includes(). Muft hai, to hamesha lagao.',
    },
    {
      title: 'Quote sach, baat galat',
      problem: 'Rate card: "200 ya zyada par Rs 280 har ek". AI ne yahi quote diya, par bola "100 bottle par bhi Rs 280".',
      runs: [
        { id: 'onlyQuote', label: 'Sirf quote jaancha', tone: 'bad' },
        { id: 'alsoNumbers', label: 'Number bhi milaye', tone: 'good' },
      ],
      diff: `
  if (!quotesOk(answer)) return FALLBACK;
+ const quoted = answer.citations.flatMap((c) => numbersIn(c.quote));
+ if (!numbersIn(answer.text).every((n) => quoted.includes(n))) return FALLBACK;
  return answer.text;`,
      why: '100 quote mein tha hi nahi, isliye pakda gaya. Ye check simple hai: bina number wali galti nahi pakadta, aur total jaise hisaab wale sahi number ko bhi rok dega. Total tool se lao, baaki ke liye AI judge ya insaan.',
    },
  ],
  practice: {
    task: 'safeAnswer() poora karo: har source sach mein diya gaya tha aur quote usme hai, tabhi jawab bhejo. Warna "nahi pata". Abhi ye AI ki har baat maan leta hai. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'Khaali quote paas ho gaya. "abc".includes("") true deta hai, aur khaali list par every() bhi.',
    'Id poore database mein dhundhi. AI ne doosre customer ke document ka naam liya aur check ne paas kar diya. Sirf wahi sources dekho jo is sawaal par diye the.',
    'Threshold kisi blog se copy kiya. Model badla, score ka paimaana badla, aur bot sab par "nahi pata" bolne laga.',
    'Source asli tha par pichhle saal ka. Is lesson ka koi check use nahi pakadta. Document par tareekh rakho aur purane hatao.',
    '"Team ko bhej raha hun" likha, par bheja kisi ko nahi. Pehle ticket banao, uska number mile tab customer ko bolo.',
  ],
  interview: [
    ['RAG bot ko hallucinate karne se kaise rokoge?', 'Poori tarah nahi rok sakte, parat lagate hain. Pehle: search ka score kam ho to AI ko bulao hi mat. Phir prompt mein sirf sources se jawab aur "nahi pata" ki ijazat. Phir code se har citation ki id aur quote jaancho. Aakhir mein daam jaise khatarnak jawab ke number milao, aur shak ho to insaan ko do.'],
    ['Citation hai to jawab sahi hai na?', 'Nahi. Do alag sawaal hain. Ek, quote asli hai? Ye code se pakka ho jata hai, ya Claude jaisi API ke citations feature se. Do, jawab us quote se nikalta hai? Iska pakka check nahi hai. Number milana, AI judge, ya insaan. Main interview mein bhi in dono ko alag bolta hun kyunki log inhe ek samajh lete hain.'],
    ['Bot galat jawab de raha hai. Debug kaise karoge?', 'Pehle dekhunga ki sahi tukda search mein aaya tha ya nahi. Nahi aaya to chunking, filter ya hybrid search ki dikkat hai, prompt badalne se kuch nahi hoga. Aaya tha aur phir bhi galat, to prompt, model ya ulte-pulte sources. Iske liye har jawab ke saath mile hue tukde log mein rakhta hun.'],
    ['Threshold kaise tay karoge?', '20 sawaal jinka jawab hai, 20 jinka nahi. Dono ke top score dekh kar rekha kheenchunga. Galat jawab mehnga ho, jaise daam, to rekha upar. Phir live mein dekhunga ki kitne sawaal insaan ko ja rahe hain. Embedding model badla to phir se naapunga.'],
    ['Koi asli case batao jahan bot ki galti mehngi padi.', 'Air Canada. Chatbot ne chhoot ka galat niyam bataya, sahi niyam usi website par tha. 2024 mein tribunal ne company ko zimmedar maana. Do seekh: bot ki baat company ki baat hai, aur policy wale jawab source se bandhe hone chahiye, warna insaan ko do.'],
    ['Follow-up: bot har teesre sawaal par "nahi pata" bol raha hai. Ab?', 'Un sawaalon ko teen dher mein baantunga. Document hai hi nahi: likhwao. Document hai par search nahi laayi: retrieval theek karo. Laayi thi par check ne galat roka: threshold ya quote ki safai dekho. Sirf threshold neeche kar dena sabse aasan aur sabse khatarnak ilaaj hai.'],
  ],
  sources: [
    ['Claude docs: citations', 'https://platform.claude.com/docs/en/build-with-claude/citations'],
    ['Claude docs: hallucination kam karna', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'],
    ['OpenAI: model hallucinate kyun karte hain (2025)', 'https://openai.com/index/why-language-models-hallucinate/'],
    ['Sufficient Context: adhoori jaankari par kya hota hai (paper)', 'https://arxiv.org/abs/2411.06037'],
    ['Stanford: kanoon ke AI tools, 17% se 33% (paper)', 'https://arxiv.org/abs/2405.20362'],
    ['Air Canada chatbot ka faisla (CBC, 2024)', 'https://www.cbc.ca/lite/story/1.7116416'],
    ['Cursor: AI support ne policy bana di (Fortune, 2025)', 'https://fortune.com/article/customer-support-ai-cursor-went-rogue/'],
    ['DoorDash: support bot ki jaanch (ZenML ka saar)', 'https://www.zenml.io/llmops-database/rag-based-dasher-support-automation-with-llm-guardrails-and-quality-monitoring'],
    ['RAG paper (2020)', 'https://arxiv.org/abs/2005.11401'],
  ],
};
