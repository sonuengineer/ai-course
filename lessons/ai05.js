const js = {
  name: 'JavaScript',
  starter: `// question = [4, 3, 0]
// docs = [{ id: 'SB-750', vector: [3, 4, 0] }, ...]
// Lautana hai: [{ id: 'SB-750', score: 0.96 }, ...]  bade score se chhota, zyada se zyada k
function topK(question, docs, k) {
  return docs.slice(0, k).map((doc) => {
    let dot = 0;
    for (let i = 0; i < question.length; i++) dot += question[i] * doc.vector[i];
    return { id: doc.id, score: dot };
  });
}
`,
  solution: `function cosine(a, b) {
  if (a.length !== b.length) throw new Error('Alag model ke vector hain');
  let dot = 0;
  for (let i = 0; i < a.length; i++) dot += a[i] * b[i];

  const lengths = Math.hypot(...a) * Math.hypot(...b);
  return lengths === 0 ? 0 : dot / lengths;
}

function topK(question, docs, k) {
  return docs
    .map((doc) => ({ id: doc.id, score: cosine(question, doc.vector) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}
`,
  tests: `
const near = (a, b) => Math.abs(a - b) < 1e-9;

check('Bilkul same vector ka score 1', "Ek product, same disha. Lautao: [{ id: 'PS-05', score: 1 }]", () => {
  const r = topK([0, 0, 1], [{ id: 'PS-05', vector: [0, 0, 1] }], 3);
  return r.length === 1 && r[0].id === 'PS-05' && near(r[0].score, 1);
});
check('Lambai se bhaag do', '24 / (5 x 5) = 0.96. Lambai: Math.hypot(...vector). [6, 8, 0] ka score bhi 0.96 hi aana chahiye.', () =>
  near(topK([4, 3, 0], [{ id: 'SB-750', vector: [3, 4, 0] }], 1)[0].score, 0.96) &&
  near(topK([4, 3, 0], [{ id: 'BADA', vector: [6, 8, 0] }], 1)[0].score, 0.96));
check('Pehle sort, phir k', 'Pehle sab ka score nikalo, bade se chhota lagao, uske baad slice(0, k).', () =>
  topK([4, 3, 0], [
    { id: 'PS-05', vector: [0, 0, 5] }, { id: 'LB-20', vector: [0, 4, 3] },
    { id: 'CM-11', vector: [5, 0, 0] }, { id: 'SB-750', vector: [3, 4, 0] },
  ], 2).map((r) => r.id).join() === 'SB-750,CM-11');
check('Khaali vector par NaN nahi', 'Lambai 0 ho to bhaag mat do, score 0 rakho.', () => {
  const r = topK([4, 3, 0], [{ id: 'KHAALI', vector: [0, 0, 0] }, { id: 'SB-750', vector: [3, 4, 0] }], 2);
  return r[0].id === 'SB-750' && near(r[0].score, 0.96) && r[1].score === 0;
});
check('Alag model ka vector: error do', 'Dono vector ki lambai (kitne number) alag ho to throw new Error(...). Chup rehna sabse bura hai.', () => {
  try { topK([4, 3, 0], [{ id: 'PURANA', vector: [3, 4] }], 1); return false; } catch { return true; }
});
`,
};

const py = {
  name: 'Python',
  starter: `# question = [4, 3, 0]
# docs = [{"id": "SB-750", "vector": [3, 4, 0]}, ...]
# Lautana hai: [{"id": "SB-750", "score": 0.96}, ...]  bade score se chhota, zyada se zyada k
def top_k(question, docs, k):
    results = []
    for doc in docs[:k]:
        dot = sum(a * b for a, b in zip(question, doc["vector"]))
        results.append({"id": doc["id"], "score": dot})
    return results
`,
  solution: `import math

def cosine(a, b):
    if len(a) != len(b):
        raise ValueError("Alag model ke vector hain")
    dot = sum(x * y for x, y in zip(a, b))
    lengths = math.hypot(*a) * math.hypot(*b)
    return dot / lengths if lengths else 0

def top_k(question, docs, k):
    results = [{"id": doc["id"], "score": cosine(question, doc["vector"])} for doc in docs]
    results.sort(key=lambda r: r["score"], reverse=True)
    return results[:k]
`,
  tests: `
def _near(a, b):
    return abs(a - b) < 1e-9

def _t1():
    r = top_k([0, 0, 1], [{"id": "PS-05", "vector": [0, 0, 1]}], 3)
    return len(r) == 1 and r[0]["id"] == "PS-05" and _near(r[0]["score"], 1)
check("Bilkul same vector ka score 1", 'Ek product, same disha. Lautao: [{"id": "PS-05", "score": 1}]', _t1)

def _t2():
    a = top_k([4, 3, 0], [{"id": "SB-750", "vector": [3, 4, 0]}], 1)[0]["score"]
    b = top_k([4, 3, 0], [{"id": "BADA", "vector": [6, 8, 0]}], 1)[0]["score"]
    return _near(a, 0.96) and _near(b, 0.96)
check("Lambai se bhaag do", "24 / (5 x 5) = 0.96. Lambai: math.hypot(*vector). [6, 8, 0] ka score bhi 0.96 hi aana chahiye.", _t2)

def _t3():
    docs = [
        {"id": "PS-05", "vector": [0, 0, 5]}, {"id": "LB-20", "vector": [0, 4, 3]},
        {"id": "CM-11", "vector": [5, 0, 0]}, {"id": "SB-750", "vector": [3, 4, 0]},
    ]
    return [r["id"] for r in top_k([4, 3, 0], docs, 2)] == ["SB-750", "CM-11"]
check("Pehle sort, phir k", "Pehle sab ka score nikalo, bade se chhota lagao, uske baad [:k].", _t3)

def _t4():
    r = top_k([4, 3, 0], [{"id": "KHAALI", "vector": [0, 0, 0]}, {"id": "SB-750", "vector": [3, 4, 0]}], 2)
    return r[0]["id"] == "SB-750" and _near(r[0]["score"], 0.96) and r[1]["score"] == 0
check("Khaali vector par crash nahi", "Lambai 0 ho to bhaag mat do, score 0 rakho.", _t4)

def _t5():
    try:
        top_k([4, 3, 0], [{"id": "PURANA", "vector": [3, 4]}], 1)
        return False
    except Exception:
        return True
check("Alag model ka vector: error do", "zip() chup-chaap chhoti list par ruk jata hai. len alag ho to raise ValueError(...).", _t5)
`,
};

export default {
  title: 'Keyword vs meaning search',
  book: true, // theory: books/ai05.js
  guess: {
    question: 'Customer ne likha "thanda paani rakhne wali cheez". Dukaan mein insulated steel bottle hai. Sirf shabd milane wali search sabse upar kya layegi?',
    options: ['Insulated steel bottle', 'Pen stand', 'Coffee mug'],
    right: 1,
    why: 'Pen stand par likha hai "pen aur chabi rakhne wali cheez", teen shabd mil gaye. Bottle ke naam mein customer ka ek bhi shabd nahi. Neeche chala kar dekho.',
  },
  parts: [
    {
      title: 'Shabd gino ya matlab naapo',
      problem: 'Sawaal: "thanda paani rakhne wali cheez". 5 product. (Vector humne haath se likhe hain, asli embedding model ne nahi. Cosine ka hisaab asli hai.)',
      runs: [
        { id: 'wordSearch', label: 'Shabd milaye', tone: 'bad' },
        { id: 'meaningSearch', label: 'Matlab milaya', tone: 'good' },
      ],
      diff: `
- const score = sameWords(question, product.name);
+ const score = cosine(questionVector, product.vector);
  // dono mein: bade score se chhota, upar ke K`,
      why: 'Bottle ko 24 / (5 x 5) = 0.96 mila, bina ek shabd mile. Asli duniya mein ye vector embedding model banata hai.',
    },
    {
      title: 'Ab code likho: "SB-750"',
      problem: 'Dukaan mein do bottle hain, SB-750 aur SB-500. Matlab mein dono ek jaisi. Customer ko theek SB-750 chahiye.',
      runs: [
        { id: 'codeByMeaning', label: 'Matlab se dhundha', tone: 'bad' },
        { id: 'codeByWord', label: 'Shabd se dhundha', tone: 'good' },
      ],
      diff: `
- const found = byMeaning(await embed('SB-750'));
+ const found = byWords('SB-750');`,
      why: 'Code ka koi matlab nahi hota. Yahan "SB-750" ka vector humne "koi insulated bottle" maan kar likha hai. Asli model ka number alag hoga, par dikkat yahi hoti hai. Isliye lesson 7 mein dono ko jodenge.',
    },
    {
      title: 'Do alag model mila diye',
      problem: 'Products ki embedding model A se bani, sawaal ki model B se. Dono mein 3 number hain, to koi error nahi aata. (Model B nakli hai: wahi number, khaano ka kram alag.)',
      runs: [
        { id: 'mixedModels', label: 'Sawaal model B se', tone: 'bad' },
        { id: 'sameModel', label: 'Dono model B se', tone: 'good' },
      ],
      diff: `
  const questionVector = await embed(question, 'model-b');
- const docs = await loadVectors({ model: 'model-a' });
+ const docs = await loadVectors({ model: 'model-b' });`,
      why: 'Lunch box ko poora 1.00 mila aur kahin error nahi aaya. Isliye har vector ke saath model ka naam save karo, aur search se pehle milao.',
    },
  ],
  practice: {
    task: 'topK() poora karo: har product ka cosine score nikalo aur sabse acche k lautao. Abhi ye bas pehle k utha leta hai. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'topK khaali nahi lautta. "Laptop" poocho to bhi 5 product aayenge, bas kam score ke. Score dekhe bina AI ko mat do (lesson 8).',
    'Embedding model badla, par purane documents dobara nahi banaye. Error nahi aata, result bas chup-chaap kharab ho jaate hain.',
    'Embedding se SKU ya order number dhundhna. Uske liye seedha WHERE sku = ? likho.',
    '"Rs 300 se kam" ko embedding ke bharose chhodna. Number ki shart SQL ka kaam hai.',
    'Yahan 3 number haath se likhe hain. Asli mein sainkdon ya hazaar se zyada number hote hain, aur kis khaane ka kya matlab hai ye koi nahi jaanta.',
  ],
  interview: [
    ['Embedding kya hai, simple shabdon mein?', 'Text ke matlab ko numbers ki list bana dena. Ek jaise matlab wale text ki list paas-paas aati hai. Isliye "thanda paani rakhne wali cheez" aur "insulated bottle" mil jaate hain, jabki ek bhi shabd common nahi. Ye list ek alag embedding model banata hai, chat wala model nahi.'],
    ['Cosine similarity kaise nikalte ho?', 'Dono vector ko khaana-dar-khaana guna karke jodo, phir dono ki lambai ke guna se bhaag do. 1 matlab same disha, 0 matlab koi mel nahi. Lambai se bhaag isliye ki bada number jeet na jaye. Vector pehle se lambai 1 ke hon to sirf dot product kaafi hai.'],
    ['Keyword search kab embedding se behtar hai?', 'Jab theek wahi cheez chahiye: SKU, order number, error code, kisi ka naam. Inka matlab nahi hota, to embedding milta-julta kuch aur la sakti hai. Production mein main dono chalata hun aur result jodta hun. BEIR benchmark ne bhi dikhaya tha ki BM25 naye data par bahut mazboot rehta hai.'],
    ['Vector kahan rakhoge? Alag vector database?', 'Pehle jo database hai wahi. PostgreSQL mein pgvector, taaki price, stock aur vector ek hi query mein milen aur sync ki chinta na ho. Lakhon vector par HNSW index, jo tez hai par lagbhag sahi. Alag vector database tab jab naap kar dikhe ki ye chhota pad raha hai.'],
    ['Embedding model badalna ho to?', 'Purane aur naye vector milaye nahi ja sakte. Naya column banaunga, queue se saare documents ki nayi embedding, test set par dono compare, phir ek saath switch. Tab tak purana chalta rahega. Aur har row mein model ka naam rahega.'],
    ['Follow-up: kaise pata chalega ki embedding search sach mein behtar hai?', '30-50 asli sawaal lunga, har ek ka sahi product haath se likhunga. Phir dono search ke top 5 mein sahi product kitni baar aaya, ye ginunga. Khaas nazar un sawaalon par jo aaj 0 result dete hain. Fark chhota nikla to simple wala rakhunga.'],
  ],
  sources: [
    ['Claude docs: embeddings (Anthropic apna model nahi deta)', 'https://platform.claude.com/docs/en/build-with-claude/embeddings'],
    ['pgvector: PostgreSQL mein vector', 'https://github.com/pgvector/pgvector'],
    ['Laravel: vector similarity clauses', 'https://laravel.com/docs/13.x/queries'],
    ['PostgreSQL: LIKE kyun kaafi nahi', 'https://www.postgresql.org/docs/current/textsearch-intro.html'],
    ['Okapi at TREC-3: BM25 ka paper', 'https://microsoft.com/en-us/research/wp-content/uploads/2016/02/okapi_trec3.pdf'],
    ['BM25 banane walon ki apni samjhaish (2009)', 'https://www.staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf'],
    ['Elasticsearch 5.0: BM25 default bana', 'https://www.elastic.co/guide/en/elasticsearch/reference/5.0/breaking_50_search_changes.html'],
    ['word2vec paper (2013)', 'https://arxiv.org/abs/1301.3781'],
    ['DPR paper (2020)', 'https://arxiv.org/abs/2004.04906'],
    ['RAG paper (2020)', 'https://arxiv.org/abs/2005.11401'],
    ['BEIR benchmark (2021)', 'https://arxiv.org/abs/2104.08663'],
    ['Etsy: embedding search (paper)', 'https://arxiv.org/abs/2306.04833'],
    ['Anthropic: TS-999 wali misaal', 'https://www.anthropic.com/engineering/contextual-retrieval'],
    ['Voyage 4: ek space, kai models (MongoDB)', 'https://mongodb.com/company/blog/technical/moe-shared-embedding-spaces-how-voyage-4-scales-smarter'],
  ],
};
