// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  description: 'Tool ke saath likha text, jise padh kar AI tay karta hai ki ye tool kab aur kaise use karna hai.',
  schema: 'Data ka naksha: kaun kaun se field honge, kis type ke, aur kaunse zaroori hain.',
  enum: 'Gine-chune jawab ki list. Inke bahar ki koi value nahi chalegi.',
  strict: 'Tool par ek setting. Isse AI ke bheje args aapke schema ke hisaab se hi bante hain.',
  token: 'Text ka chhota tukda. AI ka bill isi se banta hai (lesson 1).',
  'read tool': 'Jo sirf padhta hai, kuch badalta nahi. Jaise stock dekhna.',
  'write tool': 'Jo duniya mein kuch badal deta hai. Jaise quote banana ya email bhejna.',
  idempotent: 'Ek baar chalao ya paanch baar, nateeja ek hi rahe. Lift ka button dabane jaisa.',
  'idempotency key': 'Ek kaam ki pakki pehchaan. Wahi key dobara aaye to naya kaam nahi hota, purana jawab milta hai.',
  'tool search': 'Saare tools pehle se dikhane ke badle, AI ko zaroorat par tool dhundhne dena.',
};

export const blocks = [
  ['h', 'Naya ladka aur 30 register'],
  ['p', 'Aapne dukaan par naya ladka rakha. Pehle din customer ne poocha: "200 steel bottle ka daam?" Aapne kaha: "Register mein dekh lo."'],
  ['p', 'Almari mein 30 register hain. "Daam", "Daam naya", "Rate", "Rate card", "Daam list 2". Kisi par nahi likha ki kaunsa chalu hai. Usne pehla uthaya, purana daam padha, aur customer ko galat rate bata diya.'],
  ['p', 'Ladka bewakoof nahi tha. **Almari kharab thi.** AI agent ke saath bhi aksar yahi hota hai. Log model badalte hain, prompt lamba karte hain, jabki gadbad tools mein hoti hai.'],
  ['p', 'Lesson 9 mein humne agent ka loop banaya: AI tool maangta hai, code chalata hai. Is chapter mein loop wahi rahega. Hum sirf tools theek karenge.'],

  ['h', 'AI ko tool ka kya dikhta hai'],
  ['p', 'AI aapka code nahi padhta. Use har tool ke baare mein sirf teen cheezein dikhti hain: naam, [[description]], aur input ka [[schema]]. Claude ki API mein ye aisa dikhta hai:'],
  ['code', `{
  name: 'get_price',
  description: 'Ek item ka daam batata hai...',
  input_schema: {
    type: 'object',
    properties: {
      item: { type: 'string' },
      qty: { type: 'integer' },
    },
    required: ['item', 'qty'],
  },
}`],
  ['p', 'Aur ye teeno cheezein AI ko bheje gaye text ka hissa hain. Yaani inka bhi bill banta hai, **har bulawe mein, chahe tool chale ya na chale.** Customer ne sirf "Namaste" likha, tab bhi saare tools ki list gayi.'],
  ['p', 'To accha tool banane ka matlab hai: kam shabdon mein AI ko itna saaf batana ki woh sahi tool, sahi jaankari ke saath, pehli baar mein maange.'],

  ['h', 'Description: naye saathi ko samjhao'],
  ['p', 'Aam galti: description ko code ka comment samajh kar ek line likh dena.'],
  ['code', `// kamzor
'Price deta hai'

// kaam ka
'Ek item ka daam batata hai, qty ke hisaab se.
Tab use karo jab customer daam ya rate pooche.
Daam rupaye mein, har piece ka, bina GST ke.
Stock nahi batata: uske liye check_stock hai.'`],
  ['p', 'Doosre wale mein char baatein hain, aur inhe hi yaad rakhna hai:'],
  ['list', [
    '**Kya karta hai.** Ek seedhi line.',
    '**Kab use karna hai.** Customer kya bole to ye tool sahi hai.',
    '**Kya lautata hai.** Unit saaf likho: har piece ka ya total, GST ke saath ya bina.',
    '**Kya nahi karta.** Aur uske liye kaunsa tool hai.',
  ]],
  ['p', 'Anthropic ki docs ise tool ke performance ki sabse badi cheez kehti hain, aur har tool ke liye kam se kam 3-4 vaakya likhne ko kehti hain. Tareeka aasan hai: socho aap kisi naye saathi ko samjha rahe ho jise aapki dukaan ke baare mein kuch nahi pata.'],
  ['p', 'Field ke naam bhi description hi hain. "id" se kuch samajh nahi aata, "quote_id" se aata hai. "date" ke badle "delivery_date", aur saath mein format: 2027-01-15.'],

  ['h', 'Kam tools, saaf hadd'],
  ['p', 'Backend dev ki pehli aadat hoti hai: har API route ko ek tool bana do. GET /products, GET /products/:id, GET /prices, GET /stock... aur 30 tools taiyaar.'],
  ['p', 'Par route program ke liye bane the, jo jaanta hai ki kaunsa kab bulana hai. AI ko har baar **chunna** padta hai. Do tools ka kaam milta-julta ho to galat chunne ka mauka banta hai.'],
  ['p', 'Behtar: **tool ko kaam ke hisaab se banao, table ke hisaab se nahi.** Hamare quote assistant ko char hi chahiye:'],
  ['code', `search_products  budget se gift dhundho
get_price        ek item ka daam, qty par
check_stock      maal hai ya nahi
create_quote     quote save karo`],
  ['p', 'Kabhi do tools ko jodna bhi sahi hota hai. Agar AI har baar get_price ke turant baad check_stock bulata hai, to ek hi tool dono bata de. Ek bulawa bacha, paisa aur time dono.'],
  ['p', 'Par sab kuch ek bade tool mein mat thoos dena. "do_everything" jiske 25 field hain, 30 tools jitna hi uljhata hai. **Jaanch ka tarika:** kya aap ek line mein bata sakte ho ki ye tool kab use hoga aur baaki se kaise alag hai? Nahi, to hadd saaf nahi hai.'],
  ['p', 'Paisa bhi dekho. Practical mein 30 tools ki list 1,224 [[token]] ki nikli, aur 4 achhe tools ki 281. Mahine ke 10,000 sawaal, har sawaal mein 3 bulawe, Sonnet 5.6 ke daam (10 lakh input token par 2 dollar) par:'],
  ['code', `30 tools: 30,000 x 1224 = 3.67 crore token
          = 73 dollar  = lagbhag Rs 6,900
 4 tools: 30,000 x  281 = 84 lakh token
          = 17 dollar  = lagbhag Rs 1,600`],
  ['p', 'Cache (lesson 1) is farq ko kam kar deta hai. Par galat tool chunne ka nuksaan cache nahi bacha sakta.'],

  ['h', 'Input: galat bhejna mushkil banao'],
  ['p', 'AI ne qty mein "do sau" bhej diya. Ya color mein "sky blue", jo aap bechte hi nahi. Isse bachne ka pehla kadam: schema mein khuli jagah kam chhodo.'],
  ['code', `properties: {
  item:  { type: 'string' },
  qty:   { type: 'integer' },
  color: { type: 'string',
           enum: ['steel', 'black', 'blue'] },
}`],
  ['p', '[[enum]] AI ko batata hai ki sirf ye teen jawab chalenge. React mein aap free text ke badle dropdown lagate ho, bas wahi baat.'],
  ['p', 'Doosra kadam: [[strict]]. Claude ki API mein tool par "strict: true" lagao, aur har object mein "additionalProperties: false". Tab AI ke args schema ke dhaanche mein hi aate hain: number ki jagah number, enum ke andar ki value. Lesson 2 wala pakka JSON, tools ke liye.'],
  ['p', 'Par dhyan do, strict **shakal** ki guarantee hai, **sachchai** ki nahi. qty 200 number hai, par customer ne 20 bola tha? Strict ise nahi pakad sakta. Stock 350 hai aur AI ne 5,000 maanga? Ye bhi nahi. Woh jaanch aapke code mein hi hogi, theek waise jaise Laravel mein request validate karte ho.'],
  ['note', 'AI ke bheje args ko browser ke form jaisa samjho: bahar se aayi cheez. Frontend mein dropdown ho, tab bhi backend validate karta hai. Yahan bhi wahi.'],

  ['h', 'Error jo raasta dikhaye'],
  ['p', 'Galti phir bhi hogi. Tab tool kya bolta hai, isi se tay hota hai ki AI sambhlega ya gol-gol ghoomega.'],
  ['code', `// AI kuch nahi seekh sakta
'Error 400'

// AI agli baar theek kar dega
'item inme se ek ho: steel bottle, ceramic mug,
leather diary. qty number ho, jaise 200.
Theek karke dobara bhejo.'`],
  ['p', 'Acche error mein teen cheezein hain: **kya galat hai, sahi kya hota, aur ab kya karo.** Aur saari galtiyan ek saath batao. Ek-ek karke bataoge to AI ko teen chakkar lagenge, aur har chakkar ka bill hai.'],
  ['p', 'Kabhi sahi salaah "dobara mat karo" hoti hai. Jaise: "Godaam ka system band hai. Dobara mat bulao, customer se kaho ki team 1 ghante mein batayegi." Warna AI band darwaza khatkhatata rahega.'],
  ['p', 'Claude ki API mein aisa jawab "is_error: true" ke saath bhejte hain, taaki AI use aam nateeja na samjhe. Aur server ka poora stack trace kabhi mat bhejo: AI ke kaam ka nahi, aur andar ki baatein bahar ja sakti hain.'],

  ['h', 'Nateeja chhota rakho'],
  ['p', 'Aapka database ek product ke 40 column deta hai: created_at, vendor_id, image ke 6 URL. AI ko daam batana hai. Use chahiye: naam, daam, stock. Bas.'],
  ['p', 'Baaki 37 column do nuksaan karte hain. Pehla paisa: nateeja diary mein jud jata hai aur har agle bulawe mein dobara jaata hai (lesson 9). Doosra dhyan: bheed mein kaam ki baat chhoot sakti hai.'],
  ['list', [
    '**Field chuno.** Poora row mat lautao.',
    '**Ginti ki hadd rakho.** Search se 5 product, 500 nahi.',
    '**Kaata hai to batao.** "62 mile, pehle 5 dikhaye. Budget ya rang batao to list chhoti hogi."',
  ]],
  ['p', 'Teesri baat sabse zyada bhooli jaati hai. Chup-chaap kaat doge to AI customer se kahega "hamare paas sirf 5 bottle hain". Woh jhooth nahi bol raha, use bataya hi nahi gaya.'],
  ['p', 'Lekin itna bhi mat kaato ki agla kadam ruk jaye. Agar create_quote ko product_id chahiye, to search ke nateeje mein product_id hona hi chahiye.'],

  ['h', 'Padhne wale aur badalne wale tools'],
  ['p', 'Ab sabse zaroori farq. [[read tool]] jaise check_stock: galti se 3 baar chal gaya to kuch nahi bigda. [[write tool]] jaise create_quote ya send_email: 3 baar chala to customer ko 3 email.'],
  ['p', 'Isliye dono ko alag rakho. Ek hi tool mein "stock dekho, aur kam ho to order bhi kar do" mat karo. AI ne sirf dekhna chaha tha, aur order ho gaya. Alag honge to aap write tools par alag niyam laga sakte ho: approval, limit, log. Lesson 11 isi par hai.'],
  ['p', 'Write tool ka doosra khatra: **dobara chalna.** Dekho kaise. AI ne create_quote maanga. Quote database mein ban gaya, par jawab aate-aate timeout ho gaya. AI ko laga nahi bana, to usne phir maanga. Do quote.'],
  ['p', 'Hal: tool ko [[idempotent]] banao. Har kaam ko ek [[idempotency key]] do. Key pehle se maujood hai to naya mat banao, purana lauta do.'],
  ['code', `const key = messageId + ':' + item + ':' + qty;
const old = await db.quotes.findByKey(key);
if (old) return 'Quote ' + old.id + ' ban chuka hai';`],
  ['p', 'Do baatein dhyan se. Ek: **key aapka code banaye, AI nahi.** AI dobara koshish mein nayi key likh dega aur sara fayda khatam. AI ki maang ka id (tool_use id) bhi nahi chalega, kyunki har nayi maang ka id naya hota hai. Customer ke message ka id accha hai: dobara koshish usi message ke andar hoti hai.'],
  ['p', 'Do: key par database mein **unique index** lagao. Do request bilkul ek saath aayein to dono ko "purana nahi mila" dikhega. Tab index hi doosri ko rokega.'],

  ['h', 'Tools ko test kaise karein'],
  ['p', 'Description ek tarah ka code hai: badla to test karo. 20 asli customer sawaal likho, aur har ek ke saamne sahi tool aur sahi args. Phir AI ko chala kar gino ki kitni baar sahi maanga.'],
  ['p', 'Live hone ke baad log mein teen number dekho:'],
  ['list', [
    'Kaunsa tool **kabhi use nahi hota**? Hata do.',
    'Kaunse tool par **sabse zyada galat args** aate hain? Uski description ya schema kamzor hai.',
    'Kaunse do tools **hamesha saath** chalte hain? Shayad ek hona chahiye.',
  ]],

  ['h', 'Kab itna sochna zaroori nahi'],
  ['p', 'Tool AI ke chunne ke liye hota hai. Jo kaam **hamesha** hona hai, use tool mat banao. Har quote par GST lagna hi hai? Code mein jodo. Aaj ki date chahiye? Seedha message mein likh do. "calculate_gst" tool dene ka matlab hai ki kabhi AI use bulana bhool bhi sakta hai.'],
  ['p', 'Isi tarah 3 saaf tools wale chhote agent mein tool search ya bhaari dhaancha mat lagao. Pehle naam, description aur error theek karo. Zyada tar fayda wahin hai.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**Shuru mein: jo API hai, wahi tool.** Purane routes seedhe AI ko de diye. **Problem:** bahut saare, chhote, milte-julte tools. AI galat chunta tha.',
    '**MCP aaya (lesson 13).** Ek click mein kisi aur ke bane tools jud gaye. **Problem:** 5 server jodo aur sau tools aa gaye, jinki list hi hazaron token ki hai.',
    '**[[tool search]] aaya.** Saare tools shuru mein mat dikhao, AI zaroorat par dhundhe. **Problem:** naam aur description kharab hain to dhundhne par bhi sahi tool nahi milega.',
  ]],
  ['p', 'Anthropic ki docs ke hisaab se GitHub, Slack, Sentry, Grafana aur Splunk jodne par tools ki list hi lagbhag 55,000 token kha sakti hai, kaam shuru hone se pehle. Aur 30 se 50 tools ke baad sahi chunna kamzor hone lagta hai.'],

  ['h', 'Industry mein aaj'],
  ['p', '**GitHub Copilot (November 2025).** VS Code wale Copilot mein 40 built-in tools the. Team ne unhe 13 kiya, baaki ko group mein rakh diya jo zaroorat par khulte hain. Unke hisaab se coding ke test mein kaamyabi 2 se 5 percentage point badhi, aur jawab ausatan 400 millisecond jaldi aane laga.'],
  ['p', '**Vercel (December 2025).** Unka andar ka data assistant sawaal ko SQL mein badalta tha. Unhone 80% tools hata diye aur AI ko files padhne ka seedha raasta diya. 5 sawaal ke test mein kaamyabi 4 se 5 hui, aur kaam 3.5 guna tez.'],
  ['p', 'Dono number companies ke apne hain, aur Vercel ka test sirf 5 sawaal ka tha. Vercel ne khud ek shart bhi batayi: ye isliye chala kyunki unki files pehle se saaf likhi thin. **Seekh "ek hi tool rakho" nahi hai. Seekh ye hai: har tool ko apni jagah kamani chahiye.**'],
  ['p', '**Stripe.** Payment dobara na kat jaye, iske liye Stripe ki API mein idempotency key AI ke zamane se pehle se hai. Wahi key dobara bhejo to pehla jawab lautta hai. Key same ho par jaankari alag, to error. Apne write tools mein bhi yahi karo.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**Kitne tools zyada hain, iska pakka number nahi.** Model aur kaam par nirbhar hai. Apne sawaalon par naapo.',
    '**Ek model ki acchi description doosre par kam chal sakti hai.** Model badlo to tool ke test dobara chalao.',
    '**Dusron ke tools par bharosa.** Bahar ke MCP server ki description bhi AI padhta hai, aur usme galat hukm chhupa ho sakta hai. Lesson 15 mein aayega.',
    '**Args ka matlab galat hona.** Shakal sahi, baat galat. Strict isko nahi rokta. Bade kaam mein insaan ko dikhana hi upaay hai.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'AI ko sirf naam, description aur schema dikhta hai. Har bulawe mein iska paisa lagta hai.',
    'Description: kya karta hai, kab, kya lautata hai, kya nahi karta.',
    'Kam tools, saaf hadd. Kaam ke hisaab se, table ke hisaab se nahi.',
    'enum aur strict se shakal pakki. Matlab ki jaanch phir bhi code mein.',
    'Error bataye: kya galat, sahi kya, ab kya karo. Sab ek saath.',
    'Write tool alag rakho, aur key se idempotent banao.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Jo atke, us hisse par wapas jao. Phir "Practice" mein jaakar woh function likho jo galat args ko pakad kar AI ko raasta dikhata hai.'],
];
