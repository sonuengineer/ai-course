const js = {
  name: 'JavaScript',
  starter: `// text: paragraphs ke beech khaali line hoti hai ("\\n\\n")
// maxWords: ek tukde mein zyada se zyada kitne shabd
// overlap: pichhle tukde ke aakhri kitne PARAGRAPH agle mein dohrane hain
// Lautana hai: ['tukda 1', 'tukda 2', ...]
function chunk(text, maxWords, overlap = 0) {
  const words = text.split(' ');
  const chunks = [];
  for (let i = 0; i < words.length; i += maxWords) {
    chunks.push(words.slice(i, i + maxWords).join(' '));
  }
  return chunks;
}
`,
  solution: `const wordsOf = (text) => text.split(/\\s+/).filter(Boolean);
const size = (paragraphs) => wordsOf(paragraphs.join(' ')).length;

// Sirf bahut lamba paragraph shabdon par katega
function cutLong(paragraph, maxWords) {
  const words = wordsOf(paragraph);
  if (words.length <= maxWords) return [paragraph];
  const pieces = [];
  for (let i = 0; i < words.length; i += maxWords) {
    pieces.push(words.slice(i, i + maxWords).join(' '));
  }
  return pieces;
}

function chunk(text, maxWords, overlap = 0) {
  const paragraphs = text
    .split(/\\n\\s*\\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .flatMap((p) => cutLong(p, maxWords));

  const chunks = [];
  let current = [];
  for (const paragraph of paragraphs) {
    if (current.length && size([...current, paragraph]) > maxWords) {
      chunks.push(current.join('\\n\\n'));
      // slice(-0) poori list de deta hai, isliye 0 alag se
      current = overlap > 0 ? current.slice(-overlap) : [];
      if (size([...current, paragraph]) > maxWords) current = [];
    }
    current.push(paragraph);
  }
  if (current.length) chunks.push(current.join('\\n\\n'));
  return chunks;
}
`,
  tests: `
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const A = 'Logo muft hai.', B = 'Delivery 10 din mein.', C = 'Wapsi 7 din mein.', D = 'GST alag se.';
const doc = (...p) => p.join('\\n\\n');

check('Chhota document: ek hi tukda', 'Sab kuch maxWords mein aa jata hai to ek hi tukda lautao.', () => same(chunk(A, 50), [A]));
check('Paragraph beech se mat kaato', 'Khaali line par split karo. Jab tak maxWords paar na ho, paragraph jodte jao (beech mein "\\\\n\\\\n").', () =>
  same(chunk(doc(A, B, C, D), 8), [doc(A, B), doc(C, D)]));
check('Overlap: pichhla paragraph dohrao', 'Naya tukda pichhle ke aakhri "overlap" paragraph se shuru karo: current.slice(-overlap).', () =>
  same(chunk(doc(A, B, C, D), 11, 1), [doc(A, B, C), doc(C, D)]));
check('Overlap se bhi limit paar na ho', 'Dohraya hua + naya paragraph maxWords se zyada ho jaye to dohrana chhod do.', () =>
  same(chunk(doc(A, B, C), 7, 1), [doc(A, B), C]));
check('Bahut lamba paragraph aur khaali text', 'maxWords se lamba paragraph hi shabdon par kaato. Khaali text par [] lautao.', () =>
  same(chunk(doc(A, 'ek do teen char paanch chhe saat'), 5), [A, 'ek do teen char paanch', 'chhe saat']) && same(chunk('  \\n\\n  ', 5), []));
`,
};

const py = {
  name: 'Python',
  starter: `# text: paragraphs ke beech khaali line hoti hai ("\\n\\n")
# max_words: ek tukde mein zyada se zyada kitne shabd
# overlap: pichhle tukde ke aakhri kitne PARAGRAPH agle mein dohrane hain
# Lautana hai: ["tukda 1", "tukda 2", ...]
def chunk(text, max_words, overlap=0):
    words = text.split(" ")
    chunks = []
    for i in range(0, len(words), max_words):
        chunks.append(" ".join(words[i:i + max_words]))
    return chunks
`,
  solution: `import re

def size(paragraphs):
    return len(" ".join(paragraphs).split())

# Sirf bahut lamba paragraph shabdon par katega
def cut_long(paragraph, max_words):
    words = paragraph.split()
    if len(words) <= max_words:
        return [paragraph]
    return [" ".join(words[i:i + max_words]) for i in range(0, len(words), max_words)]

def chunk(text, max_words, overlap=0):
    paragraphs = []
    for p in re.split(r"\\n\\s*\\n", text):
        if p.strip():
            paragraphs += cut_long(p.strip(), max_words)

    chunks = []
    current = []
    for paragraph in paragraphs:
        if current and size(current + [paragraph]) > max_words:
            chunks.append("\\n\\n".join(current))
            # current[-0:] poori list de deta hai, isliye 0 alag se
            current = current[-overlap:] if overlap > 0 else []
            if size(current + [paragraph]) > max_words:
                current = []
        current.append(paragraph)
    if current:
        chunks.append("\\n\\n".join(current))
    return chunks
`,
  tests: `
_A, _B, _C, _D = "Logo muft hai.", "Delivery 10 din mein.", "Wapsi 7 din mein.", "GST alag se."

def _doc(*paragraphs):
    return "\\n\\n".join(paragraphs)

check("Chhota document: ek hi tukda", "Sab kuch max_words mein aa jata hai to ek hi tukda lautao.", lambda: chunk(_A, 50) == [_A])
check("Paragraph beech se mat kaato", "Khaali line par split karo. Jab tak max_words paar na ho, paragraph jodte jao (beech mein khaali line).",
      lambda: chunk(_doc(_A, _B, _C, _D), 8) == [_doc(_A, _B), _doc(_C, _D)])
check("Overlap: pichhla paragraph dohrao", 'Naya tukda pichhle ke aakhri "overlap" paragraph se shuru karo: current[-overlap:]',
      lambda: chunk(_doc(_A, _B, _C, _D), 11, 1) == [_doc(_A, _B, _C), _doc(_C, _D)])
check("Overlap se bhi limit paar na ho", "Dohraya hua + naya paragraph max_words se zyada ho jaye to dohrana chhod do.",
      lambda: chunk(_doc(_A, _B, _C), 7, 1) == [_doc(_A, _B), _C])
check("Bahut lamba paragraph aur khaali text", "max_words se lamba paragraph hi shabdon par kaato. Khaali text par [] lautao.",
      lambda: chunk(_doc(_A, "ek do teen char paanch chhe saat"), 5) == [_A, "ek do teen char paanch", "chhe saat"] and chunk("  \\n\\n  ", 5) == [])
`,
};

export default {
  title: 'Splitting documents (chunking)',
  book: true, // theory: books/ai06.js
  guess: {
    question: 'Rate card ko 100-100 akshar ke tukdon mein kaata. Customer: "200 steel bottle ka rate?" Sahi daam Rs 280 hai aur rate card mein saaf likha hai. AI kya bolega?',
    options: ['Rs 280, likha to hai', 'Mujhe nahi pata', 'Kisi aur product ka daam'],
    right: 2,
    why: 'Tukde mein "Steel bottle" likha tha, par 200 wali row diary ki thi. Diary ka naam pichhle tukde mein kat gaya. Neeche chala kar dekho.',
  },
  parts: [
    {
      title: 'Kainchi kahan chale',
      problem: 'Sawaal: "200 steel bottle ka rate". 4 product ki rate card, search 2 tukde laati hai. (Kaatna aur shabd-search asli hai. AI nakli hai: mile tukdon mein 200 wali pehli row padh deta hai.)',
      runs: [
        { id: 'cutByLength', label: 'Har 100 akshar par kaata', tone: 'bad' },
        { id: 'cutByHeading', label: 'Heading par kaata', tone: 'good' },
      ],
      diff: `
- const chunks = everyNChars(rateCard, 100);
+ const chunks = rateCard.split('\\n\\n').slice(1)
+   .map((section) => title + '\\n' + section);`,
      why: 'Row ka matlab uski heading aur header mein hai. Teeno saath rahein to galti ki jagah hi nahi bachti. Accha model shak kar sakta hai, par sahi daam uske paas bhi nahi tha.',
    },
    {
      title: 'Shart doosre tukde mein reh gayi',
      problem: '50 bottle wala customer poochta hai: logo ki chhapai muft hai kya? Asli niyam: sirf 200 ya zyada par. (AI nakli hai: tukde mein shart dikhe tabhi bolta hai.)',
      runs: [
        { id: 'noOverlap', label: '14 shabd, overlap nahi', tone: 'bad' },
        { id: 'withOverlap', label: '14 shabd, 7 ka overlap', tone: 'good' },
      ],
      diff: `
- for (let start = 0; start < words.length; start += 14) {
+ for (let start = 0; start < words.length; start += 14 - 7) {
    chunks.push(words.slice(start, start + 14).join(' '));
  }`,
      why: 'Ab ek tukda aisa hai jisme baat aur shart saath hain. Keemat: 2 ki jagah 3 tukde. Vaakya ya paragraph par kaatte to itne overlap ki zaroorat hi kam padti.',
    },
    {
      title: 'Rate badla, purana tukda reh gaya',
      problem: '500 steel bottle ka daam 260 se 270 hua. Rate card dobara index mein daali.',
      runs: [
        { id: 'onlyAdd', label: 'Naye tukde bas jod diye', tone: 'bad' },
        { id: 'replaceOld', label: 'Badla hua daala, purana hataya', tone: 'good' },
      ],
      diff: `
- await index.add(await embedAll(newChunks));
+ const changed = newChunks.filter((c) => !oldHashes.has(c.hash));
+ const gone = oldChunks.filter((c) => !newHashes.has(c.hash));
+ await index.replace({ add: await embedAll(changed), remove: gone });`,
      why: 'Do fayde ek saath: purana daam gaya, aur 4 ki jagah sirf 1 tukde ki embedding bani. Yahan embedding asli mein nahi banti, sirf ginti dikhayi hai.',
    },
  ],
  practice: {
    task: 'chunk() poora karo: paragraph poore rahein, limit na toote, aur pichhle tukde ka thoda hissa dohraya jaye. Abhi ye har maxWords shabd par aankh band karke kaatta hai. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'Table ko beech se kaata. "200 | 280" akela kuch nahi batata. Header aur heading saath rakho.',
    'Document badla, naye tukde daale, purane delete nahi kiye. AI kabhi naya daam bolega, kabhi purana.',
    'PDF se nikla text dekha hi nahi. Do column wale page ki line aapas mein mil jaati hain, aur chunker bekasoor phasta hai.',
    'Bahut bada overlap. Top 5 mein ek hi baat 3 baar aayi, baaki kaam ke tukde bahar reh gaye.',
    'Yahan shabd gine hain. Embedding model ki limit token mein hoti hai, aur Hinglish mein token shabdon se zyada bante hain (lesson 1).',
  ],
  interview: [
    ['Chunk size kaise chunoge?', 'Pehle document ka dhaancha dekhunga: heading aur paragraph par kaatunga, limit kuch sau token se shuru. Phir 30-50 asli sawaal lekar 2-3 size naapunga ki sahi tukda top 5 mein kitni baar aaya. Chhota chunk context kho deta hai, bada chunk vector ko dhundhla kar deta hai. Ek number sab jagah nahi chalta.'],
    ['Overlap kyun, aur uska nuksaan?', 'Taaki seema par padi baat kisi ek tukde mein poori mil jaye, jaise niyam aur uski shart. Nuksaan: zyada tukde, zyada embedding ka kharcha, aur result mein dohraav. Structure par theek se kaato to chhota overlap kaafi hai.'],
    ['Table wale document ka kya karoge?', 'Chhoti table poori ek chunk, heading ke saath. Badi table mein header har tukde par, ya har row ko poora vaakya bana dunga. Aur agar wahi data database mein hai to document se nahi padhunga, SQL wala tool dunga. Daam ke liye database hi sach hai.'],
    ['Document update hone par index kaise taaza rakhoge?', 'Save par queue job. Naye tukde banao, hash milao, sirf badle hue ki embedding, aur jo nahi rahe unhe delete, sab ek transaction mein. Notion ne aisa hi kiya aur unke hisaab se data 70% kam likhna pada. Delete bhoolna sabse aam bug hai.'],
    ['Chunk ke saath kya-kya save karoge?', 'Document id, heading, page, tenant id, text ka hash, embedding model ka naam, chunker ka version, aur updated date. Id se source dikhata hun, tenant id se data alag rehta hai, hash se pata chalta hai kya dobara banana hai.'],
    ['Follow-up: kya context window bada hone se chunking khatam ho gayi?', 'Chhote data ke liye haan, poora hi de do. Par 10,000 document har sawaal par nahi bhej sakte: paisa, der, aur permission. Kise kya dikhna chahiye, ye bhi search ke waqt hi tay hota hai. Bade context ka fayda ye hai ki ab tukde thode bade rakh sakte hain.'],
  ],
  sources: [
    ['Anthropic: Contextual Retrieval (2024)', 'https://www.anthropic.com/engineering/contextual-retrieval'],
    ['OpenAI: file search mein 800 token, 400 overlap', 'https://developers.openai.com/api/docs/guides/retrieval'],
    ['Chroma: chunking ke tarike naape', 'https://research.trychroma.com/evaluating-chunking'],
    ['Notion: do saal ki vector search', 'https://www.notion.com/blog/two-years-of-vector-search-at-notion'],
    ['RAG paper (2020)', 'https://arxiv.org/abs/2005.11401'],
    ['pgvector', 'https://github.com/pgvector/pgvector'],
  ],
};
