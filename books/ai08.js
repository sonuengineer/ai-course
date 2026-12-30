// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  hallucination: 'AI ka pure bharose ke saath galat ya manghadant baat bolna.',
  grounding: 'Jawab ko diye gaye document se baandhna. Document mein nahi, to jawab mein nahi.',
  citation: 'Jawab ke saath ye batana ki baat kahan se aayi. Kaunsa document, kaunsi line.',
  threshold: 'Kam se kam score. Isse neeche wala result use nahi karte.',
  fallback: 'Jab asli raasta na chale to pehle se tay doosra raasta. Yahan: "nahi pata" aur insaan ko dena.',
  retrieval: 'Dhundhne wala hissa: sawaal ke liye sahi tukde laana. Lesson 5 se 7.',
  recall: 'Jo sahi tukda tha, woh search mein aaya ya nahi. 20 mein se 14 baar aaya to 70%.',
  stale: 'Purana pad chuka data. Kabhi sahi tha, ab nahi.',
};

export const blocks = [
  ['h', '"Dubai? 10 din mein pahunch jayega"'],
  ['p', 'Ek customer aapke quote assistant se poochta hai: "Dubai mein delivery kitne din mein?" Aapki dukaan videsh bhejti hi nahi. Document mein iske baare mein ek shabd nahi hai.'],
  ['p', 'Par search khaali haath nahi lautti (lesson 5 yaad hai?). Woh sabse paas wali line le aayi: "Bharat mein delivery 10 din mein." AI ne padha aur kaha: **"10 din mein."** Customer ne Diwali ke liye 200 bottle ka advance bhej diya.'],
  ['p', 'Search ne apna kaam kiya. AI ne diye gaye text se hi jawab diya. Phir bhi jawab galat hai, kyunki **kisi ne ye nahi poocha ki jo mila, woh is sawaal ka jawab hai bhi ya nahi.**'],
  ['p', 'Is chapter mein assistant ko do baatein sikhani hain: "ye maine yahan padha" aur "mujhe nahi pata". Doosri zyada mushkil hai.'],

  ['h', 'AI "nahi pata" kyun nahi bolta'],
  ['p', 'Exam yaad karo. Galat jawab par number nahi kat-te the, to khaali kaun chhodta tha? Tukka laga dete the. OpenAI ne 2025 ke paper mein model ke baare mein yahi kaha: training aur test aksar tukke ko inaam dete hain, "nahi pata" ko nahi. Isliye model anjaan sawaal par bhi kuch bol deta hai. Ise [[hallucination]] kehte hain.'],
  ['p', 'Socha tha ki RAG se ye khatam ho jayega. Kam hota hai, khatam nahi. Ek paper (Sufficient Context, 2024) ne dikhaya ki bade models ke paas poori jaankari ho to bahut accha jawab dete hain. Par jaankari **adhoori** ho to chup rehne ki jagah aksar galat jawab de dete hain. Dubai wali kahani bilkul yahi hai.'],
  ['note', 'To "nahi pata" model ke swabhav par mat chhodo. Use aapke system ke dhaanche mein banao: prompt mein ijazat, code mein jaanch, aur insaan tak ek raasta.'],

  ['h', 'Teen chaukidar'],
  ['p', 'Jawab ko bhej kar pachhtane se behtar hai raaste mein teen jagah rokna. [[grounding]] ka matlab hi yahi hai: jawab document se bandha rahe.'],
  ['code', `sawaal
  -> search
  -> 1. kuch kaam ka mila?      nahi -> insaan
  -> AI jawab + source likhe
  -> 2. source sach mein hai?   nahi -> insaan
  -> 3. baat source se nikli?   nahi -> insaan
  -> customer`],
  ['p', 'Pehla AI ko bulane se **pehle** lagta hai, to paisa bhi bachta hai. Doosra aur teesra jawab aane ke baad, customer ko dikhane se pehle.'],

  ['h', 'Chaukidar 1: score ki hadd'],
  ['p', 'Search har result ke saath score deti hai. Ek [[threshold]] rakho: sabse accha result bhi isse neeche hai, to AI ko bulao hi mat.'],
  ['code', `"200 steel bottle ka daam?"  0.98  -> jawab do
"Dubai mein delivery?"       0.80  -> nahi pata`],
  ['p', 'Yahan 0.90 par rekha kheenchi to dono sahi pad gaye. (Ye score hamare haath se likhe vector ke hain.) Par 0.90 koi jaadui number nahi. Har embedding model ka paimaana alag hai. Apna number aise nikalo:'],
  ['list', [
    '20 sawaal jinka jawab document mein **hai**, 20 jinka **nahi** hai.',
    'Sabke top score ek kagaz par likho.',
    'Rekha wahan kheencho jahan dono sabse saaf alag hote hain.',
  ]],
  ['p', 'Dono dher thode milenge zaroor, saaf rekha kabhi nahi milti. Tab socho kaunsi galti mehngi hai. **Galat daam bolna mehnga hai, to rekha upar.** "Insaan ko bhej diya" thoda kaam badhata hai, par bharosa nahi todta.'],
  ['p', 'Aur yaad rakho: RRF ka score yahan mat lagana, woh sirf kram batata hai (lesson 7). Asli cosine ya reranker ka score lo.'],
  ['note', 'Score sirf itna batata hai ki baat us topic ki hai. "Bharat mein delivery" aur "Dubai mein delivery" ka topic ek hi hai, to kabhi score upar bhi chala jayega. Isliye agle do chaukidar bhi chahiye.'],

  ['h', 'AI ko saaf ijazat do'],
  ['p', 'Prompt mein teen baatein saaf likho: sirf yahan se jawab do, har baat ka source do, na mile to bolo ki nahi pata.'],
  ['code', `Sirf neeche ke sources se jawab do.
Har baat ke saath source ka id aur
wahan ki line shabd-shabd likho.
Jawab sources mein na ho to likho: NAHI_PATA
Andaza mat lagao.

<source id="delivery">
Bharat mein delivery 10 din mein.
</source>`],
  ['p', 'Claude ke docs bhi yahi do cheezein kehte hain: "nahi pata" bolne ki khuli ijazat do, aur jawab se pehle shabd-shabd quote nikalwao. NAHI_PATA jaisa tay shabd isliye ki aapka code use pehchan sake.'],
  ['p', 'Par lesson 9 ki line yaad hai? **Prompt ek request hai, code ek taala hai.** Zyada tar AI maanega. Kabhi nahi maanega. Isliye agla hissa.'],

  ['h', 'Chaukidar 2: source ki jaanch code kare'],
  ['p', 'AI ne [[citation]] di: "source: rate-card, line: 200 ya zyada par 10% discount". Bharosa lagta hai na? Dikkat ye hai ki **citation bhi AI ne hi likhi hai**. Woh bhi manghadant ho sakti hai. Document ka naam sach, line jhoothi.'],
  ['p', 'Acchi baat: ise jaanchne ke liye AI nahi chahiye, do line ka code kaafi hai:'],
  ['code', `const source = sources.find((s) => s.id === id);
const real = source && quote
  && source.text.includes(quote);`],
  ['p', 'Teen chhoti baatein jo log chhod dete hain:'],
  ['list', [
    '**Sources wahi list ho jo is sawaal par AI ko di thi.** Poore database mein id dhundhoge to AI aise document ka naam le sakta hai jo is customer ko dikhna hi nahi chahiye.',
    '**Khaali quote.** "kuch bhi".includes("") hamesha true hota hai! Khaali quote ko fail maano. Koi citation hi nahi di, to bhi fail.',
    '**Space aur bade-chhote akshar.** PDF ke text mein line toot-ti hai. Milane se pehle dono ko saaf karo: chhote akshar, ek space. Isse zyada dheel mat do.',
  ]],
  ['p', 'Kuch API ye kaam khud karti hain. Claude mein citations ka feature hai: document ke saath citations chalu karo, to har baat ke saath cited_text aata hai jo API khud document se uthati hai. Docs ke hisaab se pointer hamesha diye gaye document ka hi hota hai. Tab quote ke manghadant hone ka darr nahi. **Par agla sawaal phir bhi bachta hai.**'],

  ['h', 'Chaukidar 3: quote sach, jawab phir bhi galat'],
  ['p', 'Ye dekho:'],
  ['code', `source: 200 ya zyada par Rs 280 har ek.
quote:  200 ya zyada par Rs 280 har ek     [OK]
jawab:  100 bottle par bhi Rs 280 har ek.  [X]`],
  ['p', 'Quote asli hai, chaukidar 2 paas kar dega. Par baat quote se nikalti hi nahi. **Quote ka hona saboot hai ki AI ne padha, ye nahi ki sahi samjha.** Interview mein ye farq bata dena aapko bahut logon se aage kar deta hai.'],
  ['p', 'Iske liye teen tarike, saste se mehnge:'],
  ['list', [
    '**Number ki jaanch.** Jawab ka har number quote mein bhi ho. Yahan 100 nahi hai, pakda gaya. Hisaab wale number (total Rs 56,000) AI se mat karwao, code ya tool se lao, aur unhe alag maano.',
    '**Doosra AI judge.** "Ye baat is quote se nikalti hai? haan ya nahi." Zyada pakadta hai, par ek aur call, aur judge bhi galti karta hai.',
    '**Insaan.** Bade order par quote bhejne se pehle team ka ek banda dekhe (lesson 11).',
  ]],

  ['h', 'Accha "nahi pata" kaisa hota hai'],
  ['p', '"Maaf kijiye, main madad nahi kar sakta." Ye darwaza band karna hai. Achha [[fallback]] teen cheezein deta hai:'],
  ['code', `"Videsh delivery ki jaankari mere paas nahi hai.
 Bharat mein 10 din lagte hain.
 Aapka sawaal team ko bhej diya hai, aaj shaam
 tak jawab aayega. Phone number de denge?"`],
  ['list', [
    'Kya nahi pata, saaf-saaf.',
    'Jo pakka pata hai, woh do.',
    'Aage kya hoga: kaun, kab tak.',
  ]],
  ['p', 'Team ko sirf "ek sawaal aaya" mat bhejo. Poori baatcheet, jo tukde mile the, aur kis chaukidar ne roka, sab bhejo. Aur wahi samay do jo team sach mein nibha sake.'],
  ['p', 'Ye "nahi pata" wale sawaal **khazana** hain. Hafte mein ek baar dekho. 15 log Dubai delivery pooch rahe hain? To ek document likho, ya naya dhanda shuru karo.'],

  ['h', 'Source sahi, par purana'],
  ['p', 'Ab sabse chaalak galti. Quote asli, baat quote se nikli, teeno chaukidar khush. Par document 2024 ki rate card hai. Ye [[stale]] data hai, aur upar ka koi bhi check ise nahi pakadta.'],
  ['list', [
    'Har document par **kab se, kab tak** likho. Tareekh nikal gayi to search mein aaye hi nahi, WHERE valid_until se.',
    'Naya version aaye to purane ke tukde delete karo (lesson 6).',
    'Jawab ke saath tareekh dikhao: "Rate card, 1 December 2026 ki."',
    'Daam aur stock document se nahi, database se (tool, lesson 9).',
    'Do source ulti baat kahein to AI chunav na kare. Insaan ko do.',
  ]],

  ['h', 'Galti kahan hui: do alag number'],
  ['p', 'Boss kehta hai "bot galat jawab deta hai". Team prompt badalne lagti hai. Ruko, pehle naapo ki galti **kis hisse** ki hai. RAG ke do hisse hain: [[retrieval]] (tukda laana) aur jawab likhna.'],
  ['p', '20 asli sawaal lo, har ek ke saamne likho ki jawab kis tukde mein hai. Maan lo ye nikla:'],
  ['code', `Sahi tukda search mein aaya:     14 / 20  = 70%
Un 14 mein jawab sahi:           13 / 14  = 93%
Kul sahi jawab:                  13 / 20  = 65%`],
  ['p', 'Ab saaf hai. AI ko sahi tukda mile to woh lagbhag hamesha sahi bolta hai. Search 6 baar tukda la hi nahi paayi. Yahan **prompt chamkane se kuch nahi hoga**, chunking aur hybrid search theek karo. Pehla number [[recall]] kehlata hai.'],
  ['p', 'Ulta hota, search 95% aur jawab 60%, tab prompt ya model dekhte. Aur teesra test kabhi mat bhoolo: 10 aise sawaal jinka jawab document mein **nahi** hai. Unme bot ne kitni baar sach maana ki nahi pata? Ye number log naapte hi nahi, aur yahi sabse mehnga padta hai. Poora testing lesson 14 mein.'],

  ['h', 'Kab itna sab NAHI chahiye'],
  ['p', 'Andar ki team ke liye tagline ya email ka draft likhwa rahe ho? Source ki zaroorat nahi, insaan padh kar hi bhejega. Bahut sakht rok lagaoge to tool bekaar lagega.'],
  ['p', 'Aur agar sawaal gine-chune hain, jaise "delivery kitne din?", "GST number?", to tay jawab wala FAQ page AI se behtar hai. Sasta, tez, aur kabhi manghadant nahi.'],
  ['p', 'Sakhti wahan rakho jahan galat baat ka daam hai: **daam, wapsi, delivery ki tareekh, kanooni baat.**'],

  ['h', 'Industry mein aaj'],
  ['p', '**Air Canada, February 2024.** Chatbot ne ek yatri se kaha ki shok wali chhoot ticket lene ke 90 din ke andar maang sakte ho. Asli niyam ulta tha, aur usi website ke doosre page par likha tha. Company ne kaha chatbot apni baaton ka khud zimmedar hai. Tribunal ne nahi maana aur company se lagbhag 812 Canadian dollar dilwaye. **Seekh: bot ki baat aapki baat hai.**'],
  ['p', '**Cursor, April 2025.** Users achanak logout ho rahe the. Support ke AI bot "Sam" ne bataya ki ye nayi policy hai. Aisi koi policy thi hi nahi, asal mein bug tha. Logon ne subscription cancel kiye, co-founder ne maafi maangi. **Seekh:** bot ke paas policy ka source nahi tha, to use "nahi pata" bolna chahiye tha. Aur batana chahiye tha ki woh AI hai.'],
  ['p', '**DoorDash.** Delivery walon ke support bot mein har jawab bhejne se pehle jaancha jata hai: pehle sasta check ki jawab document se milta hai ya nahi, shak ho to doosra AI. Fail hua to dobara likhwao ya insaan ko do. Unka daava hai ki galat baatein 90% kam hui, par shuru mein kitni thi, ye nahi bataya.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**RAG se bhi galti jaati nahi.** Stanford ki team ne kanoon ke mehnge AI tools jaanche, jo source ke saath jawab dete hain. Phir bhi 17% se 33% baar galat ya manghadant baat mili. Kuch companies use "hallucination-free" bol kar bech rahi thi.',
    '**Baat source se nikli ya nahi, iska pakka check nahi hai.** AI judge accha hai, 100% nahi.',
    '**Zyada sakhti bhi galti hai.** Har doosre sawaal par "nahi pata" bola to log bot use hi nahi karenge. Rekha kahan ho, ye dhande ka faisla hai.',
    '**Log source kholte nahi.** Neeche link dekh kar bharosa kar lete hain. Isliye jaanch aapke code mein honi chahiye, customer ke sar nahi.',
  ]],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**Seedha AI se poocho.** **Problem:** aapki dukaan ka kuch pata nahi, phir bhi jawab deta hai.',
    '**2020, RAG.** Pehle dhundho, phir jawab. **Problem:** galat tukda mila to galat jawab, aur pata bhi na chale.',
    '**Prompt mein "source likho".** **Problem:** source bhi manghadant nikle.',
    '**API mein citations aur code ki jaanch.** Quote ab asli hai. **Problem:** quote sahi, matlab galat.',
  ]],
  ['p', 'Isliye aaj ka accha system in sabko ek ke upar ek rakhta hai, aur aakhir mein ek insaan.'],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'Search hamesha kuch laati hai. Kaam ka hai ya nahi, score se dekho.',
    'AI ko "nahi pata" bolne ki khuli ijazat do.',
    'Citation bhi AI likhta hai. Id aur quote code se jaancho.',
    'Quote sahi hone ka matlab jawab sahi hona nahi.',
    'Nahi pata = saaf baat + jo pata hai + insaan kab tak.',
    'Search aur jawab ko alag-alag naapo.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. RAG ke chaar lesson yahan poore hue: dhundho, kaato, jodo, jaancho. Ab "Practice" mein jaakar source ki jaanch khud likho.'],
];
