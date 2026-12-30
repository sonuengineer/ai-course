// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  trace: 'Ek kaam ki poori kahani, shuru se ant tak. Jaise ek quote banne ke saare kadam.',
  'trace id': 'Us kahani ka number. Us kaam ke har log par yahi number likha hota hai.',
  span: 'Trace ka ek kadam: kab shuru, kitna time, kya andar gaya, kya bahar aaya.',
  masking: 'Log likhne se pehle phone, email jaisi cheez ko [phone], [email] se badal dena.',
  PII: 'Personally Identifiable Information. Jisse kisi insaan ko pehchana ja sake: naam, phone, email, pata.',
  OpenTelemetry: 'Trace, number aur log likhne ka khula, common tarika. Kai companies ke tool ise samajhte hain.',
  sampling: 'Sab kuch na rakh kar kuch hissa rakhna, taaki kharcha kam ho.',
  retention: 'Log kitne din rakhna hai, uske baad mitana.',
  'online eval': 'Live jawabon par lagatar chalne wali quality ki jaanch.',
};

export const blocks = [
  ['h', '"Aapka quote galat tha"'],
  ['p', 'Somvaar subah phone aata hai. "Aapke assistant ne 200 bottle ka Rs 64,000 bataya. Dukaan par Rs 56,000 bola gaya. Ye kya chal raha hai?"'],
  ['p', 'Aap server log kholte ho. Wahan likha hai:'],
  ['code', `14:02:11 POST /quote 200 OK 3820ms`],
  ['p', 'Status 200. Error zero. Server ke hisaab se sab badhiya. Aap wahi sawaal khud poochte ho, is baar jawab aata hai Rs 56,000. Sahi. Ab customer ko kya bologe?'],
  ['p', '**AI ki galti crash nahi karti. Woh poore bharose se, 200 OK ke saath, galat bolti hai.** Is chapter mein seekhenge ki kya likh kar rakhein taaki aisi galti ka raaz 5 minute mein khule, aur agli baar customer se pehle aapko pata chale.'],

  ['h', 'Trace aur span: courier jaisi kahani'],
  ['p', 'Courier ka parcel yaad karo. Ek tracking number, aur har padaav ki entry: kahan pahuncha, kab, kaun le gaya. Parcel kho jaye to aap poora sheher nahi dhundhte, aakhri entry dekhte ho.'],
  ['p', 'Yahan bhi wahi. Quote ka poora safar ek [[trace]] hai. Uska number [[trace id]]. Har kadam ek [[span]]. Hamare galat quote ka trace:'],
  ['code', `trace 7f3a  prompt v12  tenant mehta
  1 AI          900 ms   get_price maanga
  2 get_price   120 ms   args: { qty: 20 }
                         -> Rs 320 har ek
  3 AI         2800 ms   "200 x 320 = 64,000"`],
  ['p', 'Dikha? Customer ne likha tha "200 bottle, **20 din** mein chahiye". AI ne qty mein 20 daal diya. 20 piece ka rate Rs 320 hai, 200 ka Rs 280. Tool ne theek jawab diya, galat sawaal ka.'],
  ['p', 'Aur dobara poochne par sahi kyun aaya? Kyunki AI har baar thoda alag chal sakta hai. **Isliye "mere yahan to sahi chal raha hai" AI mein koi saboot nahi hai.** Us waqt jo hua, woh likha hona chahiye.'],

  ['h', 'Har span mein kya likhna hai'],
  ['list', [
    '**AI call:** model ka naam, input, output aur cache ke token, kharcha, time, stop_reason (lesson 1).',
    '**Tool:** naam, args, nateeja, error. **Args sabse kaam ke hain.** Zyada tar galti yahin dikhti hai.',
    '**Search:** kaunse tukde mile, kis score par. "Galat jawab" aksar "galat tukda" hota hai.',
    '**Poore trace par:** tenant, prompt ka version, code ka version, aur ant mein kya hua: quote gaya, insaan ko diya, ya fail.',
  ]],
  ['p', 'Prompt ka version log mein bhool jaate hain, aur wahi sabse zyada chubhta hai. "Mangalvaar se galti badhi" sunte hi pehla sawaal yahi hoga: mangalvaar ko kaunsa prompt gaya?'],
  ['p', 'Code mein ye ek chhoti parat hai, har kadam ke charon taraf:'],
  ['code', `async function step(trace, name, args, work) {
  const start = Date.now();
  const span = { traceId: trace.id, name, args };
  try {
    span.output = await work();
    return span.output;
  } catch (error) {
    span.error = error.message;
    throw error;
  } finally {
    span.ms = Date.now() - start;
    trace.spans.push(span);
  }
}`],
  ['p', '**finally** par dhyan do. Kadam fail ho tab bhi span likha jata hai. Fail hue kadam ka log hi sabse zyada chahiye hota hai.'],
  ['note', 'Trace id ko har jagah saath le jao: queue ki job mein, tool ki HTTP request mein, aur customer ke quote par bhi chhota sa "Ref: 7f3a". Customer woh number padh de to aap seedha sahi trace par.'],

  ['h', 'Galat quote ki jaanch, kadam se'],
  ['p', 'Jab shikayat aaye, isi kram mein dekho. Har sawaal shak ka daayra chhota karta hai:'],
  ['list', [
    '**1. AI ke paas sahi jaankari thi?** Search ke tukde aur tool ke nateeje dekho. Nahi thi, to problem search ya data mein hai.',
    '**2. AI ne tool ko sahi args diye?** Hamara case yahin pakda gaya.',
    '**3. Tool ne sahi jawab diya?** Args sahi, nateeja galat: aam code ka bug.',
    '**4. Sab sahi, phir bhi jawab galat?** Tab AI ne padhne ya jodne mein galti ki. Prompt ya model dekho.',
  ]],
  ['p', 'Aur ilaaj? Prompt mein "qty dhyan se padho" likhna kamzor hai. Behtar: code mein check ki tool wali qty aur customer ki confirm ki hui qty same ho, aur total code nikaale, AI nahi (lesson 11). Phir ye case test set mein.'],

  ['h', 'Customer ka data log mein nahi'],
  ['p', 'Sab kuch likhne ka matlab hai customer ka phone, email, pata bhi likhna. Isse [[PII]] kehte hain. Log ko poori team padhti hai, kabhi bahar ka tool bhi. Database par taala hai, log khula pada hai.'],
  ['p', 'Hal: **likhne se pehle** [[masking]].'],
  ['code', `"Ravi, 98765 43210, ravi@abc.in"
-> "Ravi, [phone], [email]"`],
  ['p', 'Phone aur email pattern se pakde jaate hain. Naam nahi pakda gaya, dekho "Ravi" reh gaya. Pattern se naam aur pate pakadna mushkil hai. Isliye teen aur aadat:'],
  ['list', [
    'Customer ka naam nahi, uski id likho. Dhundhna ho to id se dhundho.',
    'Jo field raaz hai (khareed rate, password, API key), use naam se hi hatao, pattern ke bharose nahi.',
    'Poora text alag jagah rakho, jise sirf 2-3 log khol sakein, aur kholne ka bhi record ho. Number (time, token, kharcha) sabke liye khule.',
  ]],
  ['p', 'Masking zyada bhi ho sakti hai. "Rs 56,000" ko bhi mita diya to trace kisi kaam ka nahi. Practice mein aap dono taraf ka dhyan rakhoge.'],

  ['h', 'Alert: sirf error par nahi'],
  ['p', 'Aam app mein alert lagta hai: error 2% se upar, ya time 5 second se upar. AI app mein ye chahiye, par kaafi nahi. Upar wala galat quote dono mein "sab theek" hai.'],
  ['p', 'Quality ke liye alag ghanti lagao. Sasti cheez pehle:'],
  ['list', [
    '**Code ki jaanch.** Total = qty x rate? Item list mein hai? Har quote par chalao, muft hai.',
    '**Vyavhaar.** Kitne log "insaan se baat karni hai" bolte hain, kitne wahi sawaal dobara poochte hain, kitne quote order bante hain.',
    '**Feedback.** Thumbs down ka hissa.',
    '**[[online eval]].** Roz ke kuch jawab doosra AI jaanche (lesson 14). Paisa lagta hai, aur woh bhi galat ho sakta hai, isliye kuch hi.',
    '**Kharcha.** Ek trace mein 25 call? Loop mein phasa hai.',
  ]],
  ['p', 'Alert ko prompt version aur tenant ke hisaab se todo. Kul galti 3% se 4% hui, koi nahi chaunkta. Par v12 mein 14% aur v11 mein 2% dikhe to kahani saaf hai.'],

  ['p', 'Aur roz subah dekhne ke liye ek chhota board, paanch number: kitne quote bane, kitne insaan ko gaye, kitne galat pakde gaye, ek sahi quote ka kharcha, aur p95 time (lesson 18). Har number par click karo to uske trace khulein. **Number batata hai ki kuch gadbad hai, trace batata hai kya.** Sirf number wala board dekh kar log ghabrate hain, theek nahi kar paate.'],
  ['p', 'Alert kis ko jaye, ye bhi likho. Jis ghanti ka koi maalik nahi, use sab ek hafte mein mute kar dete hain. Isliye kam alert, par har ek ke saath ek naam aur pehla kadam: "v12 par galti badhi? Pehle v11 par wapas jao, phir jaancho."'],

  ['h', 'Thumbs down se test tak'],
  ['p', 'Quote ke neeche do button: "Sahi" aur "Galat". Dabte hi trace id ke saath save. Sirf button mat rakho, ek chhota sawaal bhi: daam galat, item galat, ya bhasha?'],
  ['p', 'Ab asli fayda. Har hafte galat wale 10 trace kholo, wajah likho, aur sahi jawab ke saath lesson 14 ke test set mein daalo. **Aaj ki shikayat kal ka test.** Agla prompt live jaane se pehle isi se guzrega, to wahi galti chupke se wapas nahi aayegi.'],
  ['note', 'Bahut kam log button dabate hain, aur aksar naraaz log. To thumbs down se "kya galat hai" dhundho, "kitna galat hai" nahi. Ginti ke liye har din kuch trace bina soche-samjhe chun kar bhi padho.'],

  ['h', 'Kitna rakhein, kitne din'],
  ['p', 'Ek trace mein poora prompt, tukde, jawab: 50 KB aasani se. Din ke 10,000 trace matlab 500 MB roz. Mahine mein 15 GB, aur log tool ka bill AI ke bill se takkar lene lagta hai.'],
  ['p', '[[sampling]] karo, par samajhdaari se. Error, thumbs down, mehnge aur dheeme trace **sab** rakho. Baaki theek wale mein se 10%. Iske liye faisla trace khatam hone ke **baad** lena padta hai, kyunki shuru mein pata nahi hota ki galat jayega.'],
  ['p', '[[retention]] do hisse mein: poora text 30 din, aur sirf number (token, time, kharcha, version) saal bhar. Ye mera sujhav hai, kanoon nahi. India ke DPDP rules kuch log kam se kam ek saal rakhne ki baat bhi karte hain, to apne case ke liye vakeel se poocho. Aur customer delete maange to log bhi us list mein hai (lesson 16).'],

  ['h', 'OpenTelemetry: sabki ek bhasha'],
  ['p', 'Har tool apne naam rakhe to tool badalna mushkil. [[OpenTelemetry]] ek common tarika hai, aur uske GenAI hisse mein AI ke liye naam tay ho rahe hain:'],
  ['code', `span: "chat claude-opus-5-6"
  gen_ai.operation.name = chat
  gen_ai.request.model
  gen_ai.usage.input_tokens
  gen_ai.usage.output_tokens
  gen_ai.prompt.version

span: "execute_tool get_price"
  gen_ai.tool.name = get_price
  gen_ai.tool.call.arguments   (opt-in)`],
  ['p', '**opt-in** ka matlab: args aur nateeja apne aap log nahi hote, aapko khud on karna padta hai, kyunki unme raaz ho sakta hai. Masking soch kar on karo.'],
  ['p', 'Dhyan rahe, December 2026 mein bhi in naamon ka status "Development" hai. Yaani badal sakte hain. Apne code mein in naamon ko ek hi file mein rakho.'],

  ['h', 'Kab itna sab NAHI chahiye'],
  ['p', 'Din ke 50 quote hain? Koi bada tool mat kharido. Database mein ek table: trace_id, step, args, output, tokens, ms, version. Ek saada admin page jo id se sab dikha de. Zyada tar kaam isi se nikal jata hai.'],
  ['p', 'Alag tool tab lo jab kai team dekhti hon, ya trace itne hon ki table dheemi ho jaye. Aur dekho ki customer ka data unke server par ja raha hai ya aap khud chala sakte ho.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**Log ki file.** Har line alag. **Problem:** 20 log ek saath, kaunsi line kiski hai?',
    '**Request id.** Ek number har line par. **Problem:** kaam kai server mein bant gaya, kaunsa kadam dheema hai pata nahi.',
    '**2010, Google ka Dapper paper.** Trace aur span ka idea duniya ke saamne. **Problem:** har company ka apna format.',
    '**OpenTelemetry.** OpenTracing aur OpenCensus ko mila kar ek tarika. **Problem:** time aur error batata tha, "jawab sahi tha?" nahi.',
    '**GenAI ke naam aur online eval.** Ab span mein token, prompt version, aur quality ka score bhi.',
  ]],

  ['h', 'Industry mein aaj'],
  ['p', '**Anthropic, August-September 2025.** Teen alag server bug se Claude ke kuch jawab kharab ho rahe the. Unhone khud likha ki unke test woh giraawat nahi pakad paaye jo log bata rahe the, aur privacy ke niyam ki wajah se engineer user ki chat seedhe khol nahi sakte the. Ab woh quality ki jaanch live system par lagatar chalane ki baat karte hain. **Seekh: "log keh rahe hain kharab hai" bhi ek signal hai, aur privacy ke saath debug karne ka raasta pehle se banao.**'],
  ['p', '**OpenAI, April 2025.** GPT-4o ka ek update zaroorat se zyada haan mein haan milane laga. Test aur A/B number acche the. Kuch jaanchne walon ko "kuch ajeeb" laga tha, par number dekh kar nikaal diya, phir wapas lena pada. **Seekh: hara dashboard bhi galat ho sakta hai. Roz kuch asli jawab khud padho.**'],
  ['p', '**Air Canada, February 2024.** Chatbot ne kiraye ki chhoot par galat bataya. Company ne kaha ki chatbot apni baat ka khud zimmedaar hai. Tribunal nahi maana, aur 650.88 Canadian dollar ka harjaana lagaya. **Seekh: AI ne jo bola, woh aapne bola. Record rakho.**'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**"AI ne aisa kyun kiya?"** Trace batata hai kya hua, kyun nahi. AI ki apni batayi wajah bhi pakki nahi hoti.',
    '**Dobara wahi galti lana.** Same input par bhi jawab alag aa sakta hai. 10 baar chalao aur dekho kitni baar hota hai.',
    '**Privacy banaam debug.** Jitna mitaoge, utna kam dikhega. Beech ka raasta har company apna banati hai.',
    '**Quality ka ek number.** Aaj bhi koi ek pakka number nahi jo bata de ki AI theek hai. Kai kamzor signal milakar dekhne padte hain.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'AI ki galti 200 OK ke saath aati hai. Error log use nahi pakadta.',
    'Ek kaam = ek trace id. Har kadam = ek span.',
    'Tool ke args aur prompt ka version zaroor likho.',
    'Phone, email likhne se pehle mitao. Naam ki jagah id.',
    'Alert quality par bhi: jaanch, thumbs down, kharcha, version ke hisaab se.',
    'Har shikayat test set mein jaati hai.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Phir "Practice" mein galat quote ka raaz khud kholo, aur woh trace recorder likho jo kharcha jodta hai aur phone number chhupata hai.'],
];
