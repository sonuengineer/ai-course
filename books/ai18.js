// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  p95: '100 request ko time ke hisaab se lagao, 95vi wali ka time. Yaani sabse dheemi 5 isse bhi dheemi hain.',
  TTFT: 'Time to first token. Request bhejne se jawab ka pehla tukda aane tak ka time.',
  'prompt cache': 'AI company ke paas aapke prompt ke shuru ka hissa padha hua rakha rehna. Dobara padhna saste mein.',
  breakpoint: 'Prompt mein woh nishaan jahan tak ka hissa cache karna hai.',
  routing: 'Har kaam ko dekh kar tay karna ki use kaunsa model kare.',
  cascade: 'Pehle chhota model try kare, jaanch mein fail ho to bada model.',
  'batch API': 'Bahut saari request ek saath jama karo, jawab baad mein lo, aadhe daam par.',
  'semantic cache': 'Milte-julte sawaal ko purana jawab de dena, chahe shabd alag hon.',
  budget: 'Ek customer ke liye mahine ke kharche ki hadd.',
};

export const blocks = [
  ['h', 'Sasta model, mehnga mahina'],
  ['p', 'Bill zyada aa raha tha. Aapne quote assistant ka model bade se chhota kar diya. Token ka daam 40 guna gira. Party banti hai.'],
  ['p', 'Mahine ke ant mein AI ka bill sach mein chhota tha. Par team ke do log din bhar galat quote theek kar rahe the. Chhota model aasan message theek padhta tha, par "200 bottle, 50 par logo, baaki plain, aur pichhle saal wala rate" mein atak jata tha.'],
  ['p', '**Aapne token ka daam ghataya, kaam ka daam badha diya.** Lesson 1 mein token, daam aur cache ki shuruaat ki thi. Ab ek parat neeche chalte hain: kya naapna hai, aur kis kram mein ghatana hai.'],

  ['h', 'Pehle naapo: poore kaam ka kharcha'],
  ['p', 'Sahi sawaal "ek call kitne ki?" nahi hai. Sahi sawaal hai: **"ek sahi quote customer tak pahunchane mein kul kitna laga?"** Usme retry bhi hai, bade model ki doosri koshish bhi, aur insaan ka time bhi.'],
  ['p', '100 quote ka hisaab lagate hain. Har call 3,000 token input, 400 output. Rs 50 ek galat quote theek karne ka insaani kharcha maan lo. Galti ki ginti bhi maani hui hai, aapki apni alag hogi:'],
  ['code', `             AI bill   galat   insaan   kul
sab Haiku    Rs 5       30     Rs 1500  Rs 1505
sab Opus     Rs 188      2     Rs 100   Rs 288
mila kar     Rs 61       2     Rs 100   Rs 161`],
  ['p', 'Pehli line ka AI bill sabse chhota hai aur kul kharcha sabse bada. Teesri line kaise aayi, woh aage "routing" mein.'],
  ['note', 'Formula: (saari AI call ka kharcha + galti theek karne ka kharcha) / jitne kaam sahi poore hue.'],

  ['h', 'Pehle naapo: p95 aur pehla token'],
  ['p', 'Speed mein bhi average dhokha deta hai. 100 mein se 90 quote 3 second mein, 10 quote 30 second mein. Average 5.7 second, sunne mein theek. Par har daswan customer aadha minute baitha hai. [[p95]] seedha 30 bolta hai.'],
  ['p', 'Aur AI mein do ghadi hoti hain:'],
  ['list', [
    '**[[TTFT]]**: pehla tukda kab aaya. Streaming ho to customer ko yahi "speed" lagti hai.',
    '**Poora time**: jab jawab kaam ka hua. JSON ya PDF banana ho to yahi maayne rakhta hai, kyunki adha JSON kisi kaam ka nahi.',
  ]],
  ['p', 'Ek savdhani: naya model pehle mann mein sochta hai. Pehla token sochne ka ho sakta hai, jo customer ko dikhta hi nahi. Isliye "pehla **dikhne wala** shabd" naapo.'],
  ['p', 'Poore kaam ka time mota-mota aisa banta hai:'],
  ['code', `time = (kitni call x har call ka TTFT)
     + (output token / likhne ki speed)
     + baaki sab (tool, database, network)`],
  ['p', 'Pehle dekho teeno mein bada kaun hai. Database query 4 second le rahi ho to model badalne se kuch nahi hoga.'],

  ['h', 'Prompt cache: kram hi sab kuch hai'],
  ['p', 'Lesson 1 mein padha ki [[prompt cache]] se padhna bahut sasta hai. Ab dekho woh toot-ta kaise hai.'],
  ['p', 'Cache shuru se milaan karta hai, ek-ek token. Pehla farq jahan mila, wahan se aage sab naya. Ye kitaab ke panne jaisa hai: page 1 par ek shabd badla to poori kitaab phir se padhni padegi. Claude mein ye kram pakka hai: pehle tools, phir system, phir messages. Aap ek [[breakpoint]] lagate ho: yahan tak ka hissa sambhal lo.'],
  ['code', `GALAT                    SAHI
Abhi: 10:42:07           Niyam (8,000 token)
Niyam (8,000 token)      ---- breakpoint ----
Customer ka sawaal       Abhi: 10:42:07
                         Customer ka sawaal`],
  ['p', '100 sawaal ka hisaab, Sonnet 5.6 par, sirf 8,000 token wale niyam ka:'],
  ['list', [
    'Cache hi nahi: 100 x 8,000 x 2 dollar har 10 lakh = 1.6 dollar, **Rs 150**.',
    'Cache on, par time upar: har baar naya likhna, 1.25 guna. 2 dollar, **Rs 188**. Cache lagane se bill **badh gaya**.',
    'Time neeche: ek baar likhna, 99 baar padhna. 0.099 dollar, **Rs 9**.',
  ]],
  ['p', 'Aur chupke se cache todne wale:'],
  ['list', [
    'Tools ki list ka kram har baar badalna, ya JSON ki key ka kram.',
    'System prompt mein customer ka naam. Use messages mein daalo.',
    'Baatcheet ke beech model badalna. Har model ka cache alag hai.',
    'Ek saath 20 same request. Pehli ka jawab shuru hone tak cache taiyaar hi nahi hota, to sab poora daam dete hain. Pehle ek bhejo, phir baaki 19.',
    'Bahut chhota prompt. Opus 5.6, Sonnet 5.6 aur Haiku 5.5 par 512 token se kam cache nahi hota, aur koi error bhi nahi aata.',
  ]],
  ['note', 'Andaza mat lagao, usage dekho. cache_read_input_tokens zyada hona chahiye. Zero hai to kram toota hua hai.'],

  ['h', 'Chhota model aasan kaam par'],
  ['p', '[[routing]] ke do tarike hain.'],
  ['p', '**Pehle se pata hai.** "Order hai ya shikayat?" chhota model. "40 item ka quote" bada model. Seedha if-else, kaam ke naam se. **Yahin se shuru karo**, sabse aasan aur sabse kam galti wala.'],
  ['p', '**[[cascade]].** Sab kuch pehle chhote ko. Phir jaanch. Fail hua to bade ko. Upar wali teesri line yahi thi: 100 Haiku call (Rs 5) + 30 Opus call (Rs 56) = Rs 61.'],
  ['p', 'Cascade ki jaan **jaanch** mein hai. Hamare quote mein jaanch code karta hai: qty message se mili? qty x rate = total? Stock hai? Ye muft aur pakka hai. Jaanch hi AI se karwani pade ("kya ye jawab accha hai?") to woh khud mehngi aur kabhi galat.'],
  ['p', 'Nuksaan bhi hai: mushkil kaam ab do call leta hai, to p95 badhta hai. Aur 70-80% kaam bade model tak ja raha ho to cascade ka koi matlab nahi, seedha bada lo.'],
  ['p', 'Model badalne se pehle ek aur jagah dekho: **effort**. Kai naye model mein aap bata sakte ho kitna sochna hai. Bada model kam sochne par kabhi chhote se sasta padta hai, kyunki ek baar mein sahi karta hai. Test set par dono chala kar dekho (lesson 14).'],

  ['h', 'Saath-saath chalao, chhota likhwao'],
  ['p', 'Quote ke liye stock dekhna hai (1 second), daam dekhna hai (1 second), delivery poochni hai (2 second). Ek ke baad ek: 4 second. Teeno ek doosre par nirbhar nahi, to saath mein: **2 second**. Paisa utna hi.'],
  ['code', `const [stock, price, delivery] =
  await Promise.all([
    getStock(), getPrice(), getDelivery(),
  ]);`],
  ['p', 'Agent bhi ek jawab mein kai tool maang sakta hai (lesson 9). Unhe loop mein ek-ek karke mat chalao. Par jo kadam likhte ya bhejte hain, unhe saath mat daudao.'],
  ['p', 'Doosri aasan jeet: output chhota karo. Maan lo model 60 token har second likhta hai. 600 token ka jawab 10 second, 150 ka dhai second. Aur output hi sabse mehnga hai. Isliye AI se table ka HTML mat likhwao. Usse sirf JSON lo, HTML aapka code banaye.'],

  ['h', 'Jaldi nahi hai? Aadha daam'],
  ['p', '5,000 product ke description likhne hain. Har ek 300 token input, 200 output, Sonnet par: 13 dollar, lagbhag Rs 1,222. [[batch API]] par Rs 611. Zyada tar batch ek ghante mein ho jaate hain, par vaada 24 ghante ka hai.'],
  ['p', 'Do baatein: jawab ulte-pulte kram mein aate hain, isliye har request par apna id lagao. Aur kuch request akeli fail ho sakti hain, unhe alag se dobara bhejo.'],

  ['h', 'Jawab hi cache kar lein?'],
  ['p', 'Prompt cache mein AI phir bhi sochta hai. Jawab cache mein AI ko bulate hi nahi: muft aur turant. "Return policy kya hai?" ke liye shaandaar.'],
  ['p', 'Khatra tab hai jab jawab badalta ho. "200 bottle milegi?" ka jawab subah haan tha, stock 350 tha. Dopahar mein 300 bik gayi. Cache ab bhi "haan" bol raha hai. Aur key mein tenant bhoole to lesson 16 wali kahani.'],
  ['p', '[[semantic cache]] aur phisalta hai. Ye milte sawaal ko same maan leta hai. "Logo **ke saath** 200 bottle" aur "logo **ke bina** 200 bottle" kitne milte-julte hain? Bahut. Par daam alag.'],
  ['note', 'Seedha niyam: jo jawab sabke liye same hai aur dino tak nahi badalta, use cache karo. Stock, daam, kisi ka order: kabhi nahi. Unke liye prompt cache lo.'],

  ['h', 'Har customer ka budget'],
  ['p', 'Aap har dukaan se Rs 999 mahina lete ho. Ek dukaan ka intern raat bhar assistant se khelta hai aur Rs 3,000 jala deta hai. Isliye har tenant ka [[budget]] code mein.'],
  ['p', 'Aasan lagta hai: spent < cap? Par yahan ek jaal hai. Rs 2 bache hain, 10 request ek saath aayi. Sabne dekha "Rs 2 bache hain, chalo". Sab chal gayi. Isliye **call se pehle jagah rok lo, baad mein asli kharcha likho**, jaise hotel card par amount hold karta hai:'],
  ['code', `UPDATE budgets
SET pending = pending + 3
WHERE tenant_id = 7
  AND spent + pending + 3 <= cap;
-- 0 row badli? budget khatam.
-- call ke baad: pending - 3, spent + asli`],
  ['p', 'Kitna rokna hai? Output pehle se pata nahi, par max_tokens uski hadd hai. 3,000 input aur 1,000 max output Opus par: 0.032 dollar, lagbhag Rs 3.'],
  ['p', 'Hadd aane se pehle hi sambhalo: 80% par email, uske baad mushkil kaam bhi chhote model par (customer ko batao!), 100% par saaf message aur team ka number. Achanak deewar mat khadi karo.'],

  ['h', 'Kab ye sab NAHI karna'],
  ['p', 'Mahine ka bill Rs 800 hai? Router, cascade aur cache banane mein aapke do din jayenge. Unki keemat Rs 800 se bahut zyada hai. **Pehle product theek karo.**'],
  ['p', 'Jab kharcha chubhne lage, tab kram ye rakho: naapo, kam bhejo, cache ka kram, chhota output, saath chalao, batch. Ye quality ko kam chhedte hain. Model chhota karna sabse aakhir mein, aur test set ke saath.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**Ek hi bada model har kaam par.** Seedha. **Problem:** "haan ya na" ke liye bhi poora daam.',
    '**Chhote model aaye.** Bahut saste. **Problem:** log sab kuch unpar daal kar quality gira baithe.',
    '**2024, routing par research.** RouteLLM paper ne dikhaya ki sahi router kuch cases mein kharcha 2 guna se zyada ghata sakta hai, quality rakhte hue. **Problem:** router khud bhi galti karta hai, use bhi test karna padta hai.',
    '**2024, prompt caching.** Dobara padhna sasta. **Problem:** ek ghadi ka time upar likha aur sab gaya.',
    '**2025-26, lambe agent.** Ek kaam mein sainkdon call. Ab "per request" ka hisaab bekaar, "per kaam" zaroori.',
  ]],

  ['h', 'Industry mein aaj'],
  ['p', '**GitHub Copilot, June 2026.** 1 June se unhone "premium request" ginna band karke token ke hisaab se credit lena shuru kiya. Wajah unhi ke shabdon mein: ek chhota sawaal aur ghanton chalne wala agent, dono ka daam same pad raha tha, aur ye tarika tikne wala nahi tha. **Seekh: apne SaaS mein "100 quote mahina" bechne se pehle dekho ki sabse bhaari quote kitne ka hai.**'],
  ['p', '**Anthropic ka Research feature, June 2025.** Kaam ko 3-5 chhote agent mein baanta aur tool saath-saath chalaye. Unke hisaab se mushkil sawaal par time 90% tak ghata. Par usi lekh mein likha hai ki aise system aam chat se lagbhag 15 guna token khaate hain. **Seekh: speed kharidi ja sakti hai, muft nahi milti.** (Dono number company ke apne hain.)'],
  ['p', '**Bank ke sawaal aur semantic cache (InfoQ par chhapi case study).** 1,000 bank wale sawaal par test: seedhe-saade setup mein kuch model ke lagbhag 99% cache jawab galat the. "Ye card nahi chahiye" poochne wale ko investment account band karne ka tarika mila. Kaafi mehnat ke baad galti 3.8% par aayi. Bank ke liye woh bhi kam nahi hai.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**Kaam mushkil hai, ye pehle se kaise pata chale?** Router ka andaza kabhi galat hota hai, aur mushkil message aksar chhota sa dikhta hai.',
    '**Kharcha pehle se batana.** Agent 3 call lega ya 30, koi pakka nahi bata sakta. Hadd laga sakte ho, bhavishyavani nahi.',
    '**p95 aapke haath mein poora nahi.** AI company ka server busy ho to aap dheeme. Backup model rakh sakte ho (lesson 4), par uska cache khaali hota hai.',
    '**Naap badalta rehta hai.** Naya model, naya daam, naya tokenizer. Aaj ka sabse sasta raasta teen mahine baad nahi rahega. Isliye test set aur naap rakho, ratta nahi.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'Token ka daam nahi, sahi poore hue kaam ka daam naapo.',
    'Average nahi, p95. Aur pehla dikhne wala shabd kab aaya.',
    'Cache ke liye: jo nahi badalta woh upar, time aur naam neeche.',
    'Chhota pehle, code se jaanch, fail ho to bada.',
    'Alag-alag kaam saath chalao, output chhota rakho, bulk batch mein.',
    'Budget mein jagah pehle roko, asli kharcha baad mein likho.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Phir "Practice" mein dekho ki ek ghadi ka time kitna paisa jalata hai, aur apna budget guard likho.'],
];
