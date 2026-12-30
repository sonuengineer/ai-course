// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  'hybrid search': 'Shabd-search aur matlab-search dono chala kar unke result ko ek list mein jodna.',
  filter: 'Pakki shart. Ya to product paas hai ya bahar, beech ka kuch nahi. Jaise price < 300.',
  topK: 'Sabse zyada score wale K result. K aap chunte ho.',
  BM25: 'Shabd-search mein number dene ka formula. Lesson 5 mein dekha.',
  RRF: 'Reciprocal Rank Fusion. Do ya zyada list ko score se nahi, place (pehla, doosra...) se jodne ka tarika.',
  reranking: 'Pehle mote taur par 50-100 result lao, phir ek dheema par samajhdaar model unhe dobara kram mein lagaye.',
  HNSW: 'Vector ka index jo saare vector nahi dekhta, raasta pakad kar paas walon tak pahunchta hai. Tez, par lagbhag sahi.',
  'structured output': 'AI se tay shakal ka JSON lena, khula text nahi. Lesson 2 mein dekha.',
};

export const blocks = [
  ['h', '"Kuch nahi mila", jabki 350 rakhe hain'],
  ['p', 'Customer: "200 steel bottle, Rs 300 se kam, thanda paani rakhne wali." Aapne lesson 5 ka matlab-search laga rakha hai. Woh top 3 laata hai:'],
  ['code', `Premium bottle, gift box   Rs 520   stock 400
Thermos flask 1 litre      Rs 450   stock 300
Insulated bottle 500 ml    Rs 220   stock 90`],
  ['p', 'Teeno thanda rakhte hain, matlab bilkul sahi. Ab aapka code daam aur stock check karta hai: do mehnge hain, teesre ka stock kam hai. Teeno bahar. Customer ko jawab: **"Is budget mein kuch nahi mila."**'],
  ['p', 'Jabki SB-750 chauthe number par khada tha. Rs 280, stock 350, Rs 56,000 ka order. Search ne use laaya hi nahi kyunki humne sirf 3 maange the.'],
  ['p', 'Is chapter mein do cheezein theek karenge: **shart kahan lagani hai**, aur **shabd aur matlab wali search ko kaise jodna hai.** Dono milakar [[hybrid search]] ka asli system banta hai.'],

  ['h', 'Sawaal mein teen alag cheezein hain'],
  ['p', 'Customer ek line likhta hai, par usme teen tarah ki baat hoti hai. Har ek ka apna auzaar hai:'],
  ['code', `"thanda paani rakhne wali"  -> matlab  -> vector
"SB-750", "Milton"          -> shabd   -> BM25
"Rs 300 se kam", "200 pcs"  -> shart   -> SQL`],
  ['p', 'Zyada tar kharab search isliye kharab hoti hai ki teeno ka kaam ek hi auzaar se karwaya ja raha hai.'],

  ['h', 'Shart ka kaam sirf SQL ka'],
  ['p', 'Shart matlab [[filter]]: haan ya nahi. Rs 301 "lagbhag 300" nahi hai, woh bahar hai. Ab dekho baaki do ise kyun nahi sambhal sakte.'],
  ['p', '**Vector ke bharose:** "Rs 300 se kam bottle" ki embedding mein "bottle" aur "sasta" jaisi baat aa jaati hai, par 280 < 300 ka hisaab nahi. Similarity "kitna milta hai" batati hai, "chhota hai ya bada" nahi.'],
  ['p', '**AI ke bharose:** 50 product AI ko do aur kaho "300 se kam wale chuno". Zyada tar sahi karega. Par 50 ka bill lagega, der hogi, aur kabhi ek Rs 320 wala bhi chala aayega. Quote mein "zyada tar" kaafi nahi hai.'],
  ['p', '**SQL ke bharose:** har baar sahi, millisecond mein, muft.'],
  ['code', `WHERE price < 300
  AND stock >= 200`],
  ['p', 'To AI ka kaam kya bacha? Ek hi, par zaroori: **customer ki bhasha se shart nikalna.** "teen sau ke andar", "300 tak", "under 300", sab ko { max_price: 300, qty: 200 } banana. Ye [[structured output]] hai (lesson 2). Phir aapka code us JSON ko jaanchta hai aur SQL chalata hai.'],
  ['note', 'Yaad rakhne ki line: AI shart samjhe, code shart lagaye. Yahi baat permission par bhi hai. tenant_id ka filter hamesha login wale session se aaye, AI ke JSON se kabhi nahi (lesson 16).'],

  ['h', 'Filter pehle ya baad mein'],
  ['p', 'Ab shuru wali kahani samajh aati hai. Dono tarike dekho:'],
  ['code', `Baad mein: sab par search -> top 3 -> filter
           7 product      -> 3     -> 0 bache

Pehle:     filter -> bache hue par search -> top 3
           7 -> 4 -> 3 mile`],
  ['p', 'Baad mein filter karne par [[topK]] un product par kharch ho jata hai jo waise bhi bikne wale nahi the. Kabhi 3 milenge, kabhi 1, kabhi 0. Aur sabse buri baat: **koi error nahi.** Bas customer chala jata hai.'],
  ['p', '"To 3 ki jagah 100 maang lo?" Dard kam hota hai, bimaari nahi jaati. Shart jitni sakht hogi, utna bada number chahiye hoga, aur kitna, ye pehle se pata nahi.'],
  ['p', 'PostgreSQL + pgvector mein sahi tarika ek hi query hai:'],
  ['code', `SELECT sku, name, price
FROM products
WHERE price < 300 AND stock >= 200
ORDER BY embedding <=> :question_vector
LIMIT 20;`],

  ['h', 'Ek chhupa hua jaal: index'],
  ['p', 'Upar ki query padhne mein "pehle filter" hai. Par [[HNSW]] index lagate hi andar ka kram badal sakta hai. Index pehle paas wale vector laata hai, WHERE uske baad lagta hai. Yani wahi purani galti, is baar database ke andar.'],
  ['p', 'pgvector ke docs (version 0.8.0) khud misaal dete hain: index ek baar mein default 40 row dekhta hai. Shart sirf 10% row par sahi baithti ho to ausatan **4 hi bachengi**, chahe aapne LIMIT 20 likha ho.'],
  ['p', 'Hal bhi wahi batate hain:'],
  ['list', [
    'Shart wale column par aam index lagao. Shart se thode hi product bachte hain to database vector index chhod kar un par seedha hisaab kar sakta hai, aur jawab pakka sahi hota hai.',
    '**Iterative scan:** jab tak LIMIT poori na ho, index aage dekhta rahe. 0.8.0 mein ye chalu karna padta tha, 1.0 mein HNSW ke liye pehle se chalu hai.',
    'Category jaisi gini-chuni shart ho to uske liye alag partial index.',
  ]],
  ['p', 'Aur agar product 5,000 hi hain? Vector index lagao hi mat. Seedha hisaab kaafi tez hai aur ye jaal hai hi nahi.'],

  ['h', 'Do list, ek jawab'],
  ['p', 'Shart lag gayi. Ab bache hue product par do search chalti hain, aur do list milti hain. Sawaal: "thanda paani wali bottle".'],
  ['code', `Shabd (BM25)              Matlab (cosine)
1. ST-08 sticker  1.84    1. SB-750 bottle  0.96
2. SB-750 bottle  0.69    2. CM-11 mug      0.80
                          3. ST-08 sticker  0.16`],
  ['p', 'ST-08 bottle par lagane wala sticker hai, Rs 20 ka. Uske naam mein "paani" ek baar aur "bottle" teen baar hai, isliye [[BM25]] ko bahut pasand hai. Ab jodo kaise?'],
  ['p', '**Seedha score jodna galat hai.** Sticker: 1.84 + 0.16 = 1.99 (bina gol kiye). Bottle: 0.69 + 0.96 = 1.65. Sticker jeet gaya. Wajah: BM25 ki koi upari hadd nahi, 2 bhi ho sakta hai 25 bhi. Cosine 1 se upar jata hi nahi. Ye metre aur kilo jodne jaisa hai.'],

  ['h', 'RRF: score bhoolo, place dekho'],
  ['p', 'Do judge hain, ek 10 mein se number deta hai, doosra 1,000 mein se. Number mat jodo. Poocho: **tumne kise pehla rakha, kise doosra?** Place dono ki ek jaisi cheez hai.'],
  ['p', '[[RRF]] yahi karta hai. Har list mein product ko 1 / (60 + place) number milta hai, aur sab list ke number jud jaate hain:'],
  ['code', `SB-750:  shabd mein 2,  matlab mein 1
         1/62 + 1/61 = 0.0161 + 0.0164 = 0.0325

ST-08:   shabd mein 1,  matlab mein 3
         1/61 + 1/63 = 0.0164 + 0.0159 = 0.0323

CM-11:   shabd mein nahi, matlab mein 2
         0 + 1/62 = 0.0161`],
  ['p', 'Bottle upar aa gayi. Jo product **dono list mein** accha hai, woh usse aage nikalta hai jo sirf ek mein chamak raha hai. Aur mug ko dekho: ek list mein tha hi nahi, phir bhi bahar nahi hua, bas number kam mila.'],
  ['p', '60 kahan se aaya? 2009 ke RRF paper se. Wahan 60 ko shuruaati test mein chuna gaya, aur likhne walon ne ye bhi kaha ki theek 60 hona zaroori nahi. Kaam uska ye hai ki pehle aur doosre place ka farq bahut bada na ho jaye. Bina 60 ke pehla place 1 hota aur doosra 0.5, yani ek hi list ka pehla sab par bhaari.'],
  ['note', 'Dhyan do: 0.0325 aur 0.0323 mein farq bahut chhota hai. RRF ka score sirf kram ke liye hai. "0.03 se kam to mat dikhao" jaisi limit is par mat lagao. Accha hai ya nahi, ye jaanne ke liye asli cosine ya rerank score dekho (lesson 8).'],

  ['h', 'Reranking: aakhri chhaant'],
  ['p', 'Ab tak ki search ne sawaal aur product ko **alag-alag** dekha tha. Dono ke vector alag bane, phir milaye. Tez hai, par baareeki chhoot jaati hai.'],
  ['p', '[[reranking]] wala model sawaal aur product ko **saath** padhta hai aur batata hai kitna mel hai. Zyada sahi, par dheema, kyunki har product par model chalta hai. Isliye do daur hote hain, naukri ke interview jaise:'],
  ['list', [
    '**Pehla daur:** hybrid search se 50-100 naam. Tez, mota-mota.',
    '**Doosra daur:** reranker un 100 ko dhyan se padhe, sabse acche 5-20 de.',
  ]],
  ['p', 'Anthropic ke test mein (150 laaye, 20 rakhe) reranking jodne se search ki chook 2.9% se 1.9% hui. Shuru mein 5.7% thi. Unke apne number hain, unke apne data par. Badle mein har sawaal par ek aur call, thodi der aur thoda paisa.'],
  ['p', 'Pehle din mat lagao. Pehle dekho ki sahi product top 50 mein aa raha hai par top 5 mein nahi. **Yahi ek bimaari hai jiska ilaaj reranking hai.** Top 50 mein hi nahi hai, to reranker kuch nahi kar sakta.'],

  ['h', 'Poora raasta ek saath'],
  ['code', `1. AI: line -> { search, max_price, qty }
2. code: JSON jaancho, tenant_id session se lo
3. SQL filter: price, stock, tenant
4. do search: shabd top 50, matlab top 50
5. RRF se ek list
6. (zaroorat ho to) rerank
7. top 5 AI ko do, jawab likhe`],
  ['p', 'Kadam 3 alag se nahi chalta, woh kadam 4 ki dono query ke WHERE mein hota hai. **Dono mein.** Ek mein lagana bhool gaye to mehnga product doosri list se andar aa jayega.'],

  ['h', 'Jodne se fayda hua ya nahi, kaise pata chale'],
  ['p', 'Hybrid lagane se pehle 30 asli sawaal lo aur unhe teen dabbon mein baanto: **code/naam wale** ("SB-750"), **apni bhasha wale** ("gym ke liye bottle"), aur **shart wale** ("300 se kam, 200 pcs"). Har sawaal ka sahi product haath se likho.'],
  ['p', 'Phir har dabbe ke liye alag gino ki sahi product top 5 mein kitni baar aaya: sirf shabd se, sirf matlab se, aur dono jod kar. Ek kul number mat dekho, woh chhupa leta hai. Ho sakta hai jodne se apni bhasha wale 4 sawaal sudhre, par code wale 2 bigde. Aisa dikhe to code jaisa sawaal ("SB-" se shuru) pehle hi seedha WHERE sku par bhej do.'],
  ['p', 'Shart wale dabbe mein ek aur niyam rakho: result mein ek bhi product shart todta mile to test **fail**. Wahan 95% bhi kaafi nahi hai.'],

  ['h', 'Kya bigadta hai'],
  ['list', [
    '**Filter bahut sakht.** Sach mein kuch nahi bacha to chup mat raho: "300 mein nahi hai, 310 mein ye hai." Shart apne aap dheeli mat karo, bata kar karo.',
    '**Daam kaunsa?** 200 par Rs 280 hai par 50 par Rs 320. Filter us qty wale daam par lagna chahiye.',
    '**AI ne shart galat nikali.** "300 bottle, 200 se kam" mein number ulte pad sakte hain. Samjhi hui shart customer ko dikhao: "Budget Rs 200, qty 300, theek hai?"',
    '**Purana index.** Product delete ho gaya par search list mein uska id hai. Code ko aise id chhodne aane chahiye.',
  ]],

  ['h', 'Kab NAHI chahiye'],
  ['p', '200 product, category ke button, daam ka slider: SQL filter aur full-text kaafi hai. Hybrid mat banao.'],
  ['p', 'Sirf code se dhundhna hai, jaise invoice ya order: seedha WHERE. Do search aur RRF wahan sirf bug badhayenge.'],
  ['p', 'Hybrid tab lao jab log mila kar likhte hain: kabhi "SB-750", kabhi "gym ke liye bottle". Aur jab aapke paas 30 sawaal ka test ho jo dikhaye ki jodne se sach mein fayda hua.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**Sirf shabd.** Filter ke saath bahut accha chalta tha. **Problem:** shabd na mile to khaali page.',
    '**Sirf vector.** Shabd-search hatao, sab embedding se dhundho. **Problem:** SKU aur naam chhootne lage.',
    '**Dono, score jod kar.** **Problem:** alag paimaane. Har data par alag se tol-mol karna padta tha.',
    '**RRF.** 2009 ka purana idea, search engine ke result jodne ke liye bana tha. Koi training nahi, koi tol-mol nahi. RAG ke zamaane mein phir se kaam aa gaya.',
  ]],

  ['h', 'Industry mein aaj'],
  ['p', '**Walmart.** Unke paper mein yahi hybrid hai: purani shabd wali index aur embedding, dono saath, khaas kar un lambe aur kam aane wale sawaalon ke liye jahan shabd kaam nahi aate. Unke hisaab se relevance kaafi sudhri. Baad ke ek paper mein unhone likha ki embedding wali search spelling ki galti par kamzor padti thi, aur uske liye model ko alag se sikhana pada.'],
  ['p', '**Elasticsearch aur Azure AI Search** dono mein RRF bana-banaya milta hai, aur dono ke docs mein wahi 60 dikhta hai. **Seekh:** interview mein RRF bolna koi anokhi baat nahi, ye aaj ka aam tarika hai.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**Kaunsi list ko zyada maano?** RRF dono ko barabar maanta hai. Par "SB-750" mein shabd zyada zaroori hai. Kai log sawaal dekh kar wazan badalte hain, pakka formula nahi hai.',
    '**Naram shart.** "Budget 300 ke aas-paas" filter hai ya pasand? Insaan samajh jata hai, code ko batana padta hai.',
    '**Tez aur pakka saath mein.** Lakhon vector, sakht filter, aur poori sahi list: abhi bhi inme se kuch chhodna padta hai.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'Matlab ke liye vector, code ke liye shabd, shart ke liye SQL.',
    'AI shart nikale, code shart lagaye.',
    'Filter topK se pehle. Baad mein lagaya to khaali haath.',
    'Vector index ke saath filter andar se baad mein lag sakta hai. Jaancho.',
    'RRF: 1 / (60 + place), dono list ka jod. Score mat jodo.',
    'Reranking tab jab sahi cheez top 50 mein hai, top 5 mein nahi.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Kagaz par SB-750 ka RRF number khud nikalo. Phir "Practice" mein jaakar filter aur RRF khud likho.'],
];
