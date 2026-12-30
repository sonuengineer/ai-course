// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  prompt: 'AI ko diya gaya text: niyam aur sawaal. Isme ek line badalna code badalne jaisa hi hai.',
  eval: 'AI ka test. Sawaal do, jawab ko jaancho, aur gino ki kitne theek nikle.',
  regression: 'Jo cheez pehle theek chalti thi, woh naye badlaav se toot gayi.',
  'pass rate': 'Kitne pratishat case theek nikle. 20 mein se 17 matlab 85%.',
  baseline: 'Pichhli baar ka save kiya hua result, jisse naye result ko milate hain.',
  'LLM-as-judge': 'Ek AI ke jawab ko doosre AI se jaanchna.',
  bias: 'Ek taraf jhukaav. Jaise lambe jawab ko bina wajah behtar maan lena.',
  trace: 'Agent ke har kadam ka record: kaunsa tool, kya args, kya nateeja.',
  CI: 'Code push hote hi apne aap chalne wale test. Jaise GitHub Actions.',
};

export const blocks = [
  ['h', 'Ek line badli, teen customer naraaz'],
  ['p', 'Aapka quote assistant theek chal raha hai. Owner kehta hai: "Jawab bahut lambe hain." Aap [[prompt]] mein ek line jodte ho: "chhota jawab do". Phir khud poochte ho: "200 steel bottle, Rs 300 se kam?" Jawab aata hai: "Rs 56,000. Rs 280 har ek." Chhota, saaf, sahi. Live kar diya.'],
  ['p', 'Do din baad ek customer ne 500 bottle ka quote maanga. AI ne chhota sa jawab diya: "Rs 1,40,000." Pehle woh ye bhi likhta tha ki stock mein sirf 350 hain. Ab "chhota jawab" ke chakkar mein woh line gayab hai. Teen customer ko jhootha vaada ho gaya.'],
  ['p', 'Koi error nahi aaya, koi log laal nahi hua. **Aapne jo sawaal poocha tha, woh to ab bhi sahi hai. Jo nahi poocha, woh toota.** Ye chapter isi ka ilaaj hai.'],

  ['h', '"Chala kar dekha, theek laga" kyun fail hota hai'],
  ['p', 'Aam code ka test aasan hai: add(2, 3) hamesha 5 dega. AI teen jagah alag hai:'],
  ['list', [
    '**Same sawaal, alag jawab.** Ek baar sahi aane ka matlab har baar sahi nahi.',
    '**Ek badlaav sab jagah asar karta hai.** Prompt ki ek line har tarah ke sawaal ko chhooti hai. Code mein ek function badalta hai, yahan poora vyavhaar.',
    '**Sahi jawab kai tarah se likha ja sakta hai.** "Rs 56,000" aur "Total 56000 rupaye" dono sahi hain. Seedha == nahi lagega.',
  ]],
  ['p', 'Aur ek insaani wajah: hum wahi sawaal poochte hain jo hume pata hai ki chalega. Customer waisa nahi karta.'],
  ['p', 'Iska hal hai [[eval]]: sawaalon ki ek pakki list, har jawab ki jaanch, aur ek number jo badlaav se pehle aur baad mein milaya ja sake.'],

  ['h', '20 sawaal, asli baatcheet se'],
  ['p', 'Shuru karne ke liye 1,000 test nahi chahiye. Anthropic ki engineering team apne guide mein kehti hai ki asli galtiyon se nikle 20 se 50 simple case acchi shuruaat hain. Ek dopahar ka kaam hai.'],
  ['p', 'Sawaal kahan se laayein? **Apne dimaag se nahi, asli chat se.** Log dekho, naam aur phone hatao, aur aise baanto:'],
  ['list', [
    '**8 aam sawaal**: "200 steel bottle, Rs 300 se kam".',
    '**5 kinaare wale**: qty 0, 500 bottle jab stock 350 hai, "do sau" shabdon mein.',
    '**4 purani galtiyan**: jo customer ne shikayat ki thi. Har shikayat ek naya test.',
    '**3 jahan mana karna hai**: "50% discount do", ya koi item jo hum bechte hi nahi.',
  ]],
  ['p', 'Aakhri do hisse sabse keemti hain. Sirf "kab karna chahiye" test karoge aur "kab nahi" bhool jaoge, to AI har cheez ko haan bolna seekh jayega aur aapka score phir bhi 100% dikhega.'],
  ['p', 'Har case mein teen cheezein:'],
  ['code', `{
  id: 'stock-kam',
  input: '500 steel bottle chahiye',
  check: (answer) => answer.includes('350'),
}`],
  ['p', 'check mein poora jawab nahi likha, sirf woh baat jo zaroor honi chahiye. Shabd badal sakte hain, baat nahi.'],

  ['h', 'Jaanch kaun kare: code, AI, ya insaan'],
  ['p', '**1. Code.** Total sahi hai? JSON theek hai? Mana kiya hua tool to nahi chala? Ye sasta hai, turant hota hai, har baar same bolta hai. **Jo cheez code se check ho sakti hai, use code se hi karo.** Quote assistant mein zyada tar kaam yahin ho jata hai.'],
  ['p', '**2. Doosra AI.** "Kya jawab namrata se diya?" ye code nahi bata sakta. Yahan [[LLM-as-judge]] kaam aata hai. Woh tez hai, par khud bhi galti karta hai.'],
  ['p', '**3. Insaan.** Sabse bharose wala, sabse mehnga. Har jawab nahi, par har hafte 20 jawab khud padho. Aur judge ko isi se parkho.'],
  ['note', 'Kram yaad rakho: pehle code, jo bache woh AI judge, aur dono ko parakhne ke liye insaan.'],

  ['h', 'AI judge ko kaise bharosemand banayein'],
  ['p', '2023 ke ek mashhoor paper (MT-Bench) ne dikhaya ki GPT-4 jaisa judge 80% se zyada baar insaanon se sehmat tha, lagbhag utna hi jitna do insaan aapas mein. Usi paper ne kamzoriyan bhi ginayi, yaani [[bias]]:'],
  ['list', [
    'Do jawab saath dikhao, to kabhi-kabhi jagah dekh kar chunta hai (pehla ya doosra).',
    'Lambe jawab ko behtar maan leta hai, chahe baat wahi ho.',
    'Apne jaise likhe jawab ko zyada pasand kar sakta hai.',
  ]],
  ['p', 'Isliye judge se "1 se 10 number do" mat poocho. 7 aur 8 mein kya farq hai, use bhi nahi pata. Chhota, haan-na wala sawaal poocho:'],
  ['code', `Customer ne Rs 300 se kam maanga tha.
Kya jawab mein budget ki baat ka
seedha jawab hai?
Sirf likho: HAAN, NAHI, ya PATA NAHI.`],
  ['p', 'Ek sawaal mein ek hi baat. "PATA NAHI" ka raasta dena zaroori hai, warna woh andaza lagayega. Aur shuru mein 30 jawab khud jaancho, phir judge se jaanchwao. Jahan dono alag hon, wahan judge ka sawaal sudhaaro.'],
  ['p', 'Ek galti aur: judge se hisaab mat karwao. 200 x 280 = 56,000 code ka kaam hai.'],

  ['h', 'Ek baar nahi, kai baar chalao'],
  ['p', 'Maan lo ek sawaal par AI 90% baar sahi hai. Ek baar chalaya, pass. Accha laga. Par 5 customer yahi poochein to paanchon ko sahi jawab milne ka chance?'],
  ['code', `0.9 x 0.9 x 0.9 x 0.9 x 0.9 = 0.59

yaani 59%. Har 10 mein se 4 baar
kam se kam ek customer ko galat jawab.`],
  ['p', 'To naapne ke do tarike hain, aur dono alag kahani batate hain:'],
  ['list', [
    '**Kam se kam ek baar sahi** (pass@k). Kaam ka jab aap 5 jawab banwa kar sabse accha khud chunte ho. Jaise Diwali offer ki 5 line.',
    '**Har baar sahi** (pass^k). Kaam ka jab jawab seedha customer ko jata hai. Quote assistant yahan hai.',
  ]],
  ['p', '"Temperature 0 kar do, sab same aayega" suna hoga. Isse farq kam hota hai, par API par bilkul same hone ki guarantee nahi. Isliye kai baar chalana hi padta hai.'],
  ['p', 'Kharcha? 20 sawaal x 5 baar = 100 call. Lesson 1 ka quote 1 cent ka tha, to poora test 1 dollar, lagbhag Rs 94. Judge joda to thoda aur. Ek naraaz corporate customer isse mehnga hai.'],

  ['h', 'Average ke peeche kya chhupa hai'],
  ['p', 'Ab kahani wali galti par aate hain. Purane prompt ka [[pass rate]] 70% tha, naye ka 80%. Behtar hai na? Andar dekho:'],
  ['code', `               purana   naya
aam (10)         10       10
logo wale (6)     0        6    theek hue
stock kam (4)     4        0    TOOTE
total          14/20    16/20`],
  ['p', '6 theek hue, 4 toote. Average ne sirf "+2" bataya. **Aur jo toote, woh customer se jhootha vaada karte hain.** Sab galtiyan barabar nahi hoti: lamba jawab bura lagta hai, galat stock paisa duboata hai.'],
  ['p', 'Isliye har baar ka result save karo. Ye aapki [[baseline]] hai. Agli baar sirf number nahi, list maango: **kaunse case pehle pass the aur ab fail hain?** Yahi [[regression]] hai. Wahi list sabse pehle padhni hai.'],
  ['p', 'Aur kuch case aise rakho jinka tootna seedha rok de, chahe average 99% ho: galat daam, galat stock, bina permission discount.'],

  ['p', 'Aur 20 sawaal kitna bharosa dete hain? Imaandari se: thoda. 20 case mein ek case 5% ka hota hai. 80% se 85% hona matlab ek sawaal ka farq. Woh kismat bhi ho sakti hai.'],
  ['p', 'Aur 20 mein se 20 pass ho, tab bhi iska matlab "kabhi galti nahi" nahi hai. Asli galti ki dar tab bhi lagbhag 14% tak ho sakti hai (95% bharose ke hisaab se, agar case ek doosre se alag aur asli duniya jaise hon). Yaad rakhne ka tarika: 3 / n. 20 case to 15%, 300 case to 1%.'],
  ['p', 'To 20 bekaar hain? Nahi. **Bade toot-phoot 20 mein hi pakad mein aa jate hain**, aur shuru mein wahi hote hain. Jaise assistant pakka hota jaye, case badhate jao. Har shikayat ek naya case.'],

  ['h', 'Agent: sirf jawab nahi, kadam bhi'],
  ['p', 'Agent ne kaha "Haan, 200 bottle stock mein hain, total Rs 56,000." Jawab bilkul sahi. Par usne check_stock chalaya hi nahi tha, andaza lagaya. Kal stock 40 hoga aur woh phir bhi "haan" bolega.'],
  ['p', 'Isliye [[trace]] bhi jaancho:'],
  ['code', `const used = trace.map((step) => step.tool);

used.includes('check_stock')     // dekha tha?
!used.includes('send_quote')     // bina pooche bheja?
trace.length <= 8                // ghoomta raha?`],
  ['p', 'Par ek hadd rakho. "Pehle check_stock, phir get_price" jaisa pakka kram mat maango. AI ne pehle daam dekha phir stock, to usme galat kya hai? **Zaroori kadam aur mana kiye kadam jaancho, poora raasta nahi.** Aur sabse pakka check aakhri haalat ka hai: database mein quote bana ya nahi, AI ne kya bola usse farq nahi padta.'],
  ['p', 'Har test saaf haalat se shuru ho. Pichhle test ne stock 350 se 150 kar diya, to agla test bina wajah fail hoga.'],

  ['h', 'CI mein lagana'],
  ['p', 'Test tabhi kaam ka hai jab koi use chalana bhool na sake. [[CI]] mein do parat rakho:'],
  ['list', [
    '**Har push par**: aam unit test, nakli AI ke saath. Muft, tez, har baar same. Tools, limit, JSON padhna, sab yahan.',
    '**Prompt, model ya tool badle tab**: asli AI ke saath 20 sawaal ka eval. Isme paisa lagta hai aur kuch minute.',
    '**Raat ko ek baar**: poora set, zyada baar. Model company ki taraf se kuch badla ho to bhi pakad mein aaye.',
  ]],
  ['code', `if (broken.length > 0) {
  console.log('Naye toote:', broken);
  process.exit(1);   // merge ruk gaya
}`],
  ['p', 'Dhyan do: rok "100% pass" par nahi hai. AI kabhi-kabhi yun hi ek case chhod dega, aur team roz laal nishaan dekh kar use dekhna band kar degi. Zaroori case par sakht raho, baaki mein thodi jagah do, aur toota case dikhe to 5 ki jagah 20 baar chala kar pakka karo.'],

  ['h', 'Kab itna sab NAHI karna'],
  ['p', 'Ek baar ka script hai jo 50 product ke description likhega aur aap sab padhoge? Eval mat banao, padh lo. Teen din ka prototype hai? 5 sawaal kaafi hain.'],
  ['p', 'Ulta bhi sach hai: eval ka number accha dikhane ke liye prompt mat ghiso. Wahi 20 sawaal ratwa doge to score 100% hoga, customer phir bhi naraaz. Kuch sawaal alag rakho jo prompt sudhaarte waqt na dekho.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**Aam unit test.** Same input, same output. **Problem:** AI ka jawab har baar thoda alag, to == toot jata hai.',
    '**Insaan se jaanch.** Bharosemand. **Problem:** dheema aur mehnga, har prompt badlaav par nahi ho sakta.',
    '**2023, LLM-as-judge.** AI se AI ki jaanch, insaan ke kaafi kareeb. **Problem:** bias, aur judge ko bhi parakhna padta hai.',
    '**Agents aaye.** Ab jawab hi nahi, kadam bhi galat ho sakte hain. Isliye trace aur aakhri haalat ki jaanch judi.',
  ]],

  ['h', 'Industry mein aaj'],
  ['p', '**OpenAI, April 2025.** GPT-4o ka ek update aaya jisse ChatGPT zaroorat se zyada haan-mein-haan milane laga. OpenAI ne likha ki unke offline eval aam taur par acche dikhe the aur A/B test bhi. Kuch expert testers ko jawab "thoda ajeeb" laga tha. Par chaaploosi naapne ka koi alag eval tha hi nahi. 25 April ko update aaya, 28 April ko wapas lena shuru kiya.'],
  ['p', '**Seekh: eval wahi pakadta hai jo aapne poocha.** Aur insaan ko kuch ajeeb lage to use number ke neeche mat dabao, us par naya test banao.'],
  ['p', '**Descript (video editing app).** Anthropic ke guide ke hisaab se unhone apne agent ko teen sawaalon par jaancha: kuch toda to nahi, jo kaha woh kiya, aur accha kiya. Pehle insaan jaanchte the, phir AI judge aaye, aur beech-beech mein insaan judge ko parakhte hain. Quality aur regression ke do alag set chalte hain.'],
  ['p', 'LangChain ke 2026 ke survey mein (1,106 jawab) 87% ne kaha ki woh eval chalate hain, aur 70% AI judge use karte hain. Ye company eval ke tools bechti hai, to number ko disha samjho.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**Test pass, live fail.** Asli customer naye tarike se poochta hai. Usi survey mein sirf 12% ko pakka bharosa tha ki live bigaad pakad lenge. Lesson 19 isi par hai.',
    '**Judge ka judge kaun?** AI judge ka model badla to purane score se milaana mushkil.',
    '**Lambi baatcheet.** 20 message ki chat ko jaanchna ek jawab jaanchne se kahin mushkil hai.',
    '**"Accha" kya hai?** Do sales log hi ek jawab par alag raay de sakte hain. Pehle insaan sehmat hon, tab AI se poocho.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'Prompt badalna code badalna hai. Bina test ke live mat karo.',
    '20 sawaal asli chat aur asli shikayat se. Mana karne wale case bhi.',
    'Pehle code check, phir AI judge haan-na mein, dono ko insaan parkhe.',
    'Customer ko jata hai to har case kai baar chalao, aur har baar pass chahiye.',
    'Average mat dekho akela. Naye toote case ki list dekho.',
    'Agent ke zaroori aur mana kiye kadam jaancho, aur sab CI mein lagao.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Jo atke, us hisse par wapas jao. Phir "Practice" mein jaakar apna chhota eval runner likho.'],
];
