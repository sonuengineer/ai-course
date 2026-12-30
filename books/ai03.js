// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  streaming: 'Poora jawab banne ka intezaar kiye bina, jitna bana utna bhejte jana.',
  TTFT: 'Time to first token. Request bhejne se pehla tukda aane tak ka time.',
  SSE: 'Server-Sent Events. Ek HTTP response jo khula rehta hai, aur server usme chhote-chhote event likhta jata hai.',
  event: 'SSE ka ek poora sandesh. Uske ant mein khaali line hoti hai.',
  chunk: 'Network se ek baar mein mila data. Uska size aapke haath mein nahi hota.',
  buffer: 'Thodi der data jama rakhne ki jagah, jab tak woh use karne layak na ho.',
  AbortController: 'Browser aur Node ka tarika chalti hui request ko beech mein rokne ka.',
  'PHP-FPM': 'Woh service jo PHP code chalati hai. Iske paas gine-chune worker hote hain, ek worker ek samay mein ek request.',
  Redis: 'Memory mein data rakhne wala tez store. Yahan stream ke tukde thodi der rakhne ke kaam aata hai.',
};

export const blocks = [
  ['h', 'Nau second ki khamoshi'],
  ['p', 'Quote assistant live hai. Customer ne poocha: "200 steel bottle, Rs 300 se kam, logo ke saath. Kya options hain?" Send dabaya. Gol chakkar ghoomne laga.'],
  ['p', 'Do second. Paanch second. Customer ne socha atak gaya, page refresh kar diya. Sawaal dobara bheja. Phir se chakkar.'],
  ['p', 'Server ke log mein sab theek tha. AI ne 9 second mein accha, lamba jawab diya tha. Do baar. Dono ka bill bhi laga. Bas customer ne ek bhi nahi padha.'],
  ['p', 'Aapne AI ko tez nahi kiya, model nahi badla. Bas jawab ko bante-bante dikhana shuru kiya. Pehla shabd 1 second mein aane laga, aur refresh band ho gaye. **Total time wahi 9 second tha. Farq intezaar mein nahi, intezaar ke ehsaas mein tha.**'],

  ['h', 'Lamba jawab dheere kyun aata hai'],
  ['p', 'Lesson 1 se yaad karo: AI ek-ek token jod kar likhta hai. To jawab ka time do hisson ka jod hai:'],
  ['code', `total = pehla token aane ka time
      + (jawab ke token / token har second)

maan lo:  1 second + (400 / 50) = 9 second`],
  ['p', 'Pehle hisse ka naam [[TTFT]] hai. Isme AI aapka prompt padhta hai, aur zarurat ho to sochta hai. Doosra hissa likhne ka hai, aur aksar wahi bada hota hai.'],
  ['p', 'Dhyan do: 1 second ke baad pehla shabd ban chuka tha. Baaki 8 second woh server par pada raha, sirf isliye ki humne "poora hone do, phir bhejna" kaha tha. [[streaming]] us shabd ko turant bhej deti hai.'],
  ['p', 'Insaan ke sabr par purani, jaani-maani salaah hai (Nielsen Norman Group): 1 second tak soch ka silsila nahi toota lagta. 10 second ke aas-paas dhyan kahin aur chala jata hai. Humara 9 second theek usi khaai ke kinare hai.'],
  ['note', 'Interview line: streaming total time kam nahi karti, pehla shabd jaldi dikhati hai. Total kam karna ho to chhota jawab maango ya tez model lo.'],

  ['h', 'SSE: khula hua response'],
  ['p', 'Aam HTTP mein server poora jawab bhejta hai aur baat khatam. [[SSE]] mein response band nahi hota. Server usme likhta rehta hai, browser padhta rehta hai. Cricket commentary jaisa: match khatam hone ka intezaar nahi, har ball par ek line.'],
  ['p', 'Claude API mein stream: true bhejo to kuch aisa aata hai (chhota karke dikhaya hai):'],
  ['code', `event: content_block_delta
data: {"type":"content_block_delta",
       "delta":{"type":"text_delta",
                "text":"200 steel "}}

event: message_stop
data: {"type":"message_stop"}`],
  ['p', 'Asli data ek hi line mein hota hai, yahan padhne ke liye toda hai. Format bas itna hai: "data:" se shuru line, aur **khaali line matlab ek [[event]] poora.** Isi khaali line par poora parser tika hai.'],
  ['p', 'Beech mein ping event bhi aate hain, sirf connection zinda rakhne ke liye. Aur kabhi error event, jaise overloaded. Dhyan do: tab tak status 200 ja chuka hota hai. **Yaani stream mein error, status code se nahi, event se aata hai.** Naye tarah ke event bhi aa sakte hain, to anjaan event ko chhod do, crash mat karo.'],
  ['p', 'SDK ye sab khud padh leta hai:'],
  ['code', `const stream = client.messages.stream({
  model: 'claude-opus-5-6',
  max_tokens: 64000,
  messages,
});
stream.on('text', (piece) => send(piece));
const full = await stream.finalMessage();`],
  ['p', 'To parser kyun seekhein? Kyunki SDK aapke server aur AI ke beech hai. Aapke server se React tak ka raasta aapka hai.'],

  ['h', 'React tak ka raasta'],
  ['p', 'Key browser mein nahi ja sakti (lesson 1), isliye beech mein Laravel hai. Woh ek haath se AI ki stream padhta hai, doosre haath se browser ko likhta hai:'],
  ['code', `return response()->stream(function () use ($ai) {
  foreach ($ai as $text) {
    echo 'data: ' . json_encode(['text' => $text]);
    echo "\\n\\n";
    ob_flush(); flush();
  }
  echo "data: {\\"done\\":true}\\n\\n";
}, 200, [
  'Content-Type' => 'text/event-stream',
  'X-Accel-Buffering' => 'no',
]);`],
  ['p', 'Browser mein EventSource naam ki cheez SSE ke liye hi bani hai. Par woh sirf GET karti hai aur apne header nahi bhejne deti. Chat mein POST chahiye, isliye log fetch use karte hain:'],
  ['code', `const res = await fetch('/chat', {
  method: 'POST', body, signal });
const reader = res.body.getReader();
const decoder = new TextDecoder();
while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  const chunk =
    decoder.decode(value, { stream: true });
  for (const event of feed(chunk)) {
    setText((old) => old + (event.text ?? ''));
  }
}`],
  ['p', 'value kachche byte hain, decoder unhe text banata hai. feed() text mein se poore event nikaalta hai, woh aap practice mein khud likhoge. Aur setText mein **(old) => old + ...** likhna zaroori hai. setText(text + naya) likhoge to text purana wala hi rahega, jo function shuru hote waqt tha, aur har naya tukda pichhle ko mita dega.'],

  ['h', 'Tukde kahin bhi kat jaate hain'],
  ['p', 'Ab sabse mashhoor bug. Server ne 11 event bheje. Kya browser ko 11 [[chunk]] milenge? Nahi. Network event nahi jaanta, woh sirf byte dhota hai. Ye sab hota hai:'],
  ['code', `chunk 1:  data: {"text":"200 st
chunk 2:  eel "}\\n\\ndata: {"text":"bott
chunk 3:  le"}\\n\\ndata: {"done":true}\\n
chunk 4:  \\n`],
  ['p', 'Ek chunk mein adha event, ya dedh event, ya teen event. Yahan tak ki khaali line bhi do hisson mein. Jo code har chunk ko poora event maan kar JSON.parse karta hai, woh laptop par chalta hai (local network par chunk aksar poore aate hain) aur customer ke mobile par tootta hai.'],
  ['p', 'Hal ek [[buffer]] hai. Jo aaya, jodo. Jahan khaali line mile, wahan tak ka event nikaalo. Bacha hua adha tukda agle chunk ke liye rakho:'],
  ['code', `buffer += chunk;
const parts = buffer.split('\\n\\n');
buffer = parts.pop();   // adha, baad ke liye`],
  ['p', 'Upar decode mein **stream: true** kyun tha? Hindi ke akshar aur rupaye ka nishaan ek se zyada byte ke hote hain. Chunk unke beech bhi kat sakta hai. Ye option decoder ko kehta hai: adhe akshar ko sambhal kar rakho. Iske bina screen par ajeeb chaukor nishaan aate hain.'],

  ['h', 'Laptop par chala, server par nahi'],
  ['p', 'Local par shabd ek-ek karke aaye. Live par 9 second khamoshi, phir poora jawab ek saath. Code same hai. Kya hua?'],
  ['p', 'Raaste mein kisi ne jama kar liya. Dak ghar jaisa: chitthiyan ek-ek karke daali, par thaila bharne par hi nikla. Jaanchne ki jagah:'],
  ['list', [
    '**PHP ka apna buffer.** Isliye ob_flush() aur flush(). Laravel mein generator (yield) lautao to woh khud flush kar deta hai.',
    '**nginx.** Woh response jama karke bhejta hai. X-Accel-Buffering: no header us ek response ke liye ye band karta hai.',
    '**gzip ya beech ka proxy/CDN.** Compress karne wala bhi thoda data jama karta hai. Stream wale route par band karke dekho.',
  ]],
  ['p', 'Jaanch ka tarika: curl -N se pehle seedha app ko, phir nginx ke raaste, phir public address ko poocho. Jahan tukde ek saath aane lagein, wahi doshi hai.'],
  ['p', 'Aur ek baat jo Laravel walon ko chubhti hai: [[PHP-FPM]] ka ek worker poori stream tak busy rehta hai. 20 worker hain aur har jawab 9 second ka, to 20 log chat karte hi website ka baaki kaam bhi line mein lag jata hai. **Stream ke liye alag worker pool rakho**, ya woh hissa Node jaisi service ko do.'],

  ['h', 'Stop button'],
  ['p', 'Customer ne do line padh kar samajh liya ki galat cheez poochi thi. Stop dabaya. Browser mein [[AbortController]] se request ruk gayi. Screen shaant.'],
  ['code', `const control = new AbortController();
fetch('/chat', { signal: control.signal, ... });
// Stop button par:
control.abort();`],
  ['p', '**Par AI ko kisne bataya?** Yahan do connection hain: browser se aapka server, aur aapka server se AI. Pehla band karne se doosra apne aap band nahi hota. Server ko pata chalna chahiye ki customer gaya, aur use AI wali stream bhi rokni chahiye. Warna AI likhta rahega, bill chalta rahega.'],
  ['p', 'PHP ko customer ke jaane ka pata tab chalta hai jab woh kuch likhne ki koshish kare. TypeScript SDK mein stream.controller.abort() hai, ya loop se break kar do.'],
  ['p', 'Rokna muft bhi nahi hai: input padha ja chuka, kuch token ban chuke. Aur stop hone par usage wala aakhri event nahi aata, to apna kharcha log karne ka code finally mein rakho aur likho ki ginti adhuri hai.'],

  ['h', 'Beech mein connection toota'],
  ['p', 'Customer lift mein gaya, network gaya. Screen par hai: "Total Rs 56,". Aage kuch nahi.'],
  ['p', 'Loop khatam ho gaya, to kya jawab poora hai? **Nahi. Stream ka rukna aur jawab ka poora hona alag baatein hain.** Pakka saboot sirf aakhri event hai: AI se message_stop, aapke server se done. Woh nahi mila to jawab adhura hai, chahe koi error na aaya ho.'],
  ['p', 'Phir kya karein? Teen darje:'],
  ['list', [
    '**Saaf batao.** "Connection toota" aur ek Dobara button. Zyada tar app ke liye bas itna kaafi hai.',
    '**Aage se likhwao.** Mila hua text nayi request mein do: "yahan tak likha tha, aage likho". Claude ke docs yahi tarika batate hain. Jod par ek-do shabd dohra sakte hain.',
    '**Resume.** AI wala kaam alag worker mein chale, tukde [[Redis]] mein likhe jayein. Browser wapas aaye to chhoote hue tukde wahin se le. Mehnat zyada hai.',
  ]],
  ['p', 'SDK bhi stream shuru hone ke baad ki galti par khud dobara nahi karta. Kyun? Kyunki aadha jawab dikh chuka hai, dobara shuru karna chahiye ya nahi, ye aapka faisla hai. Retry ke niyam lesson 4 mein hain.'],

  ['h', 'Adha JSON'],
  ['p', 'Lesson 2 mein AI se JSON maanga tha. Use stream karo to beech mein ye haath aata hai:'],
  ['code', `{ "item": "steel bottle", "qty": 20`],
  ['p', 'JSON.parse error dega. Kuch library adhe JSON ko bhi padh leti hain, par ruko: qty 20 hai ya 200, abhi pata nahi! **Adhe JSON se dikhao, kaam mat karo.** Form mein item bhar kar dikhana theek hai. Order banana message_stop ke baad hi.'],
  ['p', 'Aur JSON wali stream beech mein toote to "aage likho" wala tarika mat lagao. Use phenk kar poora dobara maango.'],

  ['h', 'Kab NAHI use karna'],
  ['list', [
    '**Code padhega, insaan nahi.** Item, qty nikalna hai to poora jawab lo. Aapka code adhe jawab ka kya karega?',
    '**Pehle jaanch zaroori hai.** Jo dikh gaya, woh wapas nahi hota. Quote mein galat daam dikh jaye aur aap baad mein pakdo, to der ho chuki. Daam wala hissa jaanch kar ek saath dikhao.',
    '**Background ka kaam.** Raat ko 500 description banane hain, koi dekh nahi raha.',
    '**Jawab chhota hai.** "Haan, stock mein hai" ek second mein aa jata hai.',
  ]],
  ['p', 'Ek apvaad: jawab bahut lamba ho to stream karo, chahe koi na dekhe. Der tak chup connection ko kai network kaat dete hain. SDK stream padh kar aapko poora message ek saath de deta hai.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**Baar-baar poochna (polling).** Har second "hua kya?" **Problem:** zyada tar jawab "nahi", aur server par bekaar bojh.',
    '**WebSocket.** Dono taraf se khuli line. **Problem:** login, load balancer, reconnect, sab alag se sambhalna. Ek taraf ki baat ke liye zyada saaman.',
    '**SSE.** Aam HTTP, sirf server se browser. Purana aur seedha-saada. AI chat ko theek yahi chahiye tha: sawaal ek baar, jawab tukdon mein.',
  ]],
  ['note', 'Interviewer pooche "WebSocket kyun nahi?" to: dono taraf lagataar baat ho (voice, live editing) to WebSocket. Sirf jawab bahna ho to SSE, kyunki purana HTTP ka saara saaman kaam aata hai.'],

  ['h', 'Industry mein aaj'],
  ['p', '**Stardrift (AI travel agent), December 2025.** Unke jawab kai minute chalte hain. Demo mein log doosre tab par jaate, wapas aate, aur chat ruki milti. Unhe lagta app kharab hai, jabki kaam peeche chal raha tha.'],
  ['p', 'Unhone AI ka kaam web server se nikaal kar alag worker mein daala, tukde Redis stream mein likhe, aur browser wapas aane par wahin se jodte hain. Unke apne shabdon ka saar: ye mushkil kam, thakaane wala zyada hai, aur kai mahine lage.'],
  ['p', 'Par kaam ki baat unhone ye bhi likhi: bina resume wala seedha version shayad 90% chat app ke liye sahi shuruaat hai. **Seekh: pehle saaf "Dobara" button, resume tab jab jawab minuton lambe hon.**'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**Sochne wale model.** AI pehle sochta hai, tab tak text nahi aata. Streaming lagi hai, phir bhi khamoshi. "Stock dekh raha hun..." jaisi sachchi status line dikhao.',
    '**Dikhane ke baad pakadna.** Galat ya kharab baat pakdi gayi, par aadhi dikh chuki hai. Wapas lene ka koi saaf tarika nahi.',
    '**Resume abhi bhi haath ka kaam hai.** Library madad karti hain, par kaunsi stream chal rahi hai, kab khatam hui, ye hisaab aapko rakhna padta hai.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'Streaming total time nahi, pehle shabd ka time kam karti hai.',
    'SSE mein khaali line matlab ek event poora.',
    'Chunk event nahi hai. Adha tukda buffer mein rakho.',
    'Live par ek saath aa raha hai? Beech mein koi jama kar raha hai.',
    'Stop button AI tak pahunchna chahiye, sirf browser tak nahi.',
    'Aakhri event nahi mila to jawab adhura hai.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Jo atke, us hisse par wapas jao. Phir "Practice" mein jaakar SSE parser khud likho, woh bhi jo ek-ek akshar aane par na toote.'],
];
