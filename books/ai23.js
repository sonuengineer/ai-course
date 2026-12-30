// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  STAR: 'Situation, Task, Action, Result. Kissa sunane ka dhancha: haalat, zimmedari, kya kiya, kya nikla.',
  loop: 'AI se poocho, tool chalao, nateeja wapas do, dohrao. Jab tak jawab na mile ya limit na aaye.',
  approval: 'Kaam tab tak ruka rahe jab tak insaan haan na kahe.',
  trace: 'Ek baatcheet ka poora record: kaunsa tool kab chala, kya aaya, kitne token lage.',
  wpm: 'Words per minute. Ek minute mein kitne shabd bole.',
  'fake AI': 'AI ki jagah scripted function, jo har baar same jawab de. Test aur demo ke liye.',
};

// Script ek hi jagah likhi hai. "Practice" ka demo bhi yahin se uthata hai.
export const scripts = {
  short: {
    problem: 'Maine seekhne ke liye ek quote assistant banaya hai, live nahi hai. Gifting dukaan mein quote ke liye stock, daam aur discount alag-alag dekhna padta hai.',
    solution: 'Mera agent customer ka message padhta hai, tool se stock aur daam laata hai, aur quote banata hai.',
    decision: 'Sabse zaroori faisla: 10% se upar discount par manager ki approval lagti hai, aur ye rok code mein hai, prompt mein nahi.',
  },
  long: {
    problem: 'Maine ek quote assistant banaya hai. Pehle hi bata dun, ye seekhne wala project hai, asli customer par nahi chala. Problem ye thi: corporate gifting mein customer likhta hai, "200 steel bottle, 300 se kam mein". Jawab dene ke liye kisi ko stock dekhna, daam dekhna, discount sochna aur quote likhna padta hai.',
    solution: 'Mera assistant ye kaam ek loop mein karta hai. React mein chat hai, Laravel mein agent. AI ke paas 3 tool hain: check_stock, get_price aur create_quote. AI tool maangta hai, mera code chalata hai aur nateeja wapas deta hai. Zyada se zyada 6 kadam, uske baad kaam insaan ke paas. Har call ka usage aur trace database mein save hota hai.',
    decision: 'Sabse mushkil faisla discount ka tha. Aasan tha ki prompt mein likh dun, bada discount mat dena. Par prompt sirf request hai, AI maan bhi sakta hai, nahi bhi. Isliye niyam create_quote tool ke andar daala. 10% se upar ho to quote ruk jata hai aur manager ki approval maangta hai. Nuksaan ye ki bade quote mein der hoti hai. Mujhe ye sauda sahi laga.',
    failure: 'Ek galti bhi hui. Shuru mein AI baar-baar stock hi pooch raha tha. Pehle maine prompt ko dosh diya. Phir messages dekhe, to tool ka nateeja usme joda hi nahi gaya tha. Ek line ka fix tha.',
    learning: 'Seekh ye mili: AI ajeeb kare to pehle dekho ki use bheja kya gaya. Default mein nakli AI chalta hai, taaki test har baar same aayein. Agla kadam hai asli sawaalon ka test set. Aap chahein to discount wala code dikhaun?',
  },
};

export const blocks = [
  ['h', '"Apne project ke baare mein batao"'],
  ['p', 'Bahut se interview mein ye sawaal aata hai, aur aksar shuru mein hi. Aap 2 hafte lagakar quote assistant bana chuke ho. Muh khulta hai aur nikalta hai:'],
  ['p', '"To maine Laravel use kiya, React use kiya, phir MySQL hai, Tailwind hai, phir AI ki API lagayi, phir ek table banayi quotes ki, phir ek aur table..." 4 minute baad interviewer ki aankhein laptop par hain.'],
  ['p', 'Socho dukaan mein customer poochta hai "ye bottle kaisi hai?" Aap factory ki machine ka naam nahi batate. Aap kehte ho: "Chai 6 ghante garam rehti hai, logo dhulne se nahi jaata." **Pehle kaam, phir andar ki baat.** Project bhi aise hi batana hai.'],
  ['p', 'Is chapter mein hum lesson 20 wale project ki kahani banayenge: 30 second wali aur 2 minute wali. Aur ek niyam sabse upar rahega: **har line sach ho.**'],

  ['h', 'Dhancha: 5 hisse'],
  ['p', 'Kissa sunane ka ek mashhoor dhancha hai, [[STAR]]. MIT ka career office iska bantwara aisa batata hai: Situation 20%, Task 10%, Action 60%, Result 10%. Yaani zyada time **aapne kya kiya** par. Hum isi ko AI project ke liye thoda badalte hain:'],
  ['code', `1. problem    kiska kya dard tha       25 sec
2. solution   kaise chalta hai         30 sec
3. decision   ek mushkil faisla        30 sec
4. failure    kya toota, kaise pakda   15 sec
5. learning   seekha, aage kya         20 sec
                              kul  2 minute`],
  ['p', 'Result kahan gaya? Seekhne wale project mein "sales 30% badhi" jaisa kuch hota hi nahi. Isliye uski jagah imaandaari se "kya seekha, aage kya" aata hai. Agar aapka project sach mein log use karte hain, to wahan asli nateeja bolo.'],
  ['p', 'Dhyan do, 5 mein se 2 hisse faisla aur galti hain. Interviewer yahin se samajhta hai ki kaam aapne khud kiya.'],

  ['h', 'Ghadi: kitne shabd'],
  ['p', 'VirtualSpeech, National Center for Voice and Speech ke hawale se, likhta hai ki America mein aam baatcheet lagbhag 150 [[wpm]] hoti hai. Presentation ke liye 100 se 150. Main 130 maan kar chalta hun, kyunki aap soch kar bhi bologe.'],
  ['code', `30 second:  130 x 0.5 =  65 shabd
2 minute:   130 x 2   = 260 shabd`],
  ['p', 'Ye andaza hai. Apni raftaar naapo: script phone par record karo, shabd gino, time se bhaag do. Interview mein aksar log tez bolte hain, isliye script ko poora 2 minute mat bharo.'],

  ['h', '30 second wali script'],
  ['p', 'Ye tab, jab recruiter phone par poochhe, ya "apna parichay do" ke beech project aaye.'],
  ['note', Object.values(scripts.short).join(' ')],
  ['p', 'English mein interview ho to:'],
  ['note', 'I built a quote assistant as a learning project. It has not been used by real customers. In corporate gifting, making a quote means checking stock, price and discount in different places. My agent reads the customer message, calls tools for stock and price, and creates the quote. The key decision: it cannot give more than 10% discount without manager approval, and that rule is in code, not in the prompt.'],

  ['h', '2 minute wali script'],
  ['p', 'Ise ratna nahi hai. Har hisse ka pehla vaakya yaad rakho, baaki apni bhasha mein bolo.'],
  ['p', `**Problem.** ${scripts.long.problem}`],
  ['p', `**Solution.** ${scripts.long.solution}`],
  ['p', `**Decision.** ${scripts.long.decision}`],
  ['p', `**Failure.** ${scripts.long.failure}`],
  ['p', `**Learning.** ${scripts.long.learning}`],
  ['p', 'Aakhri line dekho. Woh ek sawaal hai, aur interviewer ko us jagah le jaati hai jahan aap sabse mazboot ho.'],
  ['note', 'Ye namoona hai. 6 kadam, 10%, 3 tool: apne code mein kholkar dekho ki yahi hain ya nahi. Galti wali kahani lesson 9 ke "Practice" mein aap khud chala kar dekhte ho. Aapke saath kuch aur toota tha to wahi sunao, woh behtar hai.'],

  ['h', 'Mushkil faisla kaise chunein'],
  ['p', '"Laravel ya Node" mushkil faisla nahi hai. Accha faisla woh hai jisme dono taraf kuch khona tha. Dhancha: **do raaste, maine ye chuna, kyunki ye, aur nuksaan ye hua.**'],
  ['p', 'Is project mein teen acche ummeedwar hain:'],
  ['list', [
    '**Discount ka niyam kahan?** Prompt mein ya code mein. Code chuna, nuksaan: bade quote mein der.',
    '**Agent ya seedha code?** Agent chuna, kyunki stock kam ho to raasta badalta hai. Nuksaan: mehnga aur test karna mushkil.',
    '**Test asli AI se ya [[fake AI]] se?** Fake chuna, kyunki har baar same aur muft. Nuksaan: asli AI ki galtiyan isme nahi dikhti.',
  ]],
  ['p', 'Ek chuno aur use andar tak jaano. Follow-up wahin aayega: "[[approval]] ke beech daam badal gaya to?"'],

  ['h', 'Galti kaise sunayein'],
  ['p', 'Aise "galti" mat sunao jo asal mein tareef ho: "main zyada perfect kaam karta hun." Sab pehchante hain. Asli bug sunao, chaar line mein: kya dikha, pehle kya galat socha, asli wajah kaise mili, ab kya alag karte ho.'],
  ['p', '"Pehle maine prompt ko dosh diya" wali line hatana mat. Galat andaza maanna dikhata hai ki aap sach bol rahe ho, aur ki aap andaze se saboot tak pahunchna jaante ho. Yahan saboot [[trace]] ya messages ki list thi.'],

  ['h', 'Number: sirf jo naapa'],
  ['p', 'Internet kahega "resume mein number daalo". Sahi hai, par do tarah ke number sach hote hain:'],
  ['list', [
    '**Jo code mein likhe hain:** 3 tool, 6 kadam ki limit, 10% ki hadd. Koi bhi file khol kar dekh sakta hai.',
    '**Jo aapne naape:** "20 test sawaal mein 17 par sahi quote bana." Tabhi, jab aapne sach mein 20 chalaye hon. Tareeka bhi yaad ho.',
  ]],
  ['p', 'Teesri tarah ka mat bolo: "quote ka time 70% kam hua." Kisne naapa? Pehle kitna tha? Kitne quote par? Do sawaal mein baat khul jaati hai, aur phir aapki sachchi baaton par bhi shak hota hai.'],
  ['p', 'Number chahiye? To bana lo. Shaam ko 20 message chalao, sahi-galat likho, har quote ka kharcha usage se nikalo. Ek ghante mein aapke paas **asli** number hai, chahe chhota ho. "20 mein 14, aur 6 kyun fail hue" kisi bhi "95%" se zyada dilchasp hai.'],

  ['h', '"Ye to bas learning project hai"'],
  ['p', 'Ise chhupana nahi hai, aur iske liye maafi bhi nahi maangni. Ek baar, seedhe, shuru mein bol do. Phir aage badho.'],
  ['code', `MAT BOLO   "Bas chhota sa practice hai, kuch khaas
            nahi, sorry"
MAT BOLO   "Hamare customers ise use karte hain"
            (jab koi nahi karta)
BOLO       "Seekhne wala project hai. Isme maine
            approval aur limit par dhyan diya,
            kyunki asli dukaan mein wahi lagega."`],
  ['p', 'MIT ka career page bhi saavdhan karta hai: sach ko modna risky hai, kyunki baat aapke resume ya aapke referral ki baat se alag nikal sakti hai. Aur seedhi baat: naukri mil bhi gayi to pehle mahine mein wahi kaam karna padega jiska jhootha daava kiya tha.'],
  ['p', 'Code AI ki madad se likha? Poocha jaye to haan bolo, aur batao kaunsa hissa, aur aapne kya jaancha. Agar kisi hisse ko samjha nahi sakte, to use script mein mat rakho. Pehle samjho.'],

  ['h', 'Role ke hisaab se badlo'],
  ['p', 'Sach wahi rehta hai, roshni alag jagah padti hai. Problem aur learning same, beech ka hissa badalta hai:'],
  ['list', [
    '**Frontend role:** jawab tukdon mein dikhana, "stock dekh raha hun" jaisa status, approval ka intezaar kaise dikhta hai, aur error par user ko kya milta hai. Faisla: kya turant dikhaun, kya check ke baad.',
    '**Backend role:** tool ke andar validation, approval ki state, ek quote do baar na bane, usage aur trace ki table. Faisla: niyam code mein.',
    '**AI role:** agent ka [[loop]], tool ki description, fake AI se test, aage asli test set. Faisla: agent kyun, seedha code kyun nahi.',
  ]],
  ['p', 'Sirf wahi hissa bolo jo aapne sach mein banaya. Streaming nahi banayi to frontend wali kahani mein uska naam nahi, "aage ye jodunga" mein aa sakta hai.'],

  ['h', 'Resume ki line'],
  ['p', 'Dhancha: kya banaya + kaise + ek khaas faisla. Teen line kaafi hain:'],
  ['code', `Quote Assistant (learning project, 2026)
- Laravel + React app: AI agent customer ke
  message se stock, daam dekh kar quote banata hai
- 10% se upar discount par manager approval,
  niyam prompt mein nahi, tool ke code mein
- 6 kadam ki limit, har call ka usage aur trace
  save, tests ke liye scripted fake AI`],
  ['p', '"learning project" likhne se line kamzor nahi hoti, saaf hoti hai. English resume ho to seedha anuvaad kar do. GitHub ka link do, aur README mein chalane ka tarika ho. Link khole aur project na chale, isse bura kuch nahi.'],

  ['h', 'Kya bigadta hai'],
  ['list', [
    '**Tech ki list.** Pehle 30 second mein problem nahi aayi to sunne wala kho gaya.',
    '**4 minute.** Follow-up ka time khud kha gaye.',
    '**"Hum" ki kahani.** Akela project hai to "maine". Team thi to saaf batao ki aapka hissa kya tha.',
    '**Demo ka bharosa.** Internet band, API key khatam. Fake AI wala mode ya chhota recording taiyaar rakho, aur bata do ki ye fake AI hai.',
    '**Ratta.** Beech mein sawaal aa gaya to wapas nahi aa pate. Hisse yaad rakho, shabd nahi.',
  ]],

  ['h', '2 minute kab NAHI bolna'],
  ['p', 'Interviewer ne poocha "isme AI kahan hai?", to poori kahani mat sunao, usi sawaal ka jawab do. Recruiter ki pehli call par 30 second kaafi hain. Aur agar aapka job wala koi asli project role se zyada milta hai, to pehle woh sunao, ye doosra. Asli users wala chhota kaam aksar bade learning project se bhaari padta hai.'],

  ['h', 'Industry mein aaj'],
  ['p', '**Amazon.** Unki interview guide STAR dhancha batati hai, aur kehti hai ki team ke kaam mein bhi "we" nahi, "I" bolo, taaki aapka hissa dikhe. Unke recruiters ki list mein ek salah ye bhi hai: apni naakaamiyon se mat bhaago. Yaani upar wala failure hissa sirf hamari pasand nahi hai.'],
  ['p', 'Us guide ke example mein "40%" jaisa number bhi hai. Theek hai, jab woh aapne sach mein naapa ho.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**Learning project ka wazan.** Kuch companies ise poora maanti hain, kuch sirf job experience ginti hain. Ye aapke haath mein nahi hai.',
    '**"AI ne likha hoga."** Ye shak ab aam hai. Iska ek hi jawab hai: koi bhi file khol kar samjha dena.',
    '**2 minute mein sab nahi aata.** Kuch accha chhootega hi. Woh follow-up ke liye bachao.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'Problem, solution, decision, failure, learning.',
    '2 minute lagbhag 260 shabd, 30 second lagbhag 65.',
    'Ek faisla: do raaste, kyunki, aur nuksaan.',
    'Ek asli galti: pehla galat andaza bhi batao.',
    'Number sirf code wale ya naape hue.',
    'Learning project hai, ye ek baar seedhe bolo, phir aage badho.',
  ]],
  ['p', 'Ab "Practice" mein script jaanchne wala function banao, phir usi mein apni script daalo. Aur asli practice: phone par record karo, suno, 3 baar.'],
];
