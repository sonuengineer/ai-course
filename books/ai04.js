// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  timeout: 'Zyada se zyada kitni der jawab ka intezaar karna hai. Uske baad haar maan lo.',
  backoff: 'Har nayi koshish se pehle pichhli baar se zyada rukna. Jaise 1, 2, 4 second.',
  jitter: 'Rukne ke time mein thoda random jodna, taaki sab ek saath wapas na aayein.',
  'retry-after': 'Response ka header jisme server khud batata hai ki kitne second baad aana.',
  idempotent: 'Aisa kaam jo do baar karne par bhi ek hi baar jaisa asar kare. Lift ka button jaisa.',
  'idempotency key': 'Ek kaam ki pakki pehchaan. Server wahi key dobara dekhe to kaam nahi dohrata, purana jawab de deta hai.',
  'circuit breaker': 'Ghar ke MCB jaisa. Baar-baar fail ho to thodi der ke liye call karna hi band.',
  'rate limit': 'Ek minute mein kitni request ya token allowed hain. Usse upar 429 error.',
  'backup model': 'Doosra AI model jo pehla na chale to jawab de.',
};

export const blocks = [
  ['h', 'Diwali ka season, shaam 7 baje'],
  ['p', 'Diwali se do hafte pehle. Dukaan par sabse zyada bheed. Theek usi shaam AI company ke server par bhi bheed hai. Quote assistant ki kuch call par jawab aata hai: 529, overloaded.'],
  ['p', 'Aapke code mein iska hal tha: "error aaye to 3 baar dobara koshish karo". Accha lagta hai. Par us shaam teen cheezein ek saath hui.'],
  ['list', [
    'Har sawaal par 3 nahi, **27** call ja rahi thi. Kisi ko pata nahi tha kyun.',
    'Customer 2 minute tak gol chakkar dekhte rahe, phir error mila.',
    'Ek customer ke **do order** ban gaye. 200 ki jagah 400 bottle book. Stock mein 350 hi thi.',
  ]],
  ['p', '**Retry dawai jaisi hai. Sahi matra mein ilaaj, bina soche to zeher.** Is chapter mein sahi matra seekhenge.'],

  ['h', 'Pehle timeout: kab tak ruko'],
  ['p', 'Error aana accha haal hai, kam se kam pata to chala. Bura haal hai kuch na aana. Isliye pehla faisla [[timeout]] hai.'],
  ['p', 'Claude ke SDK mein default timeout 10 minute hai. Aur timeout par woh khud 2 baar aur koshish karta hai. Hisaab lagao: 10 x 3 = **30 minute**. Itni der koi customer nahi rukta, par aapka PHP worker ruka rahega.'],
  ['code', `const client = new Anthropic({
  timeout: 30 * 1000, // 30 second, har koshish
  maxRetries: 1,
});`],
  ['p', 'Dhyan do: JavaScript mein ye millisecond hai, Python SDK mein second. Copy-paste mein ye galti aam hai.'],
  ['p', 'Bahut chhota bhi mat rakho. AI ka jawab 12 second mein aana tha aur aapne 10 par kaat diya, to kaam ho chuka, shayad paisa bhi laga, aur haath kuch nahi aaya. Phir retry, phir wahi. **Apne log mein dekho ki 100 mein 99 jawab kitni der mein aate hain, aur usse thoda upar rakho.**'],
  ['p', 'Stream (lesson 3) mein do alag timeout socho: pehla tukda kab tak aaye, aur do tukdon ke beech kitni khamoshi chalegi. TypeScript SDK mein timeout sirf pehle hisse par lagta hai, beech ki khamoshi ke liye streamIdleTimeout alag hai.'],

  ['h', 'Kis error par dobara, kis par nahi'],
  ['p', 'Ek hi sawaal poocho: **agar main theek yahi request thodi der baad bhejun, to kya nateeja badal sakta hai?** Dukaan band hai to kal aao. Galat pate par chitthi bheji hai to 10 baar bhejne se bhi nahi pahunchegi.'],
  ['code', `DOBARA KARO
429  rate limit, bahut tez bhej rahe ho
500  server ki apni galti
504  server ko der lag gayi
529  AI par bheed (Claude ka apna code)
timeout, connection toota

MAT KARO
400  request hi galat hai
401  key galat hai
403  ijaazat nahi
404  model ka naam galat
413  request bahut badi`],
  ['p', '429 mein ek chhupa hua case hai. Aam 429 [[rate limit]] ka hai, thoda ruko to chala jata hai. Par mahine ke kharche ki limit khatam ho jaye tab bhi Claude 429 hi deta hai, aur woh ruk kar theek nahi hota. Uski pehchaan: [[retry-after]] header nahi aata. Us par team ko alert bhejo.'],
  ['p', 'Aur 200 ke saath aaya kharab jawab (kata hua, ya galat JSON) in sab mein nahi hai. Uske niyam lesson 1 aur 2 mein hain.'],

  ['h', 'Kitna rukna hai'],
  ['p', 'Turant dobara bhejna bheed mein aur bheed badhana hai. Isliye har baar pehle se zyada ruko. Ise [[backoff]] kehte hain:'],
  ['code', `koshish 1  fail  -> 1 second ruko
koshish 2  fail  -> 2 second ruko
koshish 3  fail  -> 4 second ruko`],
  ['p', 'Par ek chhed hai. Maan lo 7:00:00 par AI ek pal ke liye band hua aur 300 customer ki call ek saath fail hui. Sab ka code same hai. To 7:00:01 par 300 call ek saath. Phir 7:00:03 par sab ek saath. **Aapne bheed hatayi nahi, use time-table de diya.**'],
  ['p', 'Hal: thoda random jodo. Ise [[jitter]] kehte hain. Koi 0.6 second rukega, koi 0.9. School ki chhutti mein sab bachche ek saath gate par na aayein, isliye class alag-alag chhodte hain.'],
  ['code', `const full = 1000 * 2 ** attempt;   // 1, 2, 4 s
const wait = full / 2 + Math.random() * full / 2;`],
  ['p', 'Yahan kam se kam aadha time pakka rukte hain, baaki random. AWS ne simulation mein paaya ki poora time random rakhna server par aur kam bojh daalta hai. Dono theek hain, bina jitter wala nahi.'],
  ['p', 'Aur server khud bata de to andaza mat lagao. **retry-after: 20 likha hai to 20 second hi ruko.** Usse pehle bhejoge to phir 429 milega.'],

  ['h', 'SDK pehle se retry kar raha hai'],
  ['p', 'Ab 27 ka raaz. Claude ka SDK connection error, timeout, 408, 409, 429 aur 5xx par khud 2 baar dobara koshish karta hai. Yaani 3 koshish, backoff aur jitter ke saath, retry-after maan kar. Aapne pata kiye bina apna loop upar se laga diya:'],
  ['code', `SDK ki koshish          3
x aapka loop            3
x Laravel job ($tries)  3
                       --
ek sawaal par call     27`],
  ['p', 'Retry judte nahi, **guna hote hain.** Amazon ke engineers ne yahi hisaab 5 parat ke liye dikhaya hai: har parat 3 koshish kare to sabse neeche wale database par 243 guna bojh. Beemar server ko theek hone ka mauka hi nahi milta.'],
  ['note', 'Niyam: retry sirf ek parat kare. AI call ke liye aksar SDK hi kaafi hai. Apna loop likhna hi hai to SDK mein maxRetries: 0 kar do.'],

  ['h', 'Do baar ho gaya to?'],
  ['p', 'Timeout ka sabse khatarnak jhooth: "kaam nahi hua". Sach ye hai ki **aapko pata nahi ki hua ya nahi.** Aapne order banane ki request bheji, server ne order bana diya, par "ho gaya" wala jawab raaste mein kho gaya. Aap retry karte ho. Doosra order.'],
  ['p', 'AI se sirf text maangna do baar ho jaye to nuksaan bas paise ka hai. Khatra tools mein hai (lesson 9): order banao, email bhejo, payment lo. Inhe [[idempotent]] banana padta hai.'],
  ['p', 'Tarika: har kaam ki ek pakki pehchaan, [[idempotency key]]. Pehli koshish se **pehle** banao, aur har retry mein wahi bhejo. Server key dekhta hai: "ye to kar chuka", aur purana jawab lauta deta hai. Stripe jaise payment API mein ye pehle se hai.'],
  ['code', `// apne database mein: message_id par unique index
$order = Order::firstOrCreate(
  ['message_id' => $message->id],
  ['item' => 'steel bottle', 'qty' => 200],
);`],
  ['p', 'Do jaal. Key retry ke **andar** mat banao, warna har baar nayi banegi aur fayda zero. Aur key AI ke likhe text se mat banao, kyunki retry par AI alag shabd likh sakta hai. Customer ke message ka id sabse accha hai. Unique index bhi zaroori hai, warna ek hi pal mein aayi do request dono "nahi mila" dekh sakti hain.'],

  ['h', 'Total time ka budget'],
  ['p', 'Har koshish ka timeout 30 second, 3 koshish, beech mein rukna. Jod lo: 90 second se upar. Customer ke liye ye "band" hi hai.'],
  ['p', 'Isliye upar ek aur ghadi rakho: poore kaam ke liye, maan lo 40 second. Har koshish se pehle dekho ki kitna bacha hai. **retry-after 60 kahe aur aapke paas 15 second bache hon, to ruko mat.** Seedha backup par jao, ya saaf mana karo.'],
  ['p', 'Budget kaam ke hisaab se ho. Chat: 30-40 second. Raat ka report: 1 ghanta bhi theek. Aur dhyan rahe, Laravel job ka timeout is poore budget se bada ho, warna job beech mein maar di jayegi.'],

  ['h', 'Backup model'],
  ['p', 'Retry chhoti rukawat ke liye hai. AI do ghante band ho to 3 baar ya 30 baar, sab bekaar. Tab chahiye [[backup model]]. Do darje:'],
  ['list', [
    '**Usi company ka doosra model.** Sabse aasan, format same. Ek model par bheed ho to kaam aata hai. Poori company band ho to nahi.',
    '**Doosri company ka model.** Poori outage mein bhi chalta hai. Par alag SDK, alag tool format, alag aadat.',
  ]],
  ['p', 'Muft kuch nahi. Jis prompt ko aapne ek model par test kiya, woh doosre par thoda alag bolega. Isliye **backup ko bhi usi test set se guzaaro** (lesson 14), aur mahine mein ek baar jaan-boojh kar chala kar dekho. Bina test ka backup, bina hawa ki stepney hai.'],
  ['p', 'Stream mein ek niyam: pehla shabd dikhne se pehle hi model badlo. Aadha jawab ek model ka aur aadha doosre ka, customer ko ajeeb lagega.'],
  ['p', 'Claude API mein fallbacks naam ki ek setting bhi hai. Naam se dhokha mat khana: woh tab ke liye hai jab model suraksha ki wajah se mana kare. Bheed ya server error par woh kaam nahi karti, uska backup aapko likhna hai.'],
  ['p', 'Aur jab backup bhi na chale? Aakhri seedhi AI nahi hai: "Abhi system par bheed hai. Aapka sawaal mil gaya hai, 30 minute mein team jawab degi." Message database mein, kaam queue mein. **Accha system band hone par bhi tameez se band hota hai.** Aur 30 minute tabhi likho jab team sach mein kar sake.'],

  ['h', 'Circuit breaker, chhote mein'],
  ['p', 'AI 20 minute se band hai. Phir bhi har naya customer pehle 3 koshish ka intezaar karta hai, tab backup par jata hai. Bekaar mein. [[circuit breaker]] ye yaad rakhta hai:'],
  ['list', [
    '**Band (closed):** bijli chal rahi hai. Call jaati hain, fail gine jaate hain.',
    '**Khula (open):** bahut fail hue. Ab kuch der call hi nahi karte, seedha backup.',
    '**Aadha khula (half-open):** thodi der baad ek call bhej kar dekho. Chali to wapas chalu.',
  ]],
  ['p', 'Fail ki ginti sabke liye common jagah rakhni padti hai, jaise Redis. PHP mein har request nayi hoti hai, uske variable mein ginti tikti nahi.'],

  ['h', 'Kab NAHI use karna'],
  ['list', [
    '**Jaldi nahi hai.** Raat ke 5,000 description? Turant retry mat karo, job ko 10 minute baad dobara queue mein daalo.',
    '**Customer ja chuka.** Stop daba diya ya tab band. Uske liye retry karna paisa jalana hai.',
    '**Kaam idempotent nahi, aur key bhi nahi.** Payment par timeout aaya to pehle status poocho, andhi retry mat karo.',
    '**Chhoti app.** Din mein 50 sawaal hain to circuit breaker aur doosri company mat jodo. SDK ki retry, sahi timeout aur ek saaf message kaafi hai.',
  ]],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['p', 'Ye sab AI se bahut purana hai. Har kadam pichhle ki problem ka hal hai:'],
  ['list', [
    '**Turant retry.** **Problem:** beemar server par aur bojh.',
    '**Backoff.** Ruk kar koshish. **Problem:** sab ek saath ruke, sab ek saath aaye.',
    '**Jitter.** Sab alag time par. **Problem:** server lambe samay band ho to bhi har koi koshish karta raha.',
    '**Circuit breaker.** Michael Nygard ki kitaab "Release It" se mashhoor hua. Kuch der call hi mat karo. **Problem:** phir customer ko kya dein?',
    '**Backup model.** AI mein ye aasan hua, kyunki kai company ke model lagbhag same kaam kar lete hain.',
  ]],

  ['h', 'Industry mein aaj'],
  ['p', '**OpenAI, 9-10 June 2025.** Server ke ek aam update ne bahut se GPU machine ka network hata diya. Unki report ke hisaab se API par sabse bure waqt lagbhag 25% call fail hui, aur poora theek hone mein lagbhag 13 ghante lage.'],
  ['p', 'Ab hisaab: 25% fail ho aur har koshish alag kismat ho, to teeno koshish fail hone ka chance 0.25 x 0.25 x 0.25, yaani lagbhag 1.6%. **Aadhi-adhuri outage mein retry kamaal karti hai.** Par asli koshish alag kismat nahi hoti. Jo hissa poora band hai, uske liye retry nahi, backup chahiye.'],
  ['p', '**Assembled (customer support software), June 2025.** Pehle outage par engineer haath se model badalte the, 5 minute se zyada lagte the. Phir apne aap badalne wala system banaya: error ya timeout aaye to usi darje ka agla model. Unke mutabik ab ye second se bhi kam mein hota hai. Keemat bhi batayi: har prompt do model par test karna padta hai, to prompt ka kaam 20-30% badh gaya.'],
  ['p', '**Salesforce Agentforce, October 2025.** 60 second mein 40% ya zyada call fail hon to circuit breaker saari traffic doosri jagah bhej deta hai, aur 20 minute baad wapas dekhta hai. Dono companies ye apne product ke blog mein likhti hain, to tareef wale number ko unka apna daava samjho.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**Dheema, par band nahi.** Error nahi aata, bas 4 second ki jagah 25 lagte hain. Kab haar maanein? Iska pakka number kisi ke paas nahi.',
    '**Backup ki quality.** Jawab aa gaya, par thoda kharab. Error rate hara hai, customer naraaz. Kis model ne jawab diya, ye har jawab ke saath log karo.',
    '**Sab ek saath backup par.** Badi outage mein sab doosri company par bhaagte hain, aur aapki limit wahan chhoti ho sakti hai. Pehle se badhwa kar rakho.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'Timeout khud tay karo. Default 10 minute hai, aur retry se guna hota hai.',
    '429, 5xx, 529, timeout: dobara. 400, 401: code theek karo.',
    'Ruko: retry-after mile to wahi, warna backoff aur jitter.',
    'Retry ek hi parat kare. 3 x 3 x 3 = 27.',
    'Timeout ka matlab "nahi hua" nahi. Order par idempotency key.',
    'Lambi outage: backup model, phir saaf message. Total time ka budget rakho.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Jo atke, us hisse par wapas jao. Phir "Practice" mein jaakar callWithRetry khud likho, backup ke saath.'],
];
