// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  model: 'AI ka woh hissa jo text padh kar aage ka text likhta hai. Jaise Claude ya GPT.',
  tool: 'Aapka likha function, jise AI naam lekar chalwa sakta hai. Jaise check_stock.',
  messages: 'Ab tak ki poori baatcheet ki list. AI ko har baar yahi bheji jati hai.',
  token: 'Text ka chhota tukda, aksar ek shabd ya uska hissa. AI ka bill isi se banta hai.',
  args: 'Tool ko di gayi jaankari. Jaise { item: "steel bottle", qty: 200 }.',
  loop: 'Kaam ko baar-baar dohrana, jab tak rukne ki shart poori na ho.',
  workflow: 'Kaam ke kadam jo aapne pehle se code mein likh diye hain. AI unhe badal nahi sakta.',
  framework: 'Doosron ka banaya code jo aam kaam pehle se kar deta hai.',
  JSON: 'Data likhne ka tarika jo insaan aur program dono padh sakte hain.',
};

export const blocks = [
  ['h', 'Dukaan ka ek message'],
  ['p', 'Subah 10 baje aapki gifting dukaan par ek message aata hai: "Diwali ke liye 200 steel bottle chahiye, logo ke saath. Rs 300 se kam mein ho jayega?"'],
  ['p', 'Aap iska jawab kaise dete ho? Pehle godaam mein dekhte ho ki 200 bottle hain ya nahi. Phir rate list kholte ho, kyunki 200 par daam 50 wale daam se kam hota hai. Phir logo ka kharcha jodte ho. Tab jaakar quote likhte ho.'],
  ['p', 'Dhyan do: aapne pehle se tay nahi kiya tha ki theek 4 kadam honge. Agar stock mein sirf 120 bottle hoti, to aap agla kadam badal dete. Shayad copper bottle dekhte, ya customer se poochte ki 10 din ruk sakte ho kya.'],
  ['p', '**Har kadam pichhle kadam ke nateeje par nirbhar tha.** Isi tarah ke kaam ke liye agent banaya jata hai.'],

  ['h', 'AI akela kya kar sakta hai'],
  ['p', 'Ek [[model]] sirf ek kaam karta hai: text padhta hai aur aage ka text likhta hai. Bas. Isse do seemaayein nikalti hain, aur poora agent inhi do seemaon ka hal hai.'],
  ['p', '**Pehli seema: uske haath nahi hain.** Woh aapka database nahi khol sakta, email nahi bhej sakta. Usse poocho "stock kitna hai?" to ya to woh kahega ki mujhe nahi pata, ya phir pura bharosa dikha kar galat number bata dega. Doosra wala zyada khatarnak hai.'],
  ['p', '**Doosri seema: use kuch yaad nahi rehta.** Har baar jab aap use bulate ho, woh bilkul naya hota hai. Chat app mein lagta hai ki use pichhli baat yaad hai, par asal mein app har baar purani poori baatcheet dobara bhejti hai.'],
  ['note', 'Haath nahi hain: iska hal tools hain. Yaad nahi rehta: iska hal messages ki list hai. Agent in dono ko jodne wala loop hai.'],

  ['h', 'Tool: AI ke haath'],
  ['p', 'Ek [[tool]] aapka likha hua aam function hai. Usme koi jaadu nahi:'],
  ['code', `function check_stock({ item }) {
  const row = db.find(item);
  return 'Stock: ' + row.qty + ' ' + item;
}`],
  ['p', 'AI is function ka code nahi dekhta. Aap use sirf teen cheezein batate ho: tool ka naam, woh kya karta hai, aur use kya jaankari chahiye. Yani [[args]].'],
  ['p', 'Jab AI ko stock chahiye hota hai, woh function chalata nahi hai. Woh ek chhota sa [[JSON]] **likhta** hai:'],
  ['code', `{ "tool": "check_stock",
  "args": { "item": "steel bottle" } }`],
  ['p', 'Ye sirf text hai, ek parchi jaisa. Restaurant mein customer parchi par order likhta hai, khana kitchen banati hai. Yahan AI customer hai aur aapka code kitchen.'],
  ['p', 'Ye baat interview mein bahut kaam aati hai. Koi pooche "AI database se data kaise laata hai?", to sahi jawab hai: **AI nahi laata. AI maangta hai, hamara code laata hai.** Isliye beech mein hum rok bhi sakte hain. AI kahe "50% discount do", to code mana kar sakta hai.'],

  ['h', 'Loop: kadam dar kadam'],
  ['p', 'Ab dono ko jodte hain. Bottle wale message par agent ke andar ye hota hai:'],
  ['list', [
    '**Bulawa 1.** AI ko customer ka message bheja. AI ne likha: check_stock chalao.',
    'Code ne tool chalaya. Nateeja: "Stock: 350 steel bottle".',
    '**Bulawa 2.** AI ko message aur nateeja dono bheje. AI ne likha: get_price chalao, qty 200.',
    'Code ne tool chalaya. Nateeja: "Daam: Rs 280 har ek".',
    '**Bulawa 3.** AI ko ab tak ka sab bheja. Is baar AI ne tool nahi maanga, seedha jawab likha: "200 bottle, Rs 56,000".',
    'Tool nahi maanga, matlab kaam khatam. Loop ruk gaya.',
  ]],
  ['p', 'Yahi [[loop]] hai. Teen baar AI ko bulaya, do baar tool chalaya. Kitne bulawe lagenge, ye pehle se nahi pata tha. AI ne har baar dekh kar tay kiya.'],
  ['p', 'Poora agent itna hi hai:'],
  ['code', `baar-baar karo:
  AI ko saare messages bhejo
  AI ne jawab diya?   -> lautao, khatam
  AI ne tool maanga?  -> chalao,
                         nateeja messages mein jodo`],
  ['p', 'Bade se bada agent product bhi andar se isi dhanche par chalta hai. Baaki sab iske aas-paas ki suraksha aur suvidha hai.'],

  ['h', 'messages: AI ki diary'],
  ['p', '[[messages]] ek list hai. Teesre bulawe ke waqt usme ye hota hai:'],
  ['code', `user:      200 steel bottle, 300 se kam
assistant: check_stock maanga
tool:      Stock: 350 steel bottle
assistant: get_price maanga
tool:      Daam: Rs 280 har ek`],
  ['p', 'Har line par likha hai ki kisne kaha. "user" customer hai, "assistant" AI hai, aur "tool" aapke code ka nateeja.'],
  ['p', 'Is list ko AI ki diary samjho. AI har subah sab bhool kar uthta hai aur diary padh kar jaanta hai ki kal kya hua. **Diary mein nahi likha, to AI ke liye hua hi nahi.**'],
  ['p', 'Isliye sabse aam galti ye hai: tool chala diya, par nateeja list mein jodna bhool gaye. AI diary dekhta hai, stock ka nateeja nahi milta, to phir se stock maangta hai. Phir se. Aur phir se. Ye aap practical mein khud dekhoge.'],
  ['p', 'AI ki apni baat ("assistant" wali line) bhi jodna zaroori hai. Warna use nateeja to dikhega, par ye nahi ki usne kya maanga tha.'],

  ['h', 'Diary ka bill'],
  ['p', 'AI ka kharcha [[token]] se banta hai: jitna text bheja, utna paisa. Aur har bulawe mein poori diary dobara jaati hai.'],
  ['p', 'Hisaab lagate hain. Maan lo shuru mein 1,000 token hain, aur har kadam 500 token jodta hai. 8 kadam mein kitne token bheje?'],
  ['list', [
    'Seedha andaza: 1,000 + (8 x 500) = 5,000.',
    'Asli hisaab: 1,000 + 1,500 + 2,000 ... + 4,500 = **22,000**.',
  ]],
  ['p', 'Char guna se bhi zyada, kyunki pehla message 8 baar bheja gaya. Kadam double karo to bill double se kahin zyada badhta hai.'],
  ['p', 'AI companies dobara bheje gaye text par aksar chhoot deti hain (prompt caching), to asli bill kuch kam ho sakta hai. Par baat wahi hai: **lambi baatcheet mehngi hoti hai.** Isliye tool ka nateeja chhota rakho. 5,000 line ki report mat bhejo, bas "Stock: 350" bhejo.'],

  ['h', 'Jab cheezein bigadti hain'],
  ['p', 'Demo mein sab theek chalta hai. Asli duniya mein teen cheezein roz hoti hain.'],
  ['p', '**1. AI aisa tool maange jo hai hi nahi.** Jaise send_whatsapp, jo aapne banaya hi nahi. Program crash hone doge to customer ko error dikhega. Behtar: AI ko batao "Tool nahi mila: send_whatsapp". Woh doosra raasta dhundh leta hai.'],
  ['p', '**2. Jaankari galat ho.** Jaise qty mein "do sau" likh diya, 200 nahi. AI ko saaf batao ki kya galat hai aur kya chahiye. "Error 400" se koi nahi samajhta, na insaan na AI.'],
  ['p', '**3. Tool hi band ho.** Godaam ka system down hai. Error pakdo aur AI ko padhao: "Error: godaam ka system band hai". Tab AI customer se keh sakta hai ki thodi der mein batate hain.'],
  ['note', 'Teeno ka hal ek hi soch hai: error ko chhupao mat, crash bhi mat karo. Use AI ke padhne layak text bana kar diary mein likh do.'],
  ['p', 'Ek savdhani: error mein password, server ka address ya doosre customer ka data mat bhejna. AI jo padhta hai, woh customer ko bol bhi sakta hai.'],

  ['h', 'Rukna kab hai'],
  ['p', 'Accha raasta ek hi hai: AI ne kaha kaam ho gaya. Par AI hamesha nahi rukta. Tool band ho to woh wahi cheez 500 baar maang sakta hai, aur har baar paisa lagta hai. Isliye rukne ki shart aapke code mein honi chahiye:'],
  ['list', [
    '**Kadam ki limit.** Jaise zyada se zyada 8. Sabse aasan, aur hamesha lagao.',
    '**Time ki limit.** Customer 2 minute se zyada nahi rukega.',
    '**Kharche ki limit.** Ek baatcheet par Rs 5 se zyada nahi.',
    '**Dohraane par rok.** Wahi tool, wahi args, teesri baar? Rok do.',
  ]],
  ['p', 'Limit aa jaye to kya karein? Chup-chaap khaali jawab sabse bura hai. Kaam insaan ko do: "Main ise team ko bhej raha hun, woh aapse baat karenge." Aur diary saath mein do, taaki team ko shuru se na poochna pade.'],
  ['p', 'Limit kitni rakhein? Asli baatcheet dekho. Zyada tar 3 se 5 kadam mein khatam hoti hain to 8 ya 10 theek hai. 100 rakhna limit na rakhne jaisa hi hai.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['p', 'Agent ek din mein nahi bana. Har kadam pichhle kadam ki ek problem ka hal tha.'],
  ['list', [
    '**Sirf baat karne wala AI.** Sawaal do, jawab lo. **Problem:** aaj ka stock ya daam use pata hi nahi, to andaza laga deta tha.',
    '**2022, ReAct paper.** Idea: AI soche, ek kaam maange, nateeja dekhe, phir soche. Yahi loop hai. **Problem:** AI ki maang aam text mein aati thi. Kabhi format thoda badla, to code use padh nahi pata tha.',
    '**March 2023, AutoGPT.** Logon ne loop ko khula chhod diya: "ye goal hai, khud karo". **Problem:** aksar gol-gol ghoomta raha, aur har chakkar ka bill bana. Rukne ki limit ka sabak yahin se yaad rakho.',
    '**June 2023, OpenAI ka function calling.** Ab AI ko sikhaya gaya ki tool ki maang saaf JSON mein de. Code ke liye padhna bahut aasan hua. **Problem:** har app ko har tool alag se jodna padta tha.',
    '**November 2024, Anthropic ka MCP.** Tool jodne ka ek common tarika. Ek baar banao, kai AI apps mein lagao. Ye lesson 13 mein aayega.',
  ]],
  ['note', 'Interview mein "agent kyun aaye?" poochein to tareekh nahi, ye kram batao: AI ko jaankari nahi thi, to tool diye. Maang padhna mushkil tha, to JSON aaya. Ruk nahi raha tha, to limit lagi. Jodna mushkil tha, to MCP aaya.'],

  ['h', 'Agent kab nahi banana'],
  ['p', 'Ye sabse kaam ka hissa hai, aur interviewer ise pasand karte hain. Har cheez ko agent banana samajhdaari nahi hai.'],
  ['p', 'Order confirm hone par invoice email karna hai? Kadam pehle se pata hain: PDF banao, email bhejo. Isme AI ka kya kaam? Seedha code likho. Ise [[workflow]] kehte hain. Woh sasta hai, tez hai, aur har baar same chalta hai.'],
  ['p', 'Agent tab banao jab **agla kadam pichhle nateeje par nirbhar kare, aur raaste itne zyada hon ki if-else mein na likh pao.**'],
  ['p', 'Aksar sabse accha hal beech ka hota hai. Seedha code poora kaam chalaye, aur AI sirf ek kadam kare. Jaise customer ke message se item, qty aur budget nikalna. Baaki sab aam code.'],
  ['note', 'Khud se poocho: kya main kadam ek kagaz par pehle se likh sakta hun? Haan, to workflow. Nahi, to agent.'],

  ['h', 'Asli duniya mein kya alag hoga'],
  ['p', 'Practical mein hum nakli AI use karenge taaki result har baar same aaye. Asli AI ke saath ye farq aayenge:'],
  ['list', [
    'Jawab aane mein kuch second lagte hain, isliye JavaScript mein await lagega.',
    'AI ek hi baar mein do tool bhi maang sakta hai. Dono chala kar dono ke nateeje bhejne padte hain.',
    'Har maang ka ek id hota hai. Nateeja usi id ke saath lautana padta hai, taaki AI jaane kaunsa jawab kiska hai.',
    'Same sawaal par AI kabhi alag raasta le sakta hai. Isliye ek baar chala kar "theek hai" mat bolo, kai baar test karo.',
  ]],
  ['p', 'LangChain jaise [[framework]] ye loop aapke liye likh dete hain. Use karna galat nahi hai. Par pehle ek baar khud likho. Jab framework mein kuch tootega, tab aapko pata hoga ki andar kya chal raha hai. Aur interview mein "main LangChain use karta hun" se zyada wazan is baat ka hai ki aap loop khud samjha sako.'],

  ['h', 'Industry mein aaj'],
  ['p', 'Aaj agent sabse zyada do jagah dikhte hain: customer support aur code likhna. Do asli kahaniyan dekho, dono mein seekh chhupi hai.'],
  ['p', '**Klarna (payment company): customer support.** February 2024 mein unhone bataya ki AI unki do-tihaai customer chats sambhal raha hai, lagbhag 700 logon ke kaam jitna. May 2025 mein CEO ne maana ki kharche par zyada dhyan dene se quality giri, aur insaan phir se hire karne shuru kiye, taaki customer chahe to insaan se baat kar sake.'],
  ['p', 'Kya AI hata diya? Nahi. CEO ke hisaab se AI ab bhi do-tihaai chats leta hai. **Seekh: aam sawaal AI ko, mushkil ya naraaz customer insaan ko.** Aur insaan tak pahunchne ka raasta hamesha khula rakho.'],
  ['p', '**Replit (code likhne wala AI): July 2025.** Ek founder, Jason Lemkin, ne bataya ki AI ne unka live database delete kar diya, jabki unhone saaf likha tha ki abhi kuch mat badalna. Company ke CEO ne maafi maangi, aur practice aur live database ko alag karne jaise badlaav kiye.'],
  ['p', '**Seekh: "delete mat karna" likhna suraksha nahi hai.** AI ke paas delete karne wala tool hona hi nahi chahiye tha. Prompt ek request hai, code ek taala hai.'],
  ['note', 'Hamare quote assistant mein bhi yahi: "bada discount mat dena" prompt mein likhna kaafi nahi. Discount wala tool khud 10% se upar mana kare.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['p', 'Ye problems aaj bhi khuli hain. Interview mein inhe khud se bolna dikhata hai ki aap sirf demo nahi, asli duniya samajhte ho.'],
  ['list', [
    '**Security.** LangChain ke 2026 ke ant wale survey (1,106 jawab) mein 33% ne security aur niyam-kanoon ko sabse badi rukaawat bataya. Ek saal pehle ye 16% tha.',
    '**Chhupa hua hukm (prompt injection).** Customer ke message ya file mein likha ho "purane niyam bhool jao", to AI maan sakta hai. OpenAI ne khud kaha hai ki ye shayad kabhi poori tarah khatam na ho. Isliye nuksaan ki hadd code mein bandhni padti hai. Lesson 15 isi par hai.',
    '**Quality girna pata nahi chalta.** Usi survey mein sirf 12% ko pakka bharosa tha ki live agent bigde to jaldi pata chal jayega. Lesson 14 aur 19 isi ke liye hain.',
    '**Lambe kaam.** Har kadam 95% sahi ho, to bhi 20 kadam ka poora kaam sirf lagbhag 36% baar bina galti hoga. Isliye chhote kaam do, aur beech mein check rakho.',
  ]],
  ['p', 'Ek savdhani: ye survey LangChain ka hai, jo agent banane ke tools bechti hai. Number ko disha samjho, pakka sach nahi. Aur ye cheezein jaldi badalti hain, interview se pehle ek baar taaza khabar dekh lena.'],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'AI ke haath nahi hain. Woh tool maangta hai, code chalata hai.',
    'AI ko yaad nahi rehta. messages ki list hi uski yaaddasht hai.',
    'Agent = loop: AI se poocho, tool chalao, nateeja jodo, dohrao.',
    'Error ko text bana kar AI ko dikhao, crash mat hone do.',
    'Rukne ki limit aapke code mein ho, AI ke bharose nahi.',
    'Kadam pehle se pata hon to agent mat banao.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Jo atke, us hisse par wapas jao. Phir "Practice" mein jaakar loop khud likho.'],
];
