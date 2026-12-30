// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  'trade-off': 'Ek cheez paane ke liye doosri chhodna. Jaise: sasta model, par kabhi-kabhi kamzor jawab.',
  'follow-up': 'Aapke jawab par interviewer ka agla sawaal. Asli gehraai yahin naapi jaati hai.',
  RAG: 'Pehle apne documents mein se kaam ke tukde dhundho, phir AI ko dekar jawab likhwao.',
  'fine-tuning': 'Bane-banaye model ko apne examples se thoda aur sikhana.',
  'test set': 'Asli sawaalon ki list, har ek ke saath ye bhi ki sahi jawab kaisa hona chahiye.',
  'prompt injection': 'Message ya document mein chhupa hukm, jo AI ko aapke niyam todne par uksata hai.',
  latency: 'Request bhejne se jawab aane tak ka time.',
  'mock interview': 'Asli interview ki practice, kisi dost ya AI ke saath, time laga kar.',
};

export const blocks = [
  ['h', 'Do log, ek hi sawaal'],
  ['p', 'Maan lo aapki gifting dukaan ke liye ek AI developer chahiye. Do log aate hain. Aap dono se ek hi sawaal poochte ho: "Hamara quote assistant kabhi galat daam bata deta hai. Kya karoge?"'],
  ['p', 'Pehla kehta hai: "Main prompt behtar karunga, RAG lagaunga, fine-tuning bhi kar sakte hain, LangChain use karunga." Shabd saare sahi hain. Par aapko samajh nahi aaya ki woh Monday ko aakar karega kya.'],
  ['p', 'Doosra kehta hai: "Daam AI ko yaad se bolna hi nahi chahiye. Woh get_price tool se aaye, aur total code nikaale. Pehle main 20 galat quote dekhunga ki galti kahan hui: tool chala hi nahi, ya chala aur AI ne number badal diya."'],
  ['p', 'Kise rakhoge? Doosre ko. **Usne zyada nahi bola. Usne ek faisla bataya, uski wajah batayi, aur pehla kadam bataya.** Ye chapter isi ke baare mein hai. Sawaal 30 hain, par jawab dene ka dhancha ek hi hai.'],

  ['h', 'Saamne wala kya dhundh raha hai'],
  ['p', 'Interviewer ke paas shayad 45 minute hain. Use tay karna hai ki aapke saath kaam karna kaisa hoga. Aam taur par woh chaar cheezein dekhta hai:'],
  ['list', [
    '**Samajh.** Kya aap baat ko apne shabdon mein bata sakte ho, ya ratta hua bol rahe ho?',
    '**Faisla.** Do raaste hon to ek chun sakte ho? Aur bata sakte ho ki kya chhod rahe ho?',
    '**Asli duniya.** Kharcha, galat jawab, band server. Kya ye aapko khud yaad aate hain?',
    '**Imaandaari.** Nahi pata to seedha bolte ho, ya ghumate ho?',
  ]],
  ['p', 'Ye list ek mota andaza hai, koi pakka niyam nahi. Har company alag hoti hai. Par dhyan do ki isme "saare framework ke naam yaad hain" kahin nahi hai.'],
  ['p', 'Aap already full-stack dev ho. Ye kamzori nahi, taqat hai. AI app ka bada hissa wahi hai jo aap roz karte ho: API, database, queue, login, error, logs. Jawab ko baar-baar wahan se jodo.'],

  ['h', 'Jawab ka dhancha: 4 kadam'],
  ['p', 'Har technical sawaal par ye chaar kadam chalo:'],
  ['code', `1. SEEDHA JAWAB   ek line, sabse pehle
2. KYUN           wajah, 2-3 line
3. EXAMPLE        apni dukaan / apna project
4. TRADE-OFF      kab ye galat faisla hoga`],
  ['p', '**Seedha jawab pehle.** Kahani se shuru mat karo. Interviewer ko pehle 10 second mein pata chal jana chahiye ki aap kis taraf ho. Baaki sab uska saboot hai.'],
  ['p', '**[[trade-off]] sabse aakhir mein, par zaroor.** Yahi line junior aur senior jawab ka farq dikhati hai. "Agent lachila hai" sab bolte hain. "Par mehnga hai, dheema hai, aur test karna mushkil hai, isliye kadam pata hon to main seedha code likhunga" kam log bolte hain.'],
  ['p', 'Kitna lamba? 30 se 60 second. Us ke baad **chup ho jao.** Interviewer ko gehraai chahiye to woh [[follow-up]] poochega. Chuppi ajeeb lagti hai, isliye log bolte chale jaate hain aur apna accha jawab khud kharab kar dete hain.'],
  ['note', 'Ek aasan jugaad: jawab ke ant mein ek darwaza khula chhodo. "Isme kharche ka hisaab bhi mazedaar hai, chahein to bata sakta hun." Agla sawaal aksar wahin aata hai.'],

  ['h', 'Kamzor aur mazboot: RAG'],
  ['p', 'Sawaal: "[[RAG]] kya hai?"'],
  ['p', '**Kamzor:** "RAG matlab Retrieval Augmented Generation. Isme embeddings hote hain, vector database hota hai, cosine similarity se search hota hai, phir LLM ko dete hain."'],
  ['p', 'Galat kuch nahi hai. Par ye purzon ki list hai. **Kyun chahiye**, ye gayab hai.'],
  ['p', '**Mazboot:** "Model ko hamari company ka data nahi pata. RAG mein hum sawaal aane par pehle apne documents se kaam ke 5-8 tukde dhundhte hain, phir wahi tukde AI ko dekar kehte hain ki sirf inhi se jawab do. Fayda: document badla to model dobara sikhana nahi padta, aur source bhi dikha sakte hain. Kamzori: sahi tukda mila hi nahi, to AI kitna bhi accha ho, jawab galat hoga. Isliye main pehle search ko naapta hun, prompt ko baad mein."'],
  ['p', 'Farq dekho: chaar kadam poore hue. Aur aakhri line ne agla sawaal khud bula liya: "search kaise naapte ho?" Jiska jawab aapke paas taiyaar hai.'],

  ['h', 'Kamzor aur mazboot: bill'],
  ['p', 'Sawaal: "AI ka bill achanak 5 guna ho gaya. Kya karoge?"'],
  ['p', '**Kamzor:** "Sasta model laga dunga, aur caching kar dunga."'],
  ['p', 'Ye ilaaj hai, bina jaanch ke. Doctor aate hi dawai likh de to aap darr jaoge.'],
  ['p', '**Mazboot:** "Pehle usage ke log dekhunga: request badhi, ya har request ke token badhe? Request badhi to kaunsa user ya kaunsi loop. Input badha to shayad history ya poori product list jaa rahi hai. Output badha to lambe jawab. Phir usi jagah ka hal: limit, kam context, cache, ya aasan kaam par chhota model. Aur chhota model lagane se pehle [[test set]] par dekhunga ki quality giri to nahi."'],
  ['p', '**"Kya karoge" wale sawaal mein pehle naapo, phir theek karo.** Ye ek aadat das alag sawaalon mein kaam aati hai.'],

  ['h', 'Kamzor aur mazboot: fine-tuning'],
  ['p', 'Sawaal: "AI hamare product nahi jaanta. [[fine-tuning]] karein?"'],
  ['p', '**Kamzor:** "Haan, apne data par train karenge to woh sab seekh jayega."'],
  ['p', '**Mazboot:** "Product aur daam ke liye main fine-tuning nahi karunga. Daam roz badal sakte hain, aur sikhaya hua model purana daam poore bharose se bolega. Is data ke liye tool ya RAG sahi hai. Fine-tuning ka kaam andaaz sikhana hai: ek khaas format, ya ek chhote model se baar-baar wahi kaam karwana. Woh bhi tab, jab prompt aur examples se baat na bane."'],
  ['p', 'Yahan interviewer ne galat idea khud diya tha. **Haan mein haan mat milao.** Aaram se mana karo, wajah do, aur behtar raasta do. Asli kaam mein bhi aapse yahi chahiye.'],

  ['h', '"Nahi pata" accha kaise bolein'],
  ['p', 'Aisa sawaal aayega jo aapko nahi aata. Pakka aayega, kyunki AI mein har mahine kuch naya hota hai. Us waqt teen raaste hain.'],
  ['list', [
    '**Ghumana.** Sabse bura. Interviewer aksar ek follow-up mein pakad leta hai. Phir aapke sahi jawabon par bhi shak hota hai.',
    '**Sirf "nahi pata".** Imaandaar hai, par baat wahin khatam.',
    '**"Nahi pata, par..."** Ye sahi hai.',
  ]],
  ['p', 'Teesre ka dhancha: kya nahi pata, uske paas ka kya pata hai, aur kaise pata karoge.'],
  ['code', `"GraphRAG maine use nahi kiya. (nahi pata)

 Naam se lagta hai documents ke beech ke rishte
 bhi rakhte honge. Aam RAG maine banaya hai, aur
 usme kai document jodne wale sawaal mushkil
 hote hain. (paas ka pata)

 Main 20 aise sawaal par dono ko naap kar
 dekhunga ki fayda hai ya nahi. (kaise)"`],
  ['p', '"Naam se lagta hai" bolna zaroori hai. **Andaza lagao to batao ki andaza hai.** Hamare AI assistant se bhi hum yahi chahte hain: source nahi mila to "nahi pata" bolo (lesson 8). Khud par bhi wahi niyam lagao.'],

  ['h', 'Sawaal samajh nahi aaya to'],
  ['p', 'Seedha pooch lo. "Aap search ki speed ki baat kar rahe hain, ya poore jawab ki?" Ye kamzori nahi hai, asli kaam mein bhi aadhi galtiyan adhure sawaal se hoti hain.'],
  ['p', 'Sochne ke liye time bhi maang sakte ho. "Ek 10 second soch leta hun." Phir sach mein chup raho aur socho. "Umm, basically, actually" se bhara ek minute isse kahin bura lagta hai.'],

  ['h', 'Kya bigadta hai: 7 aam galtiyan'],
  ['list', [
    '**Naam ginana.** LangChain, Pinecone, CrewAI. Har naam par sawaal aa sakta hai. Jo use nahi kiya, uska naam mat lo.',
    '**Trade-off gayab.** Har cheez ke sirf fayde batana.',
    '**Har jagah agent.** "Invoice email karna hai" ka jawab agent nahi, seedha code hai.',
    '**Prompt ko suraksha samajhna.** "Prompt mein likh denge ki bada discount mat do." Prompt request hai, taala code mein hota hai (lesson 11).',
    '**Bina naape daava.** "Accuracy 95% thi." Kis par? Kitne sawaal? Naapa nahi, to number mat bolo.',
    '**"Hum" ke peeche chhupna.** "Humne banaya." Aapne kya kiya, woh bolo.',
    '**Bahas jeetna.** Interviewer galti bataye to pehle socho. "Haan, us case mein mera tarika tootega" bahut mazboot line hai.',
  ]],

  ['h', 'Ratna kab kaam NAHI karta'],
  ['p', 'Practice mein 30 taiyaar jawab hain. Unhe shabd-dar-shabd mat ratna. Teen wajah hain. Sawaal thoda ghoom kar aata hai aur ratta hua jawab fit nahi baithta. Doosre follow-up par ratta khatam ho jata hai. Aur ratta sunai de jata hai.'],
  ['p', 'Behtar: har jawab ke **3 shabd** yaad rakho. Jaise "RAG kya hai" ke liye: "data nahi pata, dhundho, search naapo". Baaki aap us waqt apni bhasha mein bolo. Har baar thoda alag niklega, aur yahi sahi hai.'],
  ['p', 'Ek cheez zaroor ratna: **chhote hisaab.** Input daam, output daam, 10 lakh token. Board par hisaab karte waqt formula dhundhna nahi chahiye.'],

  ['h', '7 din ka plan'],
  ['p', 'Roz lagbhag ek ghanta. Bol kar karna hai, padh kar nahi. Padhte waqt sab aata hua lagta hai.'],
  ['list', [
    '**Din 1: LLM basics (sawaal 1-6).** Bolo, phone par record karo, khud suno. Pehli baar bura lagega. Sabko lagta hai.',
    '**Din 2: RAG (7-12).** Saath mein lesson 5 se 8 ka "Ek minute mein dohrao".',
    '**Din 3: Agents (13-18).** Agent ka loop kagaz par bina dekhe likho.',
    '**Din 4: Production aur security (19-27).** Kharche ka hisaab 3 baar, alag number ke saath.',
    '**Din 5: Behaviour (28-30) aur project.** Lesson 23 ki script apne sach ke saath likho.',
    '**Din 6: Design.** Lesson 22 ka 45 minute ka mock, timer laga kar.',
    '**Din 7: Poora [[mock interview]].** 10 sawaal random. Jo atke, sirf wahi dobara. Phir jaldi so jao.',
  ]],
  ['p', 'Har jawab ko teen nishaan do: aata hai, atka, nahi aata. Agle din sirf aakhri do se shuru karo. Jo aata hai use baar-baar karna accha lagta hai, par usse kuch badhta nahi.'],
  ['p', 'Dost na mile to AI se mock karao: "Tum senior interviewer ho. Ek-ek sawaal poocho, mere jawab par ek mushkil follow-up do, ant mein sabse kamzor hissa batao." Bas dhyan rahe, AI ki tareef par zyada bharosa mat karna.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['p', 'AI ke sawaal bhi badle hain, aur har badlaav ki wajah ek problem thi.'],
  ['list', [
    '**Pehle: ML ke sawaal.** Model kaise seekhta hai, ganit, data. **Problem:** API aane ke baad bahut se log model banate nahi, use karte hain.',
    '**Phir: prompt ke sawaal.** Accha prompt kaise likhein. **Problem:** demo ban jata tha, par asli users ke saamne toot jata tha.',
    '**Ab: system ke sawaal bhi.** Galat jawab kaise pakdoge, kharcha kitna, kaun kya dekh sakta hai, [[prompt injection]] se kya hoga, [[latency]] kitni.',
  ]],
  ['p', 'Teesra hissa full-stack dev ka ghar hai. Ye kram mota hai, kuch jagah aaj bhi pehle wale sawaal hi aate hain. Isliye job ka description dhyan se padho: "ML Engineer" aur "AI Engineer" aksar alag kaam hote hain.'],

  ['h', 'Industry mein aaj'],
  ['p', '**Google.** Unki re:Work guide kehti hai ki sabse same sawaal poocho aur same scale par naapo. Kai sawaalon mein woh "sahi jawab" nahi, balki **sochne ka tarika** dekhna chahte hain: problem ko kaise khola, kaise hal tak pahunche. Isliye zor se socho.'],
  ['p', '**Anthropic (Claude banane wali company).** Unke candidate page par likha hai: taiyaari mein AI use karo, jawab practice karo. Par live interview mein AI nahi, jab tak woh khud na kahein. Take-home mein bhi yahi. **Seekh: har company ka niyam alag ho sakta hai, pehle pooch lo.** Chhup kar use karna sabse mehnga jhooth hai.'],
  ['p', '**Ek asli kahani jo jawab mein kaam aati hai: Air Canada, 2024.** Unke website chatbot ne ek yaatri ko refund ka galat niyam bataya. Company ne kaha ki chatbot apni baat ka khud zimmedaar hai. Tribunal nahi maana, aur company ko paise dene pade. "Galat jawab se kya farq padta hai?" ka isse accha jawab mushkil hai.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**"AI Engineer" ka matlab tay nahi.** Ek jagah prompt aur API, doosri jagah model training. Call par hi poocho ki roz ka kaam kya hoga.',
    '**Jawab jaldi purane hote hain.** Model, daam aur limit badalte hain. Jaise temperature: Claude ke naye model use lete hi nahi, par kai purani guide mein aaj bhi likha hai ki 0 kar do.',
    '**Interview kaam ka poora naap nahi.** Accha dev bhi kharab din par fail hota hai. Ek "nahi" ko apna report card mat samjho. Sawaal likh lo, agli baar woh taiyaar milega.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'Seedha jawab, kyun, example, trade-off. Phir chup.',
    '30 se 60 second. Gehraai follow-up mein.',
    '"Kya karoge" par pehle naapo, phir theek karo.',
    'Nahi pata: bolo, paas ka batao, kaise pata karoge batao.',
    'Jo use nahi kiya uska naam nahi, jo naapa nahi uska number nahi.',
    'Bol kar practice karo. Jo atka, bas wahi dobara.',
  ]],
  ['p', 'Ab "Practice" kholo. 30 sawaal hain. **Pehle zor se bolo, phir jawab kholo.** Sirf padhoge to lagega ki sab aata hai, aur interview mein pata chalega ki nahi aata tha.'],
];
