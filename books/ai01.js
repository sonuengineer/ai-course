// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  LLM: 'Large Language Model. Bahut saare text se seekha hua AI, jo aage ka text likhta hai. Jaise Claude ya GPT.',
  API: 'Ek program ka doosre program se baat karne ka raasta. Yahan: aapka server AI company ke server ko request bhejta hai.',
  token: 'Text ka chhota tukda, aksar ek shabd ya uska hissa. AI ka bill isi se banta hai.',
  tokenizer: 'Woh hissa jo text ko token mein todta hai. Har company aur model ka apna hota hai.',
  'context window': 'Ek baar mein AI zyada se zyada kitne token dekh sakta hai. Bheja hua aur likha hua, dono milakar.',
  stateless: 'Jo pichhli request yaad nahi rakhta. Har request apne aap mein poori honi chahiye.',
  stop_reason: 'Response ki ek field jo batati hai ki AI ne likhna kyun roka.',
  usage: 'Response ki ek field jisme likha hota hai ki kitne token lage. Bill isi se banta hai.',
  cache: 'Pehle ka kaam sambhal kar rakhna, taaki dobara na karna pade.',
  'system prompt': 'AI ke liye aapke niyam, customer ke message se alag. Jaise "tum gifting dukaan ke assistant ho".',
};

export const blocks = [
  ['h', 'Pehle mahine ka bill'],
  ['p', 'Aapne gifting dukaan ki website par AI assistant lagaya. Customer poochta hai "200 steel bottle, Rs 300 se kam mein?", AI jawab deta hai. Sab khush.'],
  ['p', 'Jawab sahi aaye, isliye aapne har sawaal ke saath poori product list bhej di: 500 product. Test mein 20 sawaal kiye, kharcha kuch rupaye. Theek laga.'],
  ['p', 'Mahine ke ant mein 10,000 sawaal ho chuke the. Bill Rs 16,000 ke upar aaya. Jabki har customer ko asal mein 5 product hi dekhne the, aur sirf woh bhejte to Rs 200 bhi na lagte.'],
  ['p', 'Code mein koi bug nahi tha. **Bas kisi ne ye nahi socha tha ki AI ko bheja har shabd paisa hai.** Ye chapter usi ke baare mein hai: ek AI call mein kya jata hai, kya aata hai, aur bill kahan se banta hai.'],

  ['h', 'LLM asal mein kya karta hai'],
  ['p', 'Ek [[LLM]] ka kaam sunne mein chhota lagta hai: diye gaye text ke baad agla tukda kya aana chahiye, ye andaza lagana. Phir us tukde ko jod kar agla. Phir agla. Jab tak jawab poora na ho.'],
  ['p', 'Phone ke keyboard par upar teen shabd ke sujhav aate hain na? Kuch waisa hi, par bahut zyada bada aur bahut zyada samajhdaar.'],
  ['p', 'Is ek baat se teen kaam ki cheezein nikalti hain:'],
  ['list', [
    'Jawab ek-ek tukda karke banta hai. **Isliye lamba jawab dheere aata hai.**',
    'Woh andaza hai, database ki query nahi. **Isliye pura bharosa dikha kar galat bhi bol sakta hai.**',
    'Same sawaal par shabd badal sakte hain. **Isliye uske jawab ko code mein == se mat milao.**',
  ]],

  ['h', 'Ek call mein kya jata hai'],
  ['p', 'Full-stack dev ke liye acchi khabar: ye ek aam POST request hai. [[API]] ka address, ek key, aur JSON. Bas.'],
  ['p', 'JavaScript mein, Anthropic ki library ke saath:'],
  ['code', `import Anthropic from '@anthropic-ai/sdk';
const client = new Anthropic();

const response = await client.messages.create({
  model: 'claude-opus-5-6',
  max_tokens: 16000,
  system: 'Tum gifting dukaan ke assistant ho.',
  messages: [
    { role: 'user',
      content: '200 steel bottle chahiye' },
  ],
});`],
  ['p', 'Python mein bhi wahi cheez:'],
  ['code', `import anthropic
client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,
    system="Tum gifting dukaan ke assistant ho.",
    messages=[
        {"role": "user",
         "content": "200 steel bottle chahiye"},
    ],
)`],
  ['p', 'Chaar cheezein yaad rakho:'],
  ['list', [
    '**model**: kaunsa AI. Mehnga aur samajhdaar, ya sasta aur tez.',
    '**system**: aapke niyam. Ise [[system prompt]] kehte hain.',
    '**messages**: ab tak ki baatcheet.',
    '**max_tokens**: jawab zyada se zyada kitna lamba ho sakta hai.',
  ]],
  ['p', 'OpenAI ya Google ki API mein naam thode alag hain, par dhaancha yahi hai. Ek samajh li to doosri ek ghante ka kaam hai.'],

  ['h', 'Key kahan rakhni hai'],
  ['p', 'Upar key dikhi nahi, kyunki library use server ke environment se khud utha leti hai (ANTHROPIC_API_KEY). Ye jaan-boojh kar hai.'],
  ['p', '**Key kabhi browser mein nahi jaani chahiye.** React code mein likhi key koi bhi browser ke Network tab mein dekh sakta hai. Phir woh aapke paise se apna AI chalayega.'],
  ['p', 'Vite mein ek jaal hai: jo env VITE_ se shuru hoti hai, woh build ke time browser wale code mein likh di jaati hai. To VITE_AI_KEY ko .env mein rakhna bhi chhupana nahi hai.'],
  ['code', `React  ->  aapka Laravel server  ->  AI API
           (key yahan hai)
           (login aur limit bhi yahan)`],
  ['p', 'Beech mein apna server hone ka ek aur fayda hai: wahan aap gin sakte ho ki kis user ne kitna use kiya, aur rok bhi sakte ho.'],

  ['h', 'Token: AI ki ginti'],
  ['p', 'AI akshar ya shabd nahi ginta, woh [[token]] ginta hai. Aam shabd aksar ek token hota hai. Lamba ya anjaan shabd kai tukdon mein toot jata hai.'],
  ['code', `I need 200 steel bottles
-> I | need | (space) | 200 | steel | bottles

Mujhe Diwali se pehle
-> M | uj | he | Di | wali | se | pe | hle`],
  ['p', 'Dekho: "need" ek token hai, par "Mujhe" teen. Kyunki [[tokenizer]] ne jin shabdon ko baar-baar dekha hai, unke liye ek tukda bana rakha hai. Roman mein likhi Hindi usne kam dekhi hai.'],
  ['p', 'Hindi (Devanagari) ki kahani mazedaar hai. Humne ek hi line OpenAI ke teen tokenizer se gini:'],
  ['list', [
    '2020 wala: English 13, Hinglish 21, Hindi **78**.',
    '2023 wala: English 14, Hinglish 22, Hindi **49**.',
    '2024 wala: English 13, Hinglish 20, Hindi **18**.',
  ]],
  ['p', 'Internet par aapko likha milega ki "Hindi 5 guna mehngi hai". Kabhi sach tha. Is line par ab Hindi, Hinglish se bhi thodi sasti nikli. **Seekh: purane number mat dohrao, apne model par khud gino.**'],
  ['note', 'Angrezi mein mota andaza: 1 token lagbhag 4 akshar. Sirf andaze ke liye. Pakki ginti ke liye Claude mein count_tokens hai, aur bill ke liye response ka usage.'],

  ['h', 'Bill kaise banta hai'],
  ['p', 'Daam 10 lakh (1 million) token par hota hai, aur do alag daam hote hain: jo aap bhejte ho (input), aur jo AI likhta hai (output). December 2026 mein Claude ke daam:'],
  ['code', `            input    output   (dollar, 10 lakh token)
Haiku 5.5   0.10     0.50     *
Sonnet 5.6  2        10
Opus 5.6    4        20

* 1 lakh token tak ke prompt ka daam`],
  ['p', '**Output input se 5 guna mehnga hai.** Doosri companies mein bhi output mehnga hota hai, guna alag ho sakta hai. Lambe jawab do baar chubhte hain: paisa bhi, intezaar bhi.'],
  ['p', 'Ek quote ka hisaab Sonnet par. 3,000 token bheje, 400 token ka jawab aaya:'],
  ['code', `input:   3000 x 2  / 10,00,000 = 0.006 dollar
output:   400 x 10 / 10,00,000 = 0.004 dollar
total:                           0.01 dollar`],
  ['p', 'Ek sawaal 1 cent, yaani lagbhag 94 paise (1 dollar = Rs 94 maan kar). Mahine ke 10,000 sawaal: 100 dollar, yaani Rs 9,400. Wahi kaam Opus par Rs 18,800, aur Haiku par lagbhag Rs 470.'],
  ['p', 'Ab sabse kaam ka sawaal: kya Haiku ka jawab kaafi accha hai? Ye daam dekh kar nahi, test karke pata chalta hai. Lesson 14 isi par hai.'],
  ['note', 'Interview mein ye hisaab board par kar dena bahut asar karta hai. Formula: (input x daam + output x daam) / 10 lakh, phir x sawaal.'],

  ['h', 'AI ko kuch yaad nahi'],
  ['p', 'API [[stateless]] hai, theek waise jaise HTTP. Aapne pehli request mein kaha "mera naam Ravi hai", doosri mein poocha "mera naam kya hai?", to use nahi pata.'],
  ['p', 'Chat app mein lagta hai ki yaad hai, kyunki app har baar poori purani baatcheet dobara bhejti hai:'],
  ['code', `messages: [
  { role: 'user',      content: '200 bottle?' },
  { role: 'assistant', content: 'Rs 56,000.' },
  { role: 'user',      content: 'Aur 300?' },
]`],
  ['p', '"Aur 300?" ka matlab AI ko upar ki do line se hi samajh aata hai. Woh do line na bhejo to woh poochega: 300 kya?'],
  ['p', 'Iska bill par asar dekho. Maan lo niyam aur product list 3,000 token hain, aur har sawaal-jawab 500 token jodta hai. 10 sawaal ki chat:'],
  ['list', [
    'Pehla sawaal: 3,000 token bheje.',
    'Daswan sawaal: 7,500 token bheje.',
    'Poori chat: **52,500 token**, jabki nayi baatein sirf 5,000 ki thi.',
  ]],
  ['p', 'Kuch API ab history apne server par rakhne ki suvidha deti hain, taaki aapko dobara na bhejni pade. Isse request chhoti hoti hai, par model use phir bhi padhta hai, to bill muft nahi hota.'],

  ['h', 'Context window: mez kitni badi hai'],
  ['p', '[[context window]] ko mez samjho. AI sirf wahi dekh sakta hai jo mez par rakha hai: niyam, purani baatein, product list, aur uska apna jawab.'],
  ['p', '2020 mein GPT-3 ki mez lagbhag 2,000 token ki thi, yaani 3-4 panne. Aaj kai Claude model 10 lakh token le lete hain, yaani kai moti kitaabein.'],
  ['p', 'To phir sab kuch mez par kyun na rakh dein? Teen wajah:'],
  ['list', [
    '**Paisa.** Mez par rakha har kagaz, har sawaal par dobara gina jata hai.',
    '**Der.** Zyada padhna hai to jawab shuru hone mein time lagta hai.',
    '**Dhyan.** Bheed mein kaam ki baat chhoot sakti hai. 2023 ke paper "Lost in the Middle" ne dikhaya ki lambe text ke beech rakhi jaankari models kam pakadte the.',
  ]],
  ['p', 'Naye models is mein kaafi behtar hain, par usool wahi hai: **mez badi hai, iska matlab ye nahi ki bhar do.**'],

  ['h', 'Jawab ko dhyan se padho'],
  ['p', 'Wapas ye aata hai:'],
  ['code', `{
  content: [
    { type: 'thinking', thinking: '' },
    { type: 'text', text: 'Total Rs 56,000' }
  ],
  stop_reason: 'end_turn',
  usage: { input_tokens: 3000,
           output_tokens: 400 }
}`],
  ['p', '**content ek list hai.** Bahut se log content[0].text likhte hain. Naye model pehle "thinking" block bhej sakte hain, tab wahan text hota hi nahi. Sahi tarika: type "text" wale saare block chuno aur jodo.'],
  ['p', '**[[stop_reason]] zaroor dekho.** Ye batata hai ki AI kyun ruka:'],
  ['list', [
    '**end_turn**: baat poori ho gayi. Sirf yahi aam, theek wala haal hai.',
    '**max_tokens**: aapki limit aa gayi, jawab beech mein kata.',
    '**tool_use**: AI koi tool chalwana chahta hai (lesson 9).',
    '**refusal**: AI ne suraksha ki wajah se mana kiya. Content khaali ho sakta hai.',
  ]],
  ['p', 'Khatra ye hai ki inme se koi bhi error nahi hai. Status 200 aata hai, try/catch kuch nahi pakadta. "Total Rs 56" jaisa kata hua quote seedha customer tak chala jata hai.'],
  ['p', 'Ek aur baat: AI jo mann mein sochta hai, uske token bhi output mein ginte hain, chahe aapko dikhein ya nahi. Isliye max_tokens bahut chhota rakhoge to ho sakta hai saara budget sochne mein hi chala jaye aur jawab khaali aaye.'],
  ['p', '**[[usage]] database mein save karo.** User, feature, model, input, output. Ek chhoti si table. Bill badhe to wahi batayegi ki kahan se badha. Uske bina aap andhere mein ho.'],

  ['h', 'Bill kam karne ke 5 tarike'],
  ['p', 'Isi kram mein socho. Upar wale aasan hain aur quality ko nahi chhedte.'],
  ['list', [
    '**1. Kam bhejo.** 500 product nahi, kaam ke 5. Hamare demo mein input 8,613 token se 98 par aaya.',
    '**2. Dobara wala hissa cache karo.** Niyam aur list har baar same hain? [[cache]] unhe bahut saste mein padhta hai.',
    '**3. Chhota jawab maango.** "3 line mein jawab do" likh do. Output sabse mehnga hai.',
    '**4. Jaldi nahi hai to batch.** Raat ko 5,000 product ke description likhne hain? Batch API aadhe daam par karti hai, par jawab turant nahi aata.',
    '**5. Aasan kaam chhote model ko.** "Ye message order hai ya shikayat?" ke liye sabse bada model nahi chahiye.',
  ]],
  ['p', 'Cache thoda samajh lo, interview mein aata hai. Sonnet 5.6 par 10 lakh token padhne ke 2 dollar lagte hain, par cache se padhne ke 0.10 dollar. Yaani 20 guna sasta. Pehli baar cache mein rakhne ka daam thoda zyada (1.25 guna) lagta hai.'],
  ['p', 'Shart ek hai: **shuru ka hissa bilkul same hona chahiye.** Ek akshar badla to uske baad ka sab dobara poore daam par. Isliye niyam aur list upar rakho, customer ka sawaal neeche. System prompt mein aaj ki date aur time likh doge to cache kabhi kaam nahi karega.'],
  ['p', 'Aur cache kuch minute hi tikta hai (aam taur par 5), aur bahut chhote prompt par lagta hi nahi. Din mein 10 sawaal aate hain to fayda kam hoga.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**Pehle: apna model khud banao.** Har kaam ke liye alag model: ek shikayat pehchanne ka, ek anuvaad ka. **Problem:** data, GPU aur ML team chahiye. Aam web dev ke bas ka nahi tha.',
    '**June 2020, GPT-3 ki API.** Pehli baar ek hi model se bahut saare kaam, sirf ek HTTP request se. **Problem:** mehnga tha, aur mez chhoti thi.',
    '**March 2023, gpt-3.5-turbo.** Baatcheet ke liye bani API, roles ke saath: system, user, assistant. OpenAI ke hisaab se purane model se 10 guna sasti. Yahin se har app mein AI aane laga. **Problem:** log poori history aur bade document bhejne lage, bill phir badhe.',
    '**2024, prompt caching.** Dobara bheje gaye text par chhoot. **Problem:** prompt ka kram sahi na ho to fayda milta hi nahi.',
  ]],
  ['p', 'Daam bahut tezi se gire hain. Epoch AI ne naapa ki ek jaisi quality ka daam saal mein 9 se 900 guna tak gira, kaam ke hisaab se. GPT-4 jitni vigyan ki samajh ka daam lagbhag 40 guna har saal gira.'],
  ['note', 'Phir bhi companies ka AI bill badh raha hai. Kyun? Token saste hue, par ab ek kaam mein kahin zyada token lagte hain: agent 20 baar bulata hai, model pehle sochta hai, documents bade hain.'],

  ['h', 'Industry mein aaj'],
  ['p', '**Cursor (code likhne wala editor), June-July 2025.** Pehle mahine ki 500 request ka plan tha. Naye models lambe kaam karne lage, aur unke hisaab se sabse bhaari request aam request se lagbhag 10 guna mehngi padne lagi. Unhone plan ko token ke kharche par badal diya.'],
  ['p', 'Par users ko theek se samjhaya nahi. Kai logon ko achanak bill aaya. Company ne maafi maangi aur paise lautaye. **Seekh: "ek request" kharche ka sahi naap nahi hai. Token hai.** Aur apna SaaS plan banao to limit saaf dikhao.'],
  ['p', '**Notion: prompt caching.** Anthropic ke customer page ke hisaab se caching se unka kharcha 90% tak aur intezaar 85% tak kam hua. Dhyan rahe, ye bechne wali company ka diya number hai, aur lambe same prompt par hi itna fayda hota hai.'],
  ['p', 'Badi teams mein aaj aam taur par ye milta hai: beech mein apna ek server jisse saari AI call guzarti hain, har call ka usage record, har customer ki limit, aur aasan kaam chhote model ko.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**Kharcha pehle se pata nahi.** Jawab kitna lamba hoga, model kitna sochega, ye pehle se pakka nahi. Sirf max_tokens se upar ki hadd bandh sakti hai.',
    '**Fixed price bechna mushkil.** Aap customer se mahine ke Rs 999 lete ho, par ek bhaari user Rs 3,000 kha sakta hai. Cursor ki kahani yahi thi.',
    '**Same jawab ki guarantee nahi.** Same sawaal, thoda alag jawab. Testing isliye mushkil hai.',
    '**Model badalte rehte hain.** Naya model aata hai, purana band hota hai, tokenizer badalta hai, aur aapki ginti bhi.',
  ]],
  ['p', 'In daam aur model ke naam ko ratna mat. Kuch mahine mein badal jayenge. **Hisaab lagane ka tarika yaad rakho**, daam interview se pehle ek baar dekh lena.'],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'AI call ek aam POST request hai. Key sirf server par.',
    'Bill token se: input x daam + output x daam. Output mehnga hai.',
    'AI ko yaad nahi. Har baar poori history jaati hai, isliye lambi chat mehngi.',
    'Mez badi hai, par kaam ka hissa hi bhejo.',
    'stop_reason dekhe bina jawab customer ko mat do.',
    'usage save karo, warna bill ka raaz kabhi nahi khulega.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Jo atke, us hisse par wapas jao. Phir "Practice" mein jaakar jawab padhne wala function khud likho.'],
];
