const js = {
  name: 'JavaScript',
  starter: `// products = [{ id: 'SB-750', price: 280, stock: 350 }, ...]
// wordIds  = ['ST-08', 'SB-750']           shabd-search ka kram, sabse accha pehle
// meaningIds = ['SB-750', 'CM-11', ...]    matlab-search ka kram
// want = { maxPrice: 300, qty: 200 }       price < maxPrice, stock >= qty
// Lautana hai: sabse acche k id, jaise ['SB-750', 'ST-08']
function hybridSearch(products, wordIds, meaningIds, want, k) {
  return wordIds.slice(0, k);
}
`,
  solution: `function hybridSearch(products, wordIds, meaningIds, want, k) {
  // 1. Shart: jo id bache, sirf wahi aage jayega
  const allowed = new Set(
    products
      .filter((p) => typeof p.price === 'number' && p.price < want.maxPrice && p.stock >= want.qty)
      .map((p) => p.id)
  );

  // 2. RRF: har list mein 1 / (60 + place)
  const scores = new Map();
  for (const ids of [wordIds, meaningIds]) {
    ids.filter((id) => allowed.has(id)).forEach((id, i) => {
      scores.set(id, (scores.get(id) ?? 0) + 1 / (60 + i + 1));
    });
  }

  // 3. Bade score se chhota, upar ke k
  return [...scores].sort((a, b) => b[1] - a[1]).slice(0, k).map(([id]) => id);
}
`,
  tests: `
const item = (id, price = 100, stock = 500) => ({ id, price, stock });
const want = { maxPrice: 300, qty: 200 };
const got = (...args) => hybridSearch(...args).join();

check('Dono list ek jaisi', "Dono search ne 'A' phir 'B' diya, to wahi kram lautao.", () =>
  got([item('A'), item('B')], ['A', 'B'], ['A', 'B'], want, 5) === 'A,B');
check('RRF: dono list ka jod', 'Har list mein 1 / (60 + place), place 1 se shuru. Dono ka jod, bade se chhota. Jo sirf ek list mein hai use bhi rakho.', () =>
  got([item('ST-08'), item('SB-750'), item('CM-11')], ['ST-08', 'SB-750'], ['SB-750', 'CM-11', 'ST-08'], want, 5) === 'SB-750,ST-08,CM-11');
check('Shart theek kinaare par', 'price < maxPrice (300 bahar), stock >= qty (200 andar).', () =>
  got([item('A', 300, 500), item('B', 299, 200), item('C', 100, 199)], ['A', 'B', 'C'], ['C', 'A', 'B'], want, 5) === 'B');
check('Filter pehle, phir place aur k', 'Pehle dono list se galat id hatao, uske baad place gino aur k kaato. Baad mein filter kiya to list khaali rah jaati hai.', () => {
  const mix = [item('PB-90', 520), item('TF-40', 450), item('SB-500', 220, 90), item('SB-750', 280, 350), item('CM-11', 150)];
  return got(mix, ['PB-90', 'TF-40', 'SB-750'], ['PB-90', 'TF-40', 'SB-500', 'SB-750', 'CM-11'], want, 2) === 'SB-750,CM-11'
    && got([item('X', 900), item('Y', 900), item('A'), item('B')], ['X', 'Y', 'A', 'B'], ['B'], want, 1) === 'B';
});
check('Delete hua product aur bina daam wala', 'List mein aisa id ho jo products mein nahi, use chhod do. price null ho to bhi bahar (null < 300 JavaScript mein true hai!).', () =>
  got([item('A', null), item('B')], ['GAYAB', 'A', 'B'], ['GAYAB', 'A'], want, 5) === 'B');
`,
};

const py = {
  name: 'Python',
  starter: `# products = [{"id": "SB-750", "price": 280, "stock": 350}, ...]
# word_ids  = ["ST-08", "SB-750"]           shabd-search ka kram, sabse accha pehle
# meaning_ids = ["SB-750", "CM-11", ...]    matlab-search ka kram
# want = {"max_price": 300, "qty": 200}     price < max_price, stock >= qty
# Lautana hai: sabse acche k id, jaise ["SB-750", "ST-08"]
def hybrid_search(products, word_ids, meaning_ids, want, k):
    return word_ids[:k]
`,
  solution: `def hybrid_search(products, word_ids, meaning_ids, want, k):
    # 1. Shart: jo id bache, sirf wahi aage jayega
    allowed = {
        p["id"] for p in products
        if p["price"] is not None
        and p["price"] < want["max_price"]
        and p["stock"] >= want["qty"]
    }

    # 2. RRF: har list mein 1 / (60 + place)
    scores = {}
    for ids in (word_ids, meaning_ids):
        good = [id for id in ids if id in allowed]
        for place, id in enumerate(good, start=1):
            scores[id] = scores.get(id, 0) + 1 / (60 + place)

    # 3. Bade score se chhota, upar ke k
    return sorted(scores, key=scores.get, reverse=True)[:k]
`,
  tests: `
_want = {"max_price": 300, "qty": 200}

def _item(id, price=100, stock=500):
    return {"id": id, "price": price, "stock": stock}

check("Dono list ek jaisi", 'Dono search ne "A" phir "B" diya, to wahi kram lautao.',
      lambda: hybrid_search([_item("A"), _item("B")], ["A", "B"], ["A", "B"], _want, 5) == ["A", "B"])
check("RRF: dono list ka jod", "Har list mein 1 / (60 + place), place 1 se shuru. Dono ka jod, bade se chhota. Jo sirf ek list mein hai use bhi rakho.",
      lambda: hybrid_search([_item("ST-08"), _item("SB-750"), _item("CM-11")], ["ST-08", "SB-750"], ["SB-750", "CM-11", "ST-08"], _want, 5) == ["SB-750", "ST-08", "CM-11"])
check("Shart theek kinaare par", "price < max_price (300 bahar), stock >= qty (200 andar).",
      lambda: hybrid_search([_item("A", 300, 500), _item("B", 299, 200), _item("C", 100, 199)], ["A", "B", "C"], ["C", "A", "B"], _want, 5) == ["B"])

def _t4():
    mix = [_item("PB-90", 520), _item("TF-40", 450), _item("SB-500", 220, 90), _item("SB-750", 280, 350), _item("CM-11", 150)]
    first = hybrid_search(mix, ["PB-90", "TF-40", "SB-750"], ["PB-90", "TF-40", "SB-500", "SB-750", "CM-11"], _want, 2)
    second = hybrid_search([_item("X", 900), _item("Y", 900), _item("A"), _item("B")], ["X", "Y", "A", "B"], ["B"], _want, 1)
    return first == ["SB-750", "CM-11"] and second == ["B"]
check("Filter pehle, phir place aur k", "Pehle dono list se galat id hatao, uske baad place gino aur k kaato. Baad mein filter kiya to list khaali rah jaati hai.", _t4)

check("Delete hua product aur bina daam wala", "List mein aisa id ho jo products mein nahi, use chhod do. price None ho to bhi bahar (None < 300 par Python crash karta hai).",
      lambda: hybrid_search([_item("A", None), _item("B")], ["GAYAB", "A", "B"], ["GAYAB", "A"], _want, 5) == ["B"])
`,
};

export default {
  title: 'Hybrid search and filters',
  book: true, // theory: books/ai07.js
  guess: {
    question: 'Dukaan mein sahi bottle hai: Rs 280, stock 350. Search ne matlab se top 3 nikale, phir code ne "300 se kam, 200 stock" ka filter lagaya. Customer ko kitne product dikhe?',
    options: ['3', '1, theek wahi bottle', '0'],
    right: 2,
    why: 'Top 3 mein do mehnge the aur ek ka stock kam tha. Sahi bottle chauthe number par thi, filter tak pahunchi hi nahi. Neeche chala kar dekho.',
  },
  parts: [
    {
      title: 'Filter pehle ya baad mein',
      problem: '"Thanda paani wali bottle, Rs 300 se kam, 200 pcs". 7 product, top 3 chahiye. (Vector haath se likhe hain, hisaab asli hai.)',
      runs: [
        { id: 'filterLater', label: 'Top 3 nikale, phir filter', tone: 'bad' },
        { id: 'filterFirst', label: 'Pehle filter, phir top 3', tone: 'good' },
      ],
      diff: `
- const top = byMeaning(products).slice(0, 3);
- return top.filter((p) => p.price < 300 && p.stock >= 200);
+ const allowed = products.filter((p) => p.price < 300 && p.stock >= 200);
+ return byMeaning(allowed).slice(0, 3);`,
      why: 'Asli system mein ye filter SQL ke WHERE mein hoga. Table bhi dekho: matlab-search ko daam aur stock se koi matlab nahi, usne Rs 520 wali sabse upar rakhi.',
    },
    {
      title: 'Do list ko jodna',
      problem: 'Shart lag chuki hai. Ab shabd-search (BM25) aur matlab-search (cosine) ki do list hain. Rs 20 ka sticker, jiske naam mein "bottle" 3 baar hai, beech mein ghus raha hai.',
      runs: [
        { id: 'addScores', label: 'Score seedha jode', tone: 'bad' },
        { id: 'addPlaces', label: 'Place jode (RRF)', tone: 'good' },
      ],
      diff: `
- total = wordScore + meaningScore;
+ total = 1 / (60 + wordPlace) + 1 / (60 + meaningPlace);
  // kisi list mein nahi hai to us list se 0`,
      why: 'BM25 ka number kitna bhi bada ho sakta hai, cosine 1 par ruk jata hai. Seedha jodo to aksar BM25 hi jeetega. Place dono ki ek jaisi hai. RRF bhi hamesha sahi nahi hota, par alag paimaane ki galti nahi karta.',
    },
  ],
  practice: {
    task: 'hybridSearch() poora karo: pehle daam aur stock ki shart, phir dono list ko RRF se jodna. Abhi ye bas shabd wali list lauta deta hai. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'Filter sirf ek search mein lagaya. Mehnga product doosri list se andar aa gaya.',
    'HNSW index lagaya aur LIMIT 20 par 4 hi row aayi. Index pehle chala, WHERE baad mein. pgvector mein iterative scan dekho.',
    'AI ko 50 product dekar bola "300 se kam wale chuno". Kabhi Rs 320 wala bhi aa jata hai. Shart SQL lagaye.',
    'RRF ke score par limit lagayi. 0.0325 aur 0.0161 kram batate hain, "accha hai ya nahi" nahi batate.',
    '0 result par chup-chaap filter hata diya. Customer ne 300 kaha tha, use 520 wala dikha. Bata kar dheela karo.',
  ],
  interview: [
    ['Hybrid search kya hai aur kyun chahiye?', 'Keyword aur embedding search dono chalana aur result jodna. Embedding matlab pakadti hai par SKU aur naam chhod sakti hai, keyword ulta. Log ek hi box mein dono tarah ka likhte hain. Main dono se top 50 leta hun aur RRF se ek list banata hun.'],
    ['RRF samjhao.', 'Har list mein item ko 1 / (60 + place) milta hai, sab list ka jod uska score hai. Score ki jagah place isliye kyunki BM25 aur cosine ke paimaane alag hain. Jo dono list mein accha hai woh upar aata hai. Fayda: na training, na tol-mol. Nuksaan: kitna behtar tha, ye jaankari kho jaati hai.'],
    ['"Rs 300 se kam" ko kaise handle karoge?', 'LLM se structured output mein max_price aur qty nikalwaunga, code se validate karunga, phir SQL ka WHERE. Similarity number ki tulna nahi karti, aur LLM kabhi-kabhi galti karta hai. Samjhi hui shart UI mein dikhaunga taaki customer theek kar sake.'],
    ['Pre-filter aur post-filter mein farq?', 'Post-filter mein pehle top K, phir shart, to result kam ya zero ho sakte hain. Pre-filter mein shart pehle, phir top K. Par HNSW index ke saath WHERE andar se baad mein lag sakta hai, isliye pgvector mein filter column par index, iterative scan ya partial index dekhta hun, aur EXPLAIN se jaanchta hun.'],
    ['Reranking kab lagaoge?', 'Jab naap kar dikhe ki sahi cheez top 50 mein hai par top 5 mein nahi. Reranker sawaal aur document saath padhta hai, zyada sahi hai par dheema aur ek alag call. Agar top 50 mein hi nahi hai to pehle chunking ya search theek karunga, reranker se kuch nahi hoga.'],
    ['Follow-up: 10 lakh product aur 500 search har second ho to?', 'Filter column par index, vector ke liye HNSW, aur read replica. Sawaal ki embedding cache karunga kyunki log ek jaisa poochte hain. Dono search saath-saath chalaunga. Reranker sirf top 50 par, time limit ke saath: der ho to RRF wali list hi bhej do. Tab bhi na chale to alag search engine jaise Elasticsearch.'],
  ],
  sources: [
    ['RRF paper (Cormack, Clarke, Buttcher, 2009)', 'https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf'],
    ['Elasticsearch: RRF, default 60', 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion'],
    ['Azure AI Search: hybrid ka score', 'https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking'],
    ['pgvector 0.8.0: filter aur index', 'https://github.com/pgvector/pgvector/blob/v0.8.0/README.md#filtering'],
    ['pgvector: naya version, upgrade notes', 'https://github.com/pgvector/pgvector#upgrade-notes'],
    ['Walmart: hybrid search (paper)', 'https://arxiv.org/abs/2412.04637'],
    ['Walmart: embedding search ki kamiyan (paper)', 'https://arxiv.org/abs/2408.04884'],
    ['Anthropic: hybrid aur reranking ke number', 'https://www.anthropic.com/engineering/contextual-retrieval'],
  ],
};
