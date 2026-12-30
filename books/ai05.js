// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  RAG: 'Retrieval-Augmented Generation. Pehle apne data mein se kaam ki cheez dhundho, phir wahi AI ko dekar jawab likhwao.',
  'full-text search': 'Database ka shabd dhundhne wala system. Text ko shabdon mein tod kar pehle se index banata hai.',
  BM25: 'Shabd-search mein number dene ka mashhoor formula. Kam milne wale shabd ko zyada keemat deta hai.',
  embedding: 'Text ka matlab, numbers ki list mein. Ek jaise matlab wale text ki list bhi ek jaisi nikalti hai.',
  vector: 'Numbers ki list. Jaise [3, 4, 0]. Embedding ka roop yahi hai.',
  'cosine similarity': 'Do vector ek hi disha mein hain ya nahi, iska number. 1 = same disha, 0 = koi mel nahi.',
  topK: 'Sabse zyada score wale K result. K aap chunte ho, jaise 5.',
  pgvector: 'PostgreSQL ka extension jo vector rakhta hai aur paas wale vector dhundhta hai.',
};

export const blocks = [
  ['h', 'Dukaan mein sab hai, search kehta hai kuch nahi'],
  ['p', 'Ek customer gifting website par likhta hai: "thanda paani rakhne wali cheez". Godaam mein uske liye bilkul sahi product rakha hai: "Insulated steel bottle 750 ml, double wall". Rs 280, stock 350.'],
  ['p', 'Search kya dikhata hai? **Pen stand.** Kyunki us par likha hai "pen aur chabi rakhne wali cheez". Teen shabd mil gaye: rakhne, wali, cheez. Bottle ke naam mein customer ka ek bhi shabd nahi hai.'],
  ['p', 'Dukaan par khada ladka ye galti kabhi nahi karta. Woh shabd nahi milata, **matlab** samajhta hai. Is chapter mein hum computer ko yahi sikhayenge, aur ye bhi dekhenge ki kab shabd milana hi behtar hai.'],

  ['h', 'Search AI ke lesson mein kyun hai?'],
  ['p', 'Lesson 1 mein humne dekha tha: AI ko poori product list bhejna mehnga hai, kaam ke 5 product bhejo. Par ye 5 chunega kaun? **Search.**'],
  ['p', 'Isi tarike ka naam [[RAG]] hai. Naam bada hai, kaam teen line ka:'],
  ['code', `1. customer ka sawaal lo
2. apne data mein se kaam ke tukde dhundho
3. sawaal + tukde AI ko do, jawab likhwao`],
  ['p', 'Dhyan do ki AI sirf teesre kadam par aata hai. Doosre kadam par pen stand mil gaya, to duniya ka sabse mehnga model bhi steel bottle ka quote nahi bana sakta. **RAG kharab ho to pehle search dekho, prompt nahi.** Agle teen lesson isi ko mazboot karte hain.'],

  ['h', 'Tarika 1: shabd milao'],
  ['p', 'Sabse seedha tarika aap roz likhte ho:'],
  ['code', `WHERE name LIKE '%steel bottle%'`],
  ['p', 'Ye poora tukda akshar-dar-akshar dhundhta hai. "bottle steel" likha to kuch nahi milega. Aur shuru mein % ho to aam index kaam nahi aata, database ko har row padhni padti hai.'],
  ['p', 'Isse behtar hai [[full-text search]]. Woh text ko shabdon mein tod kar pehle se ek list bana leta hai: kaunsa shabd kis product mein hai. Kitaab ke peeche wali index jaisi. Laravel mein iske liye whereFullText hai.'],
  ['p', 'Par ek shabd 40 product mein mile to upar kaun aaye? Yahan [[BM25]] aata hai. Formula ratne ki zaroorat nahi, teen samajhdaari yaad rakho:'],
  ['list', [
    '**Kam milne wala shabd keemti hai.** "insulated" 6 product mein hai, "steel" 200 mein. To "insulated" ka mel zyada number dega.',
    '**Dohraane ka fayda ghatta jata hai.** Kisi ne description mein "bottle" 30 baar likh diya, to use 30 guna number nahi milenge.',
    '**Lambe text ko halka number.** 2,000 shabd ke page mein koi shabd mil jana badi baat nahi. 5 shabd ke naam mein milna badi baat hai.',
  ]],
  ['note', 'BM25 pen stand wali galti kam kar sakta hai, kyunki asli catalogue mein "wali" jaisa aam shabd kam number pata hai. Par bottle ko woh phir bhi nahi layega. Ek bhi shabd nahi mila, to score zero.'],

  ['h', 'Tarika 2: matlab ko number banao'],
  ['p', 'Socho aap har cheez ko teen sawaalon par 0 se 5 number dete ho: ye peene ki cheez hai? Thanda-garam rakhti hai? Daftar ki cheez hai?'],
  ['code', `                        peena thanda daftar
insulated steel bottle  [ 3,    4,     0 ]
coffee mug              [ 5,    0,     0 ]
insulated lunch box     [ 0,    4,     3 ]
pen stand               [ 0,    0,     5 ]`],
  ['p', 'Ab customer ka sawaal bhi isi tarah naapo. "Thanda paani rakhne wali cheez": peene se juda hai, thande se bhi. Yani [4, 3, 0].'],
  ['p', 'Dekho kya hua. Shabd gayab ho gaye, sirf matlab bacha. Aur sawaal ki list bottle ki list se bahut milti hai. Aisi numbers ki list ko [[vector]] kehte hain, aur text ke matlab wale vector ko [[embedding]].'],
  ['p', 'Ye number **humne haath se likhe hain**, samjhane ke liye. Asli duniya mein ek embedding model ye list banata hai. Usme 3 nahi, aksar sainkdon ya hazaar se zyada khaane hote hain (Voyage ke voyage-4 mein default 1,024). Aur un khaano ke naam nahi hote. Koi nahi bata sakta ki khaana number 417 kya naapta hai. Model ne bahut saara text padh kar khud seekha hai ki kaunse text saath mein aane chahiye.'],

  ['h', 'Cosine: kitna milta hai, hisaab se'],
  ['p', 'Do list kitni milti hain, ye naapne ka aam tarika [[cosine similarity]] hai. Har vector ko ek teer samjho jo kisi disha mein ja raha hai. Cosine poochta hai: dono teer ek hi taraf ja rahe hain?'],
  ['p', 'Sawaal [4, 3, 0] aur bottle [3, 4, 0] ka hisaab, teen kadam mein:'],
  ['code', `1. khaana-dar-khaana guna karo, jodo
   4x3 + 3x4 + 0x0 = 24

2. har vector ki lambai
   sawaal: root(16 + 9 + 0) = 5
   bottle: root(9 + 16 + 0) = 5

3. bhaag do
   24 / (5 x 5) = 0.96`],
  ['p', 'Baaki products ka bhi isi tarah:'],
  ['list', [
    'Bottle: 24 / 25 = **0.96**',
    'Coffee mug: 20 / 25 = **0.80** (peene ki cheez hai, par thanda nahi rakhti)',
    'Lunch box: 12 / 25 = **0.48**',
    'Pen stand: 0 / 25 = **0**',
  ]],
  ['p', 'Bottle jeet gayi, bina ek shabd mile. Yahi matlab-search hai: sab ka score nikalo, bade se chhota lagao, upar ke K rakh lo. Isi ko [[topK]] kehte hain.'],
  ['p', 'Lambai se bhaag kyun diya? Taaki bada number jeet na jaye. [6, 8, 0] aur [3, 4, 0] ki disha same hai, to cosine bhi same: 0.96. Bhaag na dete to pehle wale ka jod 48 hota, doosre ka 24, jabki matlab ek hi hai.'],
  ['note', 'Kai models apne vector pehle se lambai 1 ke banate hain. Tab bhaag ki zaroorat nahi, sirf guna aur jod kaafi hai. Voyage ke docs yahi kehte hain.'],

  ['h', 'Vector kahan rehte hain'],
  ['p', 'Do alag waqt ka kaam hai, isko saaf samajh lo. Interview mein yahi poocha jata hai.'],
  ['code', `Pehle se (product save hone par, queue mein):
  naam + description -> model -> vector -> DB

Sawaal aane par (turant):
  sawaal -> wahi model -> vector -> paas wale lao`],
  ['p', 'Matlab search ke waqt products ki embedding dobara nahi banti. Sirf ek chhote sawaal ki banti hai.'],
  ['p', 'Rakhne ke liye naya database lena zaroori nahi. PostgreSQL hai to [[pgvector]] lagao, vector ek aam column ban jata hai:'],
  ['code', `SELECT sku, name
FROM products
ORDER BY embedding <=> :question_vector
LIMIT 5;`],
  ['p', '<=> cosine **distance** hai, yani 1 minus similarity. Isliye chhota matlab paas. Laravel ke naye docs mein iske liye whereVectorSimilarTo bhi hai, jo PostgreSQL + pgvector par chalta hai (Laravel 13 mein MariaDB 11.7 par bhi).'],
  ['p', 'Jagah kitni lagegi? pgvector ek vector par 4 x khaane + 8 byte leta hai. 1,024 khaane matlab 4,104 byte, yani 4 KB. 10,000 product ke liye lagbhag 41 MB. Aapke liye ye kuch bhi nahi hai.'],
  ['p', 'Aur speed? Hazaaron row par database har vector se seedha milaan kar leta hai, aur jawab pakka sahi hota hai. Lakhon mein jao to HNSW jaisa index lagate hain. Woh bahut tez hai par **lagbhag** sahi: kabhi koi accha result chhoot sakta hai. Alag vector database (Pinecone, Qdrant, Milvus) tab socho jab ye chhota pade.'],

  ['h', 'Ek niyam jo todna nahi hai: same model'],
  ['p', 'Har embedding model ki apni bhasha hoti hai. Ek ke liye pehla khaana "peena" hai, doosre ke liye "daftar". Isliye **document aur sawaal, dono ki embedding ek hi model se banao.**'],
  ['p', 'Todoge to do cheezein ho sakti hain. Khaane alag hue to database error dega, ye accha hai. Par khaane barabar hue to **koi error nahi aayega**, bas result bakwaas honge. Practical mein aap dekhoge: thande paani ke sawaal par lunch box sabse upar.'],
  ['p', 'Naye model par jaana hai? Saare documents ki embedding dobara banao, naye column mein, phir ek saath badlo. Aadhe purane aadhe naye mat rakho.'],
  ['p', 'Ek naya apvaad bhi hai, 2026 ka: Voyage 4 ke models jaan-boojh kar ek hi space mein banaye gaye hain, to bade se documents aur chhote se sawaal ki embedding bana sakte ho. Par ye sirf usi parivaar ke andar sach hai. **Jab tak docs saaf na likhe, alag model mat milao.**'],
  ['p', 'Aur ek baat jo log chook jaate hain: Anthropic apna embedding model nahi deta. Jawab Claude se likhwao, embedding kisi aur company ya open model se. Ye do alag kaam hain, alag model hona bilkul theek hai.'],

  ['h', 'Jahan shabd hi jeetta hai'],
  ['p', 'Matlab-search dekh kar lagta hai ki LIKE phenk do. Ruko. Customer likhta hai "SB-750". Ye ek code hai, iska koi matlab nahi hota. Model ko bas lagta hai "koi product code". To woh SB-500 bhi upar la sakta hai, aur galat bottle ka quote chala jayega.'],
  ['p', 'Anthropic ne apne blog mein yahi misaal di hai: "Error code TS-999" poocho to embedding error code ki aam baatein la sakti hai, par theek TS-999 wala page chhoot sakta hai. BM25 use turant pakad leta hai.'],
  ['p', 'Shabd-search yahan behtar hai:'],
  ['list', [
    '**Code:** SKU, order number, invoice number, GST number, error code.',
    '**Naam:** customer ka naam, brand ka naam, sheher.',
    '**Theek wahi line:** contract ki koi shart jo aapko shabd-shabd yaad hai.',
  ]],
  ['p', 'Aur kuch cheezein **dono** ke bas ki nahi hain. "Rs 300 se kam" na shabd hai na matlab, ye shart hai. Vector ko 280 aur 380 lagbhag ek jaise lag sakte hain. Ise SQL ka WHERE sambhalega. Shabd, matlab aur shart, teeno ko jodna lesson 7 hai.'],

  ['h', 'Kya bigadta hai'],
  ['list', [
    '**Hamesha kuch na kuch milta hai.** topK khaali nahi lautta. Customer "laptop" poochega to bhi 5 product aayenge, sabse kam door wale. Score dekho. Lesson 8 isi par hai.',
    '**Score ka matlab har model mein alag.** Ek model mein 0.8 bahut accha, doosre mein aam. Internet se 0.75 utha kar mat lagao, apne data par dekho.',
    '**Ulta matlab bhi paas aata hai.** "Logo ke saath" aur "logo ke bina" dono logo ki baat hain, to vector paas ho sakte hain.',
    '**Hinglish.** "paani", "pani", "water": shabd-search ke liye teen alag cheezein. Embedding kaafi sambhal leti hai, par sirf tab jab model ne aisi bhasha dekhi ho. Apne 20 asli sawaal par test karo.',
    '**Patla text.** Product ka naam sirf "SB-750" hai to embedding kis cheez ki banegi? Naam, category aur description jod kar embedding banao.',
  ]],

  ['h', 'Kab NAHI chahiye'],
  ['p', 'Aapke paas 60 product hain aur log naam se dhundhte hain? Full-text kaafi hai. Uske saath chhoti synonym list ("thanda paani" = insulated) kabhi-kabhi poore vector system se behtar nikalti hai, aur aap use samjha bhi sakte ho.'],
  ['p', 'Admin panel mein order number ki search? Seedha WHERE order_no = ?. AI ki koi jagah nahi.'],
  ['p', 'Embedding tab lao jab **log apni bhasha mein poochein aur aapka data doosri bhasha mein likha ho.** Aur pehle ek cheez dekho: search log mein kitne sawaal "0 result" dete hain. Wahi aapka saboot hai.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**Shabd milana.** LIKE aur regex. **Problem:** kaunsa result upar, ye pata nahi. PostgreSQL ke docs khud likhte hain ki LIKE ranking nahi deta.',
    '**1994, BM25.** London ki City University ka Okapi system. Ab result kaam ke kram mein aane lage. **Problem:** shabd na mile to kuch nahi. Elasticsearch ne isi ko 2016 mein version 5 se default banaya.',
    '**2013, word2vec.** Google ke logon ne dikhaya ki shabdon ke vector saste mein seekhe ja sakte hain, aur ek jaise shabd paas aate hain. **Problem:** ek shabd ka ek hi vector, poore vaakya ka matlab nahi.',
    '**2020, DPR paper.** Poore sawaal aur poore paragraph ka vector. Sawaal-jawab ke kai test mein BM25 se aage nikla. Usi saal RAG paper aaya: mila hua text AI ko do.',
    '**2021, BEIR.** 18 alag dataset par test. Nateeja: BM25 ab bhi mazboot nikla, aur kai embedding model anjaan data par usse peeche rahe. **Isliye aaj log dono saath lagate hain.**',
  ]],
  ['note', 'Interview line: LIKE mein kram nahi tha, to BM25 aaya. BM25 ko matlab nahi pata tha, to embedding aayi. Embedding ko code aur naam nahi pakadna aata, to hybrid aaya.'],

  ['h', 'Industry mein aaj'],
  ['p', '**Etsy (haath ki bani cheezon ka bazaar).** Unke paper ke hisaab se wahi dikkat thi jo hamari dukaan mein: customer ke shabd aur product ke shabd alag. Unhone embedding wali search banayi jisme teen cheezein judi hain: transformer (matlab), graph, aur **shabd bhi**. Live A/B test mein search se kharidne ki dar 5.58% badhi. Ye unka khud ka bataya number hai.'],
  ['p', '**Seekh:** itni badi company ne bhi shabd ko phenka nahi, matlab ke saath joda.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**Kyun mila, ye samjhana.** Shabd-search mein mila hua shabd dikha sakte ho. 0.83 kyun aaya, ye koi nahi bata sakta.',
    '**Naya data.** Jis tarah ka text model ne nahi dekha, wahan quality girti hai. BEIR ne yahi dikhaya tha. Aapke product ke naam model ke liye anjaan ho sakte hain.',
    '**Nahi, bina, chhod kar.** "Plastic chhod kar koi bhi bottle" jaise sawaal ab bhi mushkil hain. Aise mein filter lagana behtar hai.',
    '**Model badalna mehnga.** Naya model matlab saara data dobara. Isliye har vector ke saath model ka naam zaroor save karo.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'RAG = pehle dhundho, phir AI ko do. Search galat to jawab galat.',
    'Shabd-search (BM25) shabd milata hai. Matlab-search vector milata hai.',
    'Cosine = guna-jod / (lambai x lambai). 1 matlab same disha.',
    'Sawaal aur document ki embedding ek hi model se.',
    'Code, SKU, naam: shabd-search. Apni bhasha mein sawaal: embedding.',
    'topK hamesha kuch deta hai, chahe kaam ka ho ya nahi.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Kagaz par [4, 3, 0] aur [3, 4, 0] ka cosine khud nikalo. Phir "Practice" mein jaakar topK khud likho.'],
];
