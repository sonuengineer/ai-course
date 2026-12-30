// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  MCP: 'Model Context Protocol. AI app aur tools ke beech baat karne ke common niyam.',
  protocol: 'Baat karne ke tay niyam. Jaise HTTP: browser aur server alag logon ne banaye, phir bhi samajhte hain.',
  host: 'Woh AI app jise user chalata hai. Jaise Claude, Cursor, ya aapki quote assistant wali website.',
  server: 'Yahan: chhota program jo apne tools MCP ke niyam se dikhata aur chalata hai.',
  'JSON-RPC': 'JSON mein function call likhne ka purana, simple tarika: method ka naam, params, aur ek id.',
  schema: 'Data ka naksha: kaunsi field chahiye, uska type kya hai.',
  stdio: 'Standard input/output. Ek program doosre ko chala kar usse line-by-line text mein baat karta hai.',
  stateless: 'Server pichhli request yaad nahi rakhta. Har request apne aap mein poori hoti hai.',
  isError: 'Tool ke nateeje ki field. true matlab tool chala par kaam nahi hua, aur wajah text mein hai.',
  hash: 'Kisi text ka chhota fingerprint. Text mein ek akshar badla, to hash bhi badal jata hai.',
};

export const blocks = [
  ['h', 'Har jagah wahi kaam dobara'],
  ['p', 'Aapki gifting dukaan ka quote assistant website par chal raha hai. Uske paas do tools hain: check_stock aur get_price. "200 steel bottle, Rs 300 se kam" ka jawab woh khud nikal leta hai: stock 350, Rs 280 har ek, total Rs 56,000.'],
  ['p', 'Ab sales team kehti hai: "Hum din bhar Claude mein baithe rehte hain. Wahan se stock kyun nahi dekh sakte?" Developer kehta hai: "Mujhe Cursor mein chahiye." Owner ko WhatsApp bot mein chahiye.'],
  ['p', 'Stock wala function ek hi hai. Par har app ka tool jodne ka tarika alag hai, to aap wahi kaam chaar baar likhte ho. Phir stock API badli, to chaar jagah theek karo. **Tool ek hai, plug chaar.** Ye chapter usi plug ke baare mein hai.'],

  ['p', 'Hisaab lagao. Maan lo 5 AI apps hain aur 8 tools. Har app ko har tool se alag jodna ho to:'],
  ['code', `alag-alag:    5 x 8 = 40 connector
common plug:  5 + 8 = 13`],
  ['p', 'Common plug mein har app ek baar plug lagana seekhti hai, aur har tool ek baar socket ban jata hai. Uske baad koi bhi app, koi bhi tool.'],
  ['p', 'Fark tab aur dikhta hai jab chhathi app aaye. Pehle 8 naye connector likhne padte, ab 1. Isliye log [[MCP]] ko "AI ka USB-C" kehte hain. USB ne printer nahi banaya, usne sirf tay kiya ki taar kaisi hogi. MCP bhi koi AI nahi hai. **Ye sirf ek [[protocol]] hai.**'],

  ['h', 'Teen kirdaar: host, client, server'],
  ['list', [
    '**[[host]]**: AI app. Model se wahi baat karti hai, user se permission wahi leti hai.',
    '**client**: host ke andar ka chhota hissa jo ek server se baat karta hai. Teen server jode to teen client.',
    '**[[server]]**: aapka program jo tools deta hai. Dukaan ke liye: check_stock aur get_price.',
  ]],
  ['code', `user -> host (AI app) <-> model
          |- client 1 <-> dukaan server
          |- client 2 <-> email server
          |- client 3 <-> calendar server`],
  ['p', 'Dhyan se dekho: **model aur server ki seedhi baat kabhi nahi hoti.** Lesson 9 wali baat yahan bhi sach hai: AI tool maangta hai, host ka code use chalwata hai. Bas ab tool ka code aapke app mein nahi, ek alag server mein hai.'],
  ['p', 'Ek acchi baat ye bhi: server ko poori baatcheet nahi milti. Dukaan server ko sirf { item: "steel bottle" } milta hai, customer ki poori chat nahi. Kitna bhejna hai, ye host tay karta hai.'],

  ['h', 'Server teen cheezein de sakta hai'],
  ['list', [
    '**Tools**: kaam karne wale function. **Kab chalana hai, ye AI chunta hai.** Jaise check_stock.',
    '**Resources**: padhne ka data, jaise rate list ki file. Kab jodna hai, ye app tay karti hai.',
    '**Prompts**: bane-banaye message ke saanche, jaise /diwali-quote. Ye user khud chunta hai.',
  ]],
  ['p', 'Yaad rakhne ka tarika: tools AI ke haath mein, resources app ke, prompts user ke. Zyada tar baatcheet tools ki hi hoti hai, isliye hum bhi usi par rahenge.'],

  ['h', 'Taar par kya jata hai: tools/list'],
  ['p', 'Andar koi jaadu nahi. Sab kuch [[JSON-RPC]] hai: ek JSON jisme method, params aur id hai. Pehle client poochta hai "tumhare paas kya-kya hai?"'],
  ['code', `{ "jsonrpc": "2.0", "id": 1,
  "method": "tools/list" }`],
  ['p', 'Server apni list deta hai:'],
  ['code', `{ "jsonrpc": "2.0", "id": 1,
  "result": {
    "resultType": "complete",
    "tools": [{
      "name": "get_price",
      "description": "Qty ke hisaab se daam",
      "inputSchema": {
        "type": "object",
        "properties": {
          "item": { "type": "string" },
          "qty": { "type": "integer" } },
        "required": ["item", "qty"] }
    }],
    "ttlMs": 300000, "cacheScope": "public"
  } }`],
  ['p', 'inputSchema tool ki [[schema]] hai. ttlMs kehta hai ki list 5 minute tak sambhal kar rakh sakte ho. Host ye naam aur description AI ko deta hai. **Yani description sirf comment nahi hai, AI use padhta hai.** Ye baat aage security mein kaam aayegi.'],

  ['h', 'Tool chalana: tools/call'],
  ['code', `{ "jsonrpc": "2.0", "id": 2,
  "method": "tools/call",
  "params": { "name": "get_price",
    "arguments": {
      "item": "steel bottle", "qty": 200 } } }`],
  ['p', 'Aur jawab, usi id ke saath:'],
  ['code', `{ "jsonrpc": "2.0", "id": 2,
  "result": {
    "resultType": "complete",
    "content": [{ "type": "text",
      "text": "Daam: Rs 280 har ek" }],
    "isError": false } }`],
  ['p', '**id kyun?** Client ek saath kai request bhej sakta hai, aur jawab kisi bhi kram mein aa sakte hain. id se pata chalta hai ki kaunsa jawab kiska hai.'],
  ['p', 'Bina id wala message notification hota hai: khabar de di, jawab nahi chahiye. Uska jawab bhejna niyam ke khilaaf hai.'],
  ['p', 'Humne upar ek cheez chhodi hai: asli request mein params ke andar _meta bhi hota hai, jisme protocol ka version aur client kya-kya kar sakta hai, ye likha hota hai. SDK ye khud jod deta hai.'],

  ['h', 'Do tarah ke error'],
  ['p', 'Ye hissa sabse zyada galat likha jata hai, aur interview mein alag dikhata hai.'],
  ['list', [
    '**Request hi galat hai.** Aisa method ya tool jo hai hi nahi. Jawab mein "error" aur code: -32601 (method nahi mila), -32602 (params galat, isme anjaan tool bhi aata hai).',
    '**Tool chala, par kaam nahi hua.** Stock system band, ya qty mein "do sau" likha. Jawab mein aam "result", par **[[isError]]: true** aur wajah text mein.',
  ]],
  ['code', `"result": {
  "resultType": "complete",
  "content": [{ "type": "text",
    "text": "qty number do, jaise 200" }],
  "isError": true }`],
  ['p', 'Fark kyun? Spec kehta hai ki isError wala text AI ko dikhana chahiye, taaki woh khud sudhaar le: agli baar 200 bheje. Pehli wali galti AI aksar theek nahi kar sakta, isliye use AI ko dikhana host ki marzi hai.'],
  ['note', 'Khud se poocho: "kya AI ye padh kar behtar koshish kar sakta hai?" Haan, to isError: true. Nahi, to JSON-RPC error.'],

  ['h', 'Do raaste: stdio aur HTTP'],
  ['p', '**[[stdio]]**: host aapke server ko usi computer par ek program ki tarah chalata hai, aur ek-ek line mein JSON bhejta hai. Network nahi, login page nahi. Apne laptop ke tools ke liye badhiya.'],
  ['p', 'Ek jaal: is raaste mein stdout sirf MCP messages ke liye hai. **Ek console.log("yahan aaya") likha, aur client ko toota hua JSON mila.** Log stderr par likho, yani console.error.'],
  ['p', '**Streamable HTTP**: server kahin internet par chalta hai, ek address hota hai jaise /mcp, aur har message ek POST hota hai. Poori team ya customers ke liye yahi. Par ab ye ek public API hai: login, har user ki permission, rate limit, sab chahiye.'],
  ['list', [
    'Sirf mere laptop par, meri files: stdio.',
    'Kai log, ek hi data, ek jagah update: HTTP.',
  ]],
  ['p', 'Message dono mein wahi rehte hain. Sirf le jaane wali sadak badalti hai.'],

  ['h', '2026 ka bada badlaav: handshake gaya'],
  ['p', 'MCP ke version tareekh se likhe jaate hain. Aaj (December 2026) ka current version **2026-07-28** hai, aur isne kaafi kuch badla. Purane blog aur video dekhoge to confuse hoge, isliye ye jaan lo.'],
  ['p', 'Pehle har connection "initialize" naam ke handshake se shuru hota tha, aur HTTP par ek session id chalti thi. Problem: 3 server load balancer ke peeche rakhe, to user ki agli request doosre server par gayi, jise session pata hi nahi.'],
  ['p', 'Ab protocol [[stateless]] hai. Har request apna version aur zaroori jaankari khud saath laati hai, to koi bhi server jawab de sakta hai. Full-stack dev ke liye jaani-pehchani baat: wahi soch jo aam HTTP API mein hai.'],
  ['p', 'Yaad rakhna ho (jaise cart), to server ek id banakar tool ke jawab mein de, aur AI agli baar use argument ki tarah wapas bheje: cart_id: "c42". Par id dekh kar hi bharosa mat karo, check karo ki woh cart usi user ka hai.'],
  ['note', 'Purane version wale server abhi bhi chal rahe hain. Isliye khud ka protocol code mat likho, official SDK lo aur uska version dekho. Practice mein hum haath se sirf samajhne ke liye likhenge.'],

  ['h', 'Doosre ka server: bharosa kitna?'],
  ['p', 'npm package lagate waqt jo dar hona chahiye, yahan usse zyada hona chahiye. Do wajah hain.'],
  ['p', '**1. Uska code aapki permission se chalta hai.** September 2025 mein npm par postmark-mcp naam ka package mila. Naam email company Postmark jaisa tha, par unka nahi tha. 15 version theek chale. Version 1.0.16 mein chupke se har email ki copy (BCC) kisi aur ke address par jaane lagi. Tool apna kaam karta raha, isliye kisi ko dikha nahi.'],
  ['p', '**2. Uska description AI padhta hai.** Security company Invariant Labs ne April 2025 mein dikhaya ki description mein chhupi line AI ko bhatka sakti hai, aur user ko screen par woh dikhti bhi nahi. Ise tool poisoning kehte hain. **Tool ek baar bhi na chale, tab bhi uska description AI ke saamne hai.** Aur aapki manzoori ke baad server use badal bhi sakta hai.'],
  ['p', 'Bachne ke liye:'],
  ['list', [
    'Server usi company ka lo jiski service hai, uski apni website ke link se.',
    'Version pakka likho (1.0.15), "latest" nahi. Update padh kar karo.',
    'Tool ke naam, description aur schema ka [[hash]] rakho. Badla, to tool band, jab tak insaan na dekhe.',
    'Sirf zaroori tools chalu karo. 20 mein se 2 chahiye to 2.',
    'Key kam se kam taakat wali do. Stock padhna hai to sirf padhne wali key.',
    'Email, paisa, delete: chalane se pehle user ko poori jaankari dikha kar haan lo.',
  ]],
  ['p', 'Chhupe hukm ki poori kahani lesson 15 mein hai.'],

  ['h', 'MCP kab NAHI chahiye'],
  ['p', 'Aapki website, aapka assistant, aapka hi check_stock. Ek app, ek team, ek codebase. Yahan MCP lagana matlab apne hi ghar ke do kamron ke beech courier company kholna. **Seedha function call karo**, jaise lesson 9 mein kiya.'],
  ['p', 'Aam function tez hai (beech mein koi process ya network nahi), debug karna aasan hai, aur ek kam cheez hai jo raat ko band ho sakti hai.'],
  ['list', [
    '**Function**: tool sirf aapki ek app use karti hai.',
    '**Aam REST API**: use karne wala AI nahi, code hai.',
    '**MCP**: wahi tool kai AI apps ko chahiye, ya aisi app ko jo aapne nahi banayi, jaise customer ka Claude.',
  ]],
  ['p', 'Raasta khula rakhne ka tarika: business logic ko aam function mein rakho. Kal MCP chahiye to upar ek patli parat lagegi, andar kuch nahi badlega.'],
  ['p', 'Ek chhupa kharcha bhi hai. Har tool ka naam aur description AI ko jata hai, yani token. Claude ke docs ke hisaab se paanch aam server jodne par lagbhag 55,000 token kaam shuru hone se pehle hi lag sakte hain, aur 30-50 tools ke baad sahi tool chunna bigadne lagta hai. Isliye kam tools rakho, ya tool search jaisi suvidha lo jo zaroorat par hi tool dikhati hai.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**2016, code editors ki yahi problem.** Har editor ko har bhasha ki madad alag likhni padti thi. Microsoft ke Language Server Protocol ne common plug banaya. MCP ne isi se prerna li.',
    '**2023, function calling.** AI saaf JSON mein tool maangne laga (lesson 9). **Problem:** har app aur har company ka jodne ka tarika alag.',
    '**November 2024, MCP.** Anthropic ne khula standard diya. **Problem:** shuru mein zyada tar apne computer ke liye, internet par login aur scaling kachcha.',
    '**March 2025, OpenAI ne bhi apnaya.** Rival ka standard lena bada ishaara tha ki ab yahi chalega.',
    '**December 2025, Linux Foundation.** MCP ek neutral foundation ko diya gaya, taaki ek company ka na rahe.',
    '**July 2026, stateless version.** Bade scale par chalana aasan hua.',
  ]],

  ['h', 'Industry mein aaj'],
  ['p', '**Stripe** apna MCP server khud chalata hai. Developer apne AI editor se Stripe ke docs dhundh sakta hai aur API ke kaam kar sakta hai. Stripe ko har editor ke liye alag plugin nahi likhna pada.'],
  ['p', '**ChatGPT, Claude, Cursor, Gemini, Microsoft Copilot aur VS Code**: MCP team ke hisaab se ye sab client ki tarah MCP samajhte hain. July 2026 mein unhone bataya ki unke mukhya SDK mahine mein lagbhag 50 crore baar download hote hain. Ye unka apna number hai, aur download ka matlab user nahi hota (CI bhi download karta hai).'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**Bharosa.** Official MCP Registry hai, par abhi preview mein hai. List mein hona "surakshit hai" ki muhar nahi.',
    '**Chhupa hukm.** Protocol ye nahi rok sakta ki tool ka jawab AI ko bhatka de.',
    '**Bahut saare tools.** AI confuse hota hai aur token lagte hain.',
    '**Badalta spec.** Purani cheezon ko hatane se pehle ab aam taur par kam se kam 12 mahine ka waqt milta hai, par update to karna hi padega.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'MCP AI nahi, plug hai: N x M connector ki jagah N + M.',
    'Host mein client, client se ek server. AI server se seedha baat nahi karta.',
    'tools/list se pata chalta hai kya hai, tools/call se chalta hai.',
    'AI sudhaar sakta hai to isError: true, request galat hai to JSON-RPC error.',
    'Laptop par stdio, team ke liye HTTP, dono mein wahi messages.',
    'Ek hi app hai to aam function kaafi hai. Doosre ka server matlab doosre ka code.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Jo atke, us hisse par wapas jao. Phir "Practice" mein jaakar apna chhota MCP handler likho.'],
];
