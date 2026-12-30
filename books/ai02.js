// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  JSON: 'Data likhne ka tarika jo insaan aur program dono padh sakte hain. Jaise { "qty": 200 }.',
  parse: 'Text ko padh kar aisa data banana jise code use kar sake. Jaise JSON.parse().',
  schema: 'Data ka naksha: kaunsi field hogi, uska type kya hoga, aur kaunsi zaroori hai.',
  'structured outputs': 'API ki suvidha: aap schema bhejte ho, aur AI ka jawab usi shakal mein aata hai.',
  'constrained decoding': 'AI ke agle token chunte waqt un tokens ko hata dena jo schema tod dete.',
  validation: 'Data use karne se pehle jaanchna ki woh sahi hai ya nahi.',
  null: 'JSON mein "jaankari nahi hai" likhne ka saaf tarika. Khaali text ya 0 se alag.',
  stop_reason: 'Response ki field jo batati hai ki AI ne likhna kyun roka. Lesson 1 mein dekha tha.',
  regex: 'Text mein pattern dhundhne ka tarika. Jaise "do bracket ke beech jo bhi hai, nikaalo".',
};

export const blocks = [
  ['h', 'Rs NaN ka quote'],
  ['p', 'Gifting dukaan par roz message aate hain: "200 steel bottle chahiye, Rs 300 se kam mein". Aapne socha, AI se item, qty aur budget nikalwa lete hain. Baaki kaam aam code karega: stock dekho, daam lagao, quote bhejo.'],
  ['p', 'Aapne prompt mein likha: "JSON mein jawab do". Test mein 20 message chalaye, sab sahi. Live kar diya.'],
  ['p', 'Teesre din ek customer ne likha "Diwali ke liye **do sau** bottle bhej dena". AI ne qty mein 200 nahi, "do sau" likh diya. Code ne "do sau" ko 280 se guna kiya. Customer ko email gaya: "Aapka total: Rs NaN".'],
  ['p', 'Isi din ek aur message par page hi crash ho gaya, kyunki AI ne JSON se pehle likh diya tha "Zaroor! Ye raha aapka JSON:".'],
  ['p', '**AI ne apne hisaab se kuch galat nahi kiya. Insaan dono jawab samajh leta. Code nahi samajhta.** Ye chapter usi khaai par pul banane ke baare mein hai.'],

  ['h', 'Code ko pakki shakal chahiye'],
  ['p', 'Lesson 1 mein dekha tha ki AI ek-ek token jod kar text likhta hai. Uske liye [[JSON]] bhi bas text hai. Use pata hai ki JSON kaisa dikhta hai, par koi use galat likhne se rok nahi raha.'],
  ['p', 'Aur aapka code pehle us text ko [[parse]] karta hai, phir field uthata hai:'],
  ['code', `const order = JSON.parse(text);
const total = order.qty * 280;`],
  ['p', 'Is do line ke code mein teen chhupe hue bharose hain. Text mein JSON ke siwa kuch nahi hai. qty naam ki field hai. Aur qty number hai. Inme se ek bhi toota, to code ya crash karega, ya chup-chaap galat chalega.'],

  ['h', 'Prompt-only JSON kaise tootta hai'],
  ['p', 'Sirf "JSON mein jawab do" likhne par ye cheezein dikhti hain:'],
  ['list', [
    '**Aas-paas baatein.** "Zaroor! Ye raha JSON:" ya code block ke nishaan. JSON.parse seedha error deta hai.',
    '**Galat type.** qty: "do sau", ya budget: "300 se kam". JSON sahi hai, par number nahi hai.',
    '**Field gayab.** Customer ne qty batayi hi nahi, to AI ne field hi chhod di.',
    '**Naam badal gaya.** Kal "qty" tha, aaj "quantity".',
    '**Beech mein kata.** max_tokens khatam, aur aakhri bracket aaya hi nahi.',
  ]],
  ['p', 'Dhyan do ki pehla aur doosra kitne alag hain. Pehla shor machata hai: error aata hai, aapko pata chalta hai. **Doosra chup rehta hai.** "do sau" x 280 par JavaScript error nahi deta, NaN deta hai. Python mein to aur mazedaar: "do sau" * 280 likho to woh text 280 baar dohra deta hai.'],
  ['p', 'Prompt mein "SIRF JSON do, kuch aur mat likho" likhne se galtiyan kam hoti hain, khatam nahi hoti. 100 mein 99 baar sahi chalna demo ke liye kaafi hai. Mahine ke 10,000 message par woh 100 toote hue quote hain.'],

  ['h', 'Schema: pehle naksha do'],
  ['p', '[[schema]] ek form jaisa hai. Bank ka form socho: naam ka khaana, tareekh ka khaana, aur kuch khaano par sitara, yaani bharna zaroori. JSON Schema wahi cheez hai, code ke liye:'],
  ['code', `const schema = {
  type: 'object',
  properties: {
    item:   { type: 'string' },
    qty:    { type: ['integer', 'null'] },
    budget: { type: ['integer', 'null'] },
  },
  required: ['item', 'qty', 'budget'],
  additionalProperties: false,
};`],
  ['p', 'Isme teen faisle hain. **integer**: "do sau" nahi chalega, 200 likhna padega. **required**: field gayab nahi ho sakti. **additionalProperties: false**: apni marzi ki nayi field nahi.'],
  ['p', 'Ye schema ab request ke saath jata hai. Ise [[structured outputs]] kehte hain. Claude mein aise:'],
  ['code', `const response = await client.messages.create({
  model: 'claude-opus-5-6',
  max_tokens: 16000,
  messages: [{ role: 'user', content: message }],
  output_config: {
    format: { type: 'json_schema', schema },
  },
});`],
  ['p', 'OpenAI aur Google mein bhi yahi suvidha hai, field ka naam alag hai. SDK mein parse() jaise helper bhi milte hain: aap Zod (JavaScript) ya Pydantic (Python) mein type likhte ho, woh schema khud bana dete hain.'],

  ['h', 'Andar kya hota hai'],
  ['p', 'Kya ye bas ek zyada sakht prompt hai? Nahi. Farq samajhna interview mein kaam aata hai.'],
  ['p', 'AI har kadam par kai token mein se ek chunta hai. Schema bhejne par, har kadam par woh token hata diye jaate hain jo naksha tod dete. Maan lo ab tak likha hai { "qty": aur schema kehta hai integer ya null. Ab "do" wala token list mein hai hi nahi. Number chunna hi padega.'],
  ['p', 'Ise [[constrained decoding]] kehte hain. Train ki patri jaisa: driver kitna bhi soche, train khet mein nahi ja sakti.'],
  ['note', 'Prompt AI se vinati karta hai. Schema galat raasta hi band kar deta hai. Lesson 9 ki baat yaad karo: prompt request hai, code taala hai.'],
  ['p', 'Par patri sirf shakal ki hai. Train patri par rehkar bhi galat station pahunch sakti hai. Isi par agla hissa hai.'],

  ['h', 'Shakal sahi, value galat'],
  ['p', 'Customer ne likha 200, AI ne likha 2000. Schema poochta hai: integer hai? Haan. Zaroori field hai? Haan. Pass. Aur aapka code Rs 5,60,000 ka quote bana deta hai, jabki sahi Rs 56,000 tha.'],
  ['p', '**Ye sabse khatarnak galti hai, kyunki har jagah hara nishaan dikhta hai.** Isliye schema ke baad bhi apne code mein [[validation]] chahiye. Do tarah ki:'],
  ['list', [
    '**Dukaan ke niyam.** qty 1 ya zyada ho. Item hamari list mein ho. qty stock se zyada to nahi? Hamare paas 350 bottle hain.',
    '**Message se milaan.** AI ne jo number likha, kya woh customer ke message mein sach mein hai? 2000 kahin nahi likha, to shak karo.',
  ]],
  ['p', 'Pehli wali cheez schema mein kyun nahi daal dete? Kuch daal sakte ho, sab nahi. Claude ka API schema mein minimum aur maximum jaise niyam nahi leta. Kuch SDK helper unhe schema se hata kar aapki taraf jaanch lete hain. Aur "stock mein hai ya nahi" to sirf aapka database jaanta hai.'],
  ['p', 'Milaan bhi jaadu nahi hai. "do sau" likha ho to message mein 200 milega hi nahi, jabki AI sahi hai. Aur AI ne qty aur budget aapas mein badal diye (qty 300, budget 200), to dono number message mein mil jayenge. Isliye aakhri jaanch insaan se: **"200 steel bottle, budget Rs 300 tak. Sahi hai?"** Ek line ka sawaal, bade order par bahut sasta beema.'],

  ['h', 'Pata nahi hai, to null'],
  ['p', 'Customer ne likha: "steel bottle ka kya daam hai?" Kitni chahiye, bataya nahi. Ab agar schema kehta hai ki qty integer honi hi chahiye, to AI kya karega? Patri par number ke siwa kuch hai hi nahi. Woh kuch na kuch likhega. Shayad 1, shayad 100.'],
  ['p', '**Yaani jhooth bolne par aapke schema ne majboor kiya.** Hal: field required rakho, par [[null]] ki ijaazat do. Claude ke docs bhi yahi salaah dete hain. null aaye to code customer se pooch le: "Kitni bottle chahiye?"'],
  ['p', 'required hata dena behtar kyun nahi? Kyunki tab AI field chhod sakta hai, chahe message mein jawab ho. null ek saaf bayaan hai: "maine dekha, nahi mila".'],

  ['h', 'Pehle stop_reason, phir parse'],
  ['p', 'Schema laga hai, phir bhi teen haal mein JSON bharose layak nahi hota. Sab mein status 200 hi aata hai:'],
  ['list', [
    '**max_tokens**: jawab beech mein kata. Limit badha kar dobara maango. Yaad rakho, sochne wale token bhi isi limit mein ginte hain.',
    '**refusal**: AI ne mana kiya. Mana karne wala text schema ki shakal mein nahi hoga.',
    '**schema_enforcement_failed**: naye Claude model (5.6) kabhi-kabhaar ye batate hain ki jawab schema se mila hi nahi. Jawab phenko, request dobara bhejo.',
  ]],
  ['p', 'Isliye kram pakka hai: pehle [[stop_reason]], woh end_turn ho tabhi parse, uske baad apni jaanch.'],
  ['code', `if (response.stop_reason !== 'end_turn') {
  return { ok: false, why: response.stop_reason };
}
const text = response.content
  .findLast((b) => b.type === 'text').text;
const order = JSON.parse(text);
const problem = findProblem(order, message);`],

  ['h', 'Ek baar dobara, galti bata kar'],
  ['p', 'Jaanch fail hui. Ab? Seedha haar maanne se pehle ek mauka do. Par kaise?'],
  ['p', 'Wahi sawaal wahi shabdon mein dobara bhejna aksar bekaar hai. AI ko pata hi nahi ki galti kya thi. Naye staff ko sirf "dobara karo" kahoge to woh wahi dobara karega. "qty 2000 likhi hai, par message mein 2000 kahin nahi hai" kahoge to theek karega.'],
  ['code', `messages.push(
  { role: 'assistant', content: text },
  { role: 'user',
    content: 'Galti: ' + problem + '. Theek karo.' },
);`],
  ['p', 'Dono line zaroori hain. AI ko yaad nahi rehta (lesson 1), isliye uska purana jawab bhi bhejna padta hai. Asli API mein AI ka poora content waisa hi lautao, sirf text nahi, kyunki usme sochne wale block bhi ho sakte hain.'],
  ['p', '**Aur bas ek baar.** Har koshish ka paisa aur kuch second lagte hain. Do baar mein nahi hua to aksar gadbad message mein hai, AI mein nahi. "Pichhli baar jitni bhej do" mein qty hai hi nahi, 10 baar poochne se bhi nahi aayegi. Aise message insaan ko do, aur log mein rakho.'],

  ['h', 'Kab NAHI use karna'],
  ['list', [
    '**Jawab insaan padhega.** Customer ko 3 line ka jawab chahiye to JSON kyun? Seedha text lo.',
    '**Data pehle se saaf hai.** Website ke form mein qty ka khaana hai to AI ki zaroorat hi nahi. Form sabse sasta structured output hai.',
    '**Pattern pakka hai.** GST number ya phone number nikalna ho to [[regex]] tez, muft aur har baar same hai.',
    '**Bahut bada schema.** 60 field, 5 level andar tak. API complexity ki limit par mana kar sakti hai. Chhote tukdon mein maango.',
  ]],
  ['p', 'Ek aur kharcha: naya schema pehli baar bhejne par API use taiyaar karti hai, to pehli request thodi dheemi hoti hai. Isliye har request par naya schema mat banao.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**Shuru mein: prompt aur regex.** "Sirf JSON do" likho, phir text mein se bracket dhundho. **Problem:** har naye tarah ke jawab par naya jugaad.',
    '**June 2023, function calling (OpenAI).** AI tool ki maang JSON mein dene laga. **Problem:** shakal aksar sahi, par guarantee nahi.',
    '**November 2023, JSON mode.** Jawab hamesha sahi JSON hoga. **Problem:** JSON sahi, par aapki field honi zaroori nahi.',
    '**August 2024, structured outputs.** Schema do, jawab usi mein. OpenAI ke apne test mein mushkil schema par naya model 100% raha, jabki purana gpt-4-0613 40% se kam tha.',
  ]],
  ['p', 'Usi post mein ek mazedaar number hai: sirf training se model 93% tak pahuncha. Baaki 7% token rokne wali engineering se aaya. Ye number bechne wali company ka hai, par baat kaam ki hai: **sirf samajhdaar model kaafi nahi tha.**'],

  ['h', 'Industry mein aaj'],
  ['p', '**Etsy (haath se bani cheezon ka bazaar), 2025.** Unke paas 10 crore se zyada listing hain, aur zyada tar jaankari sirf title, description aur photo mein. Search filter ke liye rang, size jaisi saaf field chahiye thi. Unhone LLM se ye field nikalwayi. Kuch chuni hui categories mein poori jaankari wali listing 31% se 91% ho gayi, unke apne hisaab se.'],
  ['p', 'Hamare liye kaam ki baat unka dhaancha hai: jawab pehle type ki jaanch se guzarta hai, phir dukaan ke niyam se. Aur bada kaam chalane se pehle ek chhote, pehle se jaanche hue data par AI ko test karte hain. Number gira to kaam apne aap ruk jata hai.'],
  ['p', '**Seekh: schema pehli deewar hai, aakhri nahi.**'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**Value sahi hai ya nahi, koi guarantee nahi.** OpenAI ne structured outputs ke launch par khud likha tha ki value mein galti phir bhi ho sakti hai.',
    '**AI ka "main sure hun" bharose layak nahi.** Schema mein confidence field daal sakte ho, par woh number bhi AI ka andaza hi hai. Apne data par jaancho ki 0.9 ka matlab sach mein 90% hai ya nahi.',
    '**Ek message, do matlab.** "200-250 bottle", ya "200 bottle aur utne hi mug". Schema mein jagah nahi hogi to AI kuch chun lega aur batayega nahi.',
  ]],
  ['p', 'Teeno ka jawab ek hi hai: asli message ka chhota test set rakho aur ginte raho kitne sahi nikle. Lesson 14 isi par hai.'],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    '"JSON do" likhna vinati hai. Schema galat raasta band karta hai.',
    'Schema shakal ki guarantee hai, value ki nahi.',
    'Jaankari na ho to null ki jagah do, warna AI bana dega.',
    'Pehle stop_reason, phir parse, phir apni jaanch.',
    'Fail ho to ek baar dobara, galti saaf bata kar.',
    'Phir bhi na ho to insaan ko do. Bade order par customer se confirm karo.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Jo atke, us hisse par wapas jao. Phir "Practice" mein jaakar parse, jaanch aur ek retry wala function khud likho.'],
];
