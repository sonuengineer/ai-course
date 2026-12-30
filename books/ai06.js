// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  chunk: 'Document ka ek tukda, jo akela search hota hai aur akela AI ko diya jata hai.',
  chunking: 'Bade document ko chhote tukdon mein baantna.',
  overlap: 'Pichhle tukde ka aakhri hissa agle tukde ke shuru mein dohrana.',
  metadata: 'Tukde ke baare mein jaankari. Jaise kis file se aaya, kaunsa page, kaunsi date.',
  index: 'Search ke liye taiyaar rakhe tukde aur unke vector. Asli document ki copy, khud document nahi.',
  hash: 'Text se bana chhota sa code. Text same to code same, ek akshar badla to code badal gaya.',
  embedding: 'Text ka matlab, numbers ki list mein. Lesson 5 mein dekha.',
  recall: 'Jo sahi tukde the, unme se kitne search mein aaye. 10 mein se 8 aaye to 80%.',
};

export const blocks = [
  ['h', 'Rs 8,000 ka tukda'],
  ['p', 'Aapki dukaan ki rate card ek document hai: mug, diary, steel bottle, pen stand, sab ke daam. Aapne use AI assistant ko padhane ke liye 100-100 akshar ke tukdon mein kaata aur search mein daal diya.'],
  ['p', 'Customer ne poocha: "200 steel bottle ka rate?" AI ne kaha: **Rs 240 har ek.** Sahi daam tha Rs 280. 200 bottle par Rs 8,000 ka nuksaan.'],
  ['p', 'AI ne jhooth nahi bola. Use jo tukda mila, uske andar ye tha:'],
  ['code', `Qty | Rs har ek
50 | 260
200 | 240
500 | 215

## Steel bottle 750 ml
Qty | Rs har ek
50 | 320
200 |`],
  ['p', 'Upar ka aadha leather diary ka hai, bas uska naam pichhle tukde mein reh gaya. Neeche steel bottle hai, par 200 ka daam agle tukde mein chala gaya. Tukde mein "steel bottle" likha tha, to search use le aayi. AI ko 200 ke saamne ek hi number dikha: 240.'],
  ['p', '**Model theek tha, search theek thi, kainchi galat jagah chali.** Is kainchi chalane ko [[chunking]] kehte hain.'],

  ['h', 'Kaatna hi kyun?'],
  ['p', 'Lesson 5 mein har product ek chhoti line thi, to kaatna nahi pada. Par 40 panne ki policy PDF ka kya karein? Teen wajah se use poora nahi rakhte:'],
  ['list', [
    '**Ek vector mein sab ghul jata hai.** 40 panne ka ek hi [[embedding]] banao to usme delivery, refund, logo, daam sab mil jayega. Woh kisi ek sawaal ke paas nahi hoga. Jaise sab rang mila do to bhoora banta hai.',
    '**Embedding model ki bhi limit hoti hai.** Ek baar mein kitna text le sakta hai, ye tay hai.',
    '**Paisa aur dhyan.** Sawaal ek line ka hai. AI ko 40 panne bhejoge to bill bhi badhega aur kaam ki baat bheed mein chhoot bhi sakti hai (lesson 1).',
  ]],
  ['p', 'Isliye document ko tukdon mein baantte hain. Har tukda ek [[chunk]] hai: akela search hota hai, akela AI ke paas jata hai.'],
  ['note', 'Accha chunk pehchanne ka tarika: use akela kisi naye aadmi ko de do. Baaki document dikhaye bina. Woh samajh gaya to AI bhi samjhega. Nahi samjha to chunk kharab hai.'],

  ['h', 'Kitna bada?'],
  ['p', 'Dono taraf khaai hai.'],
  ['list', [
    '**Bahut chhota** (ek line): "Muft hai, 200 se upar." Kya muft hai? Kahan? Search ko pakadne ke liye kuch nahi, AI ko samajhne ke liye kuch nahi.',
    '**Bahut bada** (3 panne): vector phir se ghul gaya, aur ek line ke liye 3 panne ka bill.',
  ]],
  ['p', 'Aam shuruaat kuch sau token hai, yani 2 se 5 paragraph. Do asli misaal: Anthropic apne blog mein "kuch sau token se zyada nahi" kehta hai. OpenAI ki file search ka default 800 token hai.'],
  ['p', 'Matlab ek sahi jawab hai hi nahi. Chroma (vector database company) ne 2024 mein kai tarike naape aur paaya ki chunking ka chunaav search ki quality kaafi badalta hai, aur kuch mashhoor default kamzor nikle. **Number copy mat karo, apne sawaalon par naapo.**'],

  ['h', 'Kahan kaatna hai'],
  ['p', 'Size se zyada zaroori ye hai ki kainchi kahan chale. Sabse kharab se sabse acche tak:'],
  ['list', [
    '**Har 500 akshar par.** Code ek line ka. Shabd, vaakya, table, sab beech se kat sakta hai.',
    '**Vaakya par.** Vaakya poora rahega, par uski shart agle vaakya mein reh sakti hai.',
    '**Paragraph par.** Likhne wale ne khud ek baat ek paragraph mein rakhi hai. Uska kaam muft mein use karo.',
    '**Heading par.** "Refund policy" ke neeche ka sab ek saath. Document theek se likha ho to yahi sabse accha hai.',
  ]],
  ['p', 'Practical tarika inhe milata hai: pehle heading par kaato. Koi hissa limit se bada hai to paragraph par. Ek paragraph hi bahut bada hai tabhi vaakya ya shabd par. **Yani badi jagah se chhoti jagah, aur beech se kaatna aakhri majboori.**'],
  ['p', 'Dono bhasha mein ye 30-35 line ka code hai. Practice mein aap khud likhoge.'],

  ['h', 'Overlap: thoda sa dohrana'],
  ['p', 'Kabhi-kabhi baat phir bhi do tukdon mein bant jati hai. Policy ki ye do line dekho:'],
  ['code', `tukda 1: ... Logo ki chhapai muft hai,
tukda 2: lekin sirf 200 ya zyada ke order par.`],
  ['p', '50 bottle wala customer poochta hai "logo muft hai?" Search tukda 1 laati hai. AI: "Haan, muft hai!" Shart doosre tukde mein pada reh gayi.'],
  ['p', 'Hal hai [[overlap]]: har tukde ke shuru mein pichhle tukde ka aakhri hissa dohra do. Ab ek tukda aisa zaroor milega jisme baat aur shart dono hain. Shingle wali chhat jaisa: har tile pichhli par thodi chadhi hoti hai, taaki beech se paani na tapke.'],
  ['p', 'Muft nahi hai. 400 shabd ke tukde aur 200 ka overlap matlab har shabd do baar rakha gaya: lagbhag double tukde, double embedding, aur search mein ek hi baat do baar aa sakti hai. Chroma ke test mein overlap hata kar bhi [[recall]] lagbhag utna hi raha, aur faltu text kam hua.'],
  ['note', 'Meri salaah: heading aur paragraph par theek se kaat rahe ho to chhota overlap (10-15%, ya ek paragraph) kaafi hai. Overlap kharab kainchi ka ilaaj nahi, sirf patti hai.'],

  ['h', 'Ek policy, haath se kaat kar dekho'],
  ['p', 'Theory se zyada ek misaal kaam aati hai. Ye chhoti policy hai, limit rakhte hain 8 shabd (sirf samjhane ke liye, asli mein kuch sau):'],
  ['code', `P1: Logo muft hai.          (3 shabd)
P2: Delivery 10 din mein.   (4 shabd)
P3: Wapsi 7 din mein.       (4 shabd)
P4: GST alag se.            (3 shabd)`],
  ['p', 'Paragraph ek-ek karke dabbe mein daalte jao. Agla daalne se limit paar ho to dabba band, naya shuru:'],
  ['list', [
    'P1 daala: 3. P2 daala: 7. P3 daalte to 11, limit paar. **Tukda 1 = P1 + P2.**',
    'Naya dabba. P3: 4. P4: 7. Khatam. **Tukda 2 = P3 + P4.**',
  ]],
  ['p', 'Ab limit 11 kar do aur ek paragraph ka overlap rakho. Tukda 1 = P1 + P2 + P3 (11 shabd). Tukda 2 pichhle ke aakhri paragraph se shuru hota hai: P3 + P4 (7 shabd). P3 dono mein hai.'],
  ['p', 'Aur agar dohraya hua paragraph aur naya paragraph milakar hi limit paar kar dein? Tab dohrana chhod do. **Limit pakka niyam hai, overlap suvidha hai.** Practice mein yahi teen haal check honge.'],

  ['h', 'Table: sabse zyada yahin tootta hai'],
  ['p', 'Hamare dhande mein sabse keemti jaankari table mein hoti hai: qty aur daam. Aur table ki ek row akeli bekaar hai:'],
  ['code', `200 | 280`],
  ['p', '200 kya? 280 kya? Rupaye, gram, ya stock? Matlab uske header aur upar ki heading mein hai. Teen tarike:'],
  ['list', [
    '**Chhoti table ko kabhi mat kaato.** Poori table heading ke saath ek chunk.',
    '**Badi table mein header har tukde mein dohrao.** Jaise Excel mein print karte waqt har page par upar wali row aati hai.',
    '**Har row ko vaakya bana do.** "Steel bottle 750 ml, qty 200 se, Rs 280 har ek." Ab row akeli bhi samajh aati hai, aur search bhi use aaram se pakadti hai.',
  ]],
  ['p', 'Aur ek seedhi baat: **aapka daam database mein hai to use document se padho hi mat.** Daam aur stock ke liye tool lagao jo SQL chalaye (lesson 9 aur 10). Documents un cheezon ke liye jo database mein nahi hain: policy, care instructions, supplier ki PDF.'],

  ['h', 'Har tukde par uska naam-pata'],
  ['p', 'Kitaab se ek panna phaad kar kisi ko do. Usme likha hai "wapsi 7 din mein". Kis cheez ki? Kaunse saal ka niyam? Panna akela kuch nahi batata.'],
  ['p', 'Isliye har chunk ke saath do cheezein chipkao. **Pehli: title aur heading, text ke andar hi**, taaki embedding aur AI dono dekhein:'],
  ['code', `Rate card 2026 > Steel bottle 750 ml
Qty | Rs har ek
50 | 320
200 | 280
500 | 260`],
  ['p', '**Doosri: [[metadata]], alag column mein**, taaki code use kare:'],
  ['code', `{
  id: 'rate-card-2026#3',
  doc_id: 'rate-card-2026',
  heading: 'Steel bottle 750 ml',
  page: 4,
  tenant_id: 12,
  text_hash: 'a91f...',
  embedding_model: 'voyage-4'
}`],
  ['p', 'Ye sab baad mein kaam aata hai: **id** se source dikhate hain (lesson 8), **tenant_id** se ek customer ka data doosre ko nahi jata (lesson 16), **text_hash** se pata chalta hai kya badla (agla hissa).'],
  ['p', 'Anthropic ne isi idea ko aage badhaya: "Contextual Retrieval". Har chunk ke liye ek chhota model 1-2 line likhta hai ki ye tukda poore document mein kis baare mein hai, aur woh line chunk ke upar jod di jaati hai. Unke test mein search ki chook (sahi tukda top 20 mein na aana) 5.7% se 3.7% hui. Shabd-search (BM25) bhi isi tarah jodne par 2.9%. Ye unke apne number hain, aap apne data par naapna.'],

  ['h', 'Document badla to?'],
  ['p', 'Ab woh bug jo demo mein kabhi nahi dikhta, live mein teen mahine baad dikhta hai.'],
  ['p', 'Aapki [[index]] document ki **copy** hai. 500 bottle ka daam 260 se 270 hua, aapne document badal diya. Index ko kisi ne nahi bataya. Ya usse bura: naye tukde daal diye, purane hataye nahi. Ab index mein do sach hain, 260 bhi aur 270 bhi. Kaunsa milega, kismat.'],
  ['p', 'Sahi tarika, ek document ke liye:'],
  ['list', [
    'Naye text ko phir se tukdon mein baanto.',
    'Har tukde ka [[hash]] nikalo, purane hash se milao.',
    'Jo naya ya badla hai, sirf uski embedding banao.',
    'Jo purana ab nahi raha, use **delete karo**.',
    'Ye sab ek transaction mein, taaki beech mein koi aadha haal na dekhe.',
  ]],
  ['p', 'Laravel mein: document save hua, observer ne queue mein job daali, job ne upar ke 5 kadam kiye. Document delete ho to uske saare tukde bhi. pgvector ka fayda yahan dikhta hai: tukde aur documents ek hi database mein hain, to foreign key aur transaction muft mein mil jaate hain.'],
  ['note', 'Chunking ka tarika khud badla (size, overlap, title)? Tab hash kaam nahi aayega, saare documents dobara. Isliye chunker ka version bhi save karo.'],

  ['h', 'Kaise pata chale ki kainchi sahi chali'],
  ['p', 'Andaze se nahi, ek chhote test se. Ye ek dopahar ka kaam hai:'],
  ['list', [
    '30 asli sawaal lo, customer ke apne shabdon mein.',
    'Har sawaal ke saamne likho: jawab document ki **kaunsi line** mein hai.',
    'Har chunking tarike ke liye dekho: top 5 tukdon mein woh line aayi ya nahi?',
    'Saath mein ye bhi likho ki AI ko kul kitne token gaye.',
  ]],
  ['p', 'Maan lo chhote tukdon par 30 mein se 21 baar line mili, heading wale par 27 baar. Faisla ho gaya, aur aapke paas interview mein bolne ke liye ek asli number bhi hai. Isme AI ko ek baar bhi bulana nahi pada, to test sasta hai aur har badlaav par chala sakte ho.'],
  ['p', 'Aur number se pehle ek aur kaam: 20 tukde khud khol kar padho. Aadhi galtiyan aankh se hi dikh jaati hain.'],

  ['h', 'Kab NAHI chahiye'],
  ['list', [
    '**Data pehle se chhota hai.** Product ka naam aur description, FAQ ke sawaal-jawab: ek row = ek chunk. Kaatna sirf bigadega.',
    '**Poora data hi chhota hai.** 2024 mein Anthropic ne likha tha ki lagbhag 2,00,000 token (kareeb 500 panne) se chhota ho to poora hi prompt mein de do, caching ke saath. RAG ki zaroorat nahi. Bill apne hisaab se jaancho.',
    '**Poora document chahiye.** "Is contract ka saar batao" ke liye 5 tukde kaafi nahi. Poora do.',
    '**Data database mein hai.** Stock aur daam ke liye SQL.',
  ]],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**Poora document ek result.** Google jaisi search page deti thi, padhta insaan tha. **Problem:** AI ko padhana ho to poora page mehnga.',
    '**Fixed size.** 2020 ke RAG paper ne Wikipedia ko 100-100 shabd ke tukdon mein baanta. Simple aur chal gaya. **Problem:** Wikipedia saaf paragraph hai, aapki rate card table hai.',
    '**Badi jagah se chhoti jagah.** LangChain jaisi libraries ne paragraph, line, phir shabd par kaatne wala splitter mashhoor kiya. **Problem:** tukda poora hai par akela samajh nahi aata.',
    '**2024, context jodna.** Har tukde par uski pehchaan chipkao, jaise Contextual Retrieval. **Problem:** har tukde par ek AI call, aur document badle to phir se.',
  ]],

  ['h', 'Industry mein aaj'],
  ['p', '**Notion.** Unke AI search ke peeche har page tukdon mein bant kar vector database mein jata hai. Shuru mein page ka ek akshar badalne par bhi poore page ke saare tukde dobara bante the. Phir unhone har tukde ke do hash rakhe: ek text ka, ek metadata ka. Text badla to sirf us tukde ki embedding. Sirf permission badli to embedding chhedo hi mat, bas metadata update.'],
  ['p', 'Unke blog ke hisaab se isse data ka bahaav **70% kam** hua. **Seekh:** ye wahi hash wali tarkeeb hai jo aap apne Laravel job mein ek shaam mein laga sakte ho.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**PDF.** Do column, scan kiya hua page, table ki line gayab. Chunking se pehle text nikalna hi aadhi ladaai hai. Nikla hua text ek baar aankh se zaroor dekho.',
    '**"Upar bataye gaye niyam ke alawa".** Aisi line doosre tukde par nirbhar hai. Koi chunker ise poori tarah nahi sambhalta.',
    '**Kai tukdon ka jawab.** "Sabse sasta product kaunsa hai?" ka jawab kisi ek tukde mein nahi. Uske liye SQL.',
    '**Sahi size ka formula.** Aaj bhi nahi hai. Naapna hi padta hai.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'Chunk = jo akela search ho aur akela samajh aaye.',
    'Pehle heading, phir paragraph, majboori mein shabd par kaato.',
    'Overlap baat aur uski shart ko saath rakhta hai, par jagah leta hai.',
    'Table ki row header ke bina bekaar hai.',
    'Har tukde par title (text mein) aur metadata (column mein).',
    'Document badla: hash milao, badla hua banao, purana delete karo.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Jo atke, us hisse par wapas jao. Phir "Practice" mein jaakar apna chunker likho.'],
];
