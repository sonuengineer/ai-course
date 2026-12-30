// Ek chapter = blocks ki list. h = heading, p = paragraph, code, list, note.
// [[shabd]] likho to us par tap karne se matlab dikhta hai (neeche words mein).
export const words = {
  worker: 'Ek program jo line mein se kaam uthata hai, karta hai, phir agla uthata hai.',
  job: 'Baad mein karne wale kaam ki parchi. Jaise "quote 41 banao".',
  queue: 'Parchiyon ki line. Web request daalti hai, worker nikalta hai.',
  polling: 'Browser ka thodi-thodi der mein poochna: ho gaya kya?',
  SSE: 'Server-Sent Events. Ek khula connection jisme server khud khabar bhejta rehta hai.',
  idempotent: 'Aisa kaam jo 1 baar karo ya 5 baar, asar ek hi baar ka ho.',
  'rate limit': 'AI company ki hadd: ek minute mein itni request aur itne token.',
  heartbeat: 'Chalta hua worker har thodi der mein likhta hai "main zinda hun".',
  'durable execution': 'Aisa system jo har step ka nateeja khud sambhalta hai, taaki crash ke baad kaam wahin se chale.',
};

export const blocks = [
  ['h', 'Homepage kyun ruk gaya'],
  ['p', 'Diwali ka hafta. Customer ek PDF daalta hai: 40 tarah ke gift, har ek ki qty. Aapka assistant use padhta hai, product chunta hai, quote likhta hai, PDF banata hai. Poora kaam 60 second.'],
  ['p', 'Aapne ise seedha ek web request mein likh diya. Button dabao, ghoomta chakka, 60 second baad quote. Test mein theek tha.'],
  ['p', 'Phir ek saath kuch customer aaye. Aur ek ajeeb shikayat: "Aapki **website** hi nahi khul rahi." Homepage, contact page, sab atke. Server ka CPU khaali baitha tha.'],
  ['p', 'Is chapter mein dekhenge ki khaali server bhi kaise jam ho jata hai, aur lambe AI kaam ko line mein kaise lagate hain. Queue ka mool idea System Design lesson 7 mein hai. Yahan woh hissa hai jo AI ke saath naya hai: **har step mehnga, dheema, aur kabhi-kabhi fail.**'],

  ['h', 'Web request mein lambe kaam ka nuksaan'],
  ['p', 'PHP mein ek request ek process ko poore time pakad kar rakhti hai. Maan lo server par 20 process hain. 20 log quote maang rahe hain, to 60 second tak 21va banda, jo sirf homepage dekhna chahta hai, line mein khada hai.'],
  ['p', 'Process kya kar raha hai? Kuch nahi. AI ke jawab ka intezaar. Jaise bank ke saare counter wale phone par hold kiye baithe hon.'],
  ['p', 'Doosri dikkat: raaste mein sabki apni ghadi hai.'],
  ['list', [
    '**Browser aur mobile.** Phone lock hua, network badla, connection gaya.',
    '**nginx aur PHP.** Dono ki apni time limit.',
    '**Cloudflare.** Default mein 125 second tak server se jawab na aaye to error 524.',
  ]],
  ['p', 'Aur sabse bura: customer ne refresh dabaya. Pehla kaam peeche chalta reh sakta hai, doosra bhi shuru. **Aap do baar paisa de rahe ho, aur customer ko ek bhi quote nahi mila.**'],
  ['p', 'Timeout badhana hal nahi hai. Usse process aur der tak pakda jata hai.'],

  ['h', 'Token wala tarika: job, status, nateeja'],
  ['p', 'Dhaba yaad karo. Order do, token number lo, baith jao. Counter khaali, agla customer aage. Number aaya to khana le lo.'],
  ['p', 'Teen hisse hain:'],
  ['list', [
    '**Web request** sirf ek [[job]] banati hai aur turant id lauta deti hai. HTTP status 202, matlab "le liya, ho raha hai".',
    '**[[worker]]** alag program hai. [[queue]] se job uthata hai, 60 second laga kar karta hai.',
    '**Status** database mein rehta hai: queued, running, done, failed. Browser wahi dekhta hai.',
  ]],
  ['code', `POST /quotes          -> 202 { id: 41 }
GET  /quotes/41       -> { status: 'running',
                           step: 'product chune' }
GET  /quotes/41       -> { status: 'done',
                           pdf: '/q/41.pdf' }`],
  ['p', 'Kaam ab bhi 60 second ka hai. **Queue kaam ko tez nahi karti, baaki sabko bachati hai.** Aur customer tab band kar ke chai pee sakta hai, quote email par aa jayega.'],

  ['h', 'Browser ko khabar kaise mile'],
  ['p', '**[[polling]]**: browser har 2-3 second mein GET kare. Sabse aasan, har hosting par chalta hai, aur connection tootne ka dar nahi. Zyada tar quote jaise kaam ke liye yahi kaafi hai.'],
  ['p', '**[[SSE]]**: connection khula rakho, server khud bheje: "PDF padh li", "12 product mile". Behtar lagta hai, khaaskar jab AI ka text likhte-likhte dikhana ho (lesson 3).'],
  ['note', 'Savdhani: PHP-FPM par ek khula SSE connection ek poora process pakad leta hai. Yaani jis bimari se bache the, wahi wapas. Wahan polling lo, ya push ke liye alag server (jaise Laravel Reverb).'],
  ['p', 'Jo bhi chuno, **sirf chakka mat ghumao, kadam dikhao.** "3 / 5: quote likh raha hun" dekh kar log rukte hain. Khaali chakke par refresh dabate hain.'],

  ['h', 'Laravel mein ye kaisa dikhta hai'],
  ['p', 'Dhaancha aapka jaana-pehchana hai. AI ke liye bas number badalte hain:'],
  ['code', `class MakeQuote implements ShouldQueue
{
  use Queueable;

  public $tries = 3;
  public $timeout = 180;      // ek koshish
  public $backoff = [10, 60]; // koshish ke beech

  public function __construct(
    public int $quoteId,
    public int $tenantId, // login yahan nahi hai
  ) {}
}`],
  ['p', 'Ab ek jaal. config/queue.php mein ek number hai, retry_after, default 90 second. Iska matlab: job 90 second mein khatam nahi hui to maan lo worker mar gaya, aur **job kisi aur ko de do.**'],
  ['p', 'Aapki job 120 second leti hai. Pehla worker zinda hai, kaam kar raha hai. 90 par doosra worker bhi wahi job utha leta hai. Laravel ke docs saaf kehte hain: timeout, retry_after se kuch second chhota rakho, warna job do baar chal sakti hai. Yahan timeout 180 hai, to retry_after 200 rakho.'],
  ['p', 'Aur AI ke kaam ko alag queue do, jaise "ai". Warna 60 second wale 10 quote ke peeche "password reset" ka email bhi line mein khada rahega.'],

  ['h', 'Job do baar chalegi, maan kar chalo'],
  ['p', 'Upar wala number theek kar bhi diya, to bhi: worker ne kaam poora kiya, par "ho gaya" likhne se theek pehle bijli gayi. Queue ko lagega nahi hua. Dobara degi. Zyada tar queue ka vaada "kam se kam ek baar" ka hai, "theek ek baar" ka nahi.'],
  ['p', 'Isliye job ko [[idempotent]] banao. Teen jagah dhyan do:'],
  ['list', [
    '**Button do baar daba.** Browser ek unique key bheje, database mein us par UNIQUE. Doosri baar wahi purana quote id lauta do.',
    '**Do worker ek saath.** Kaam shuru karne se pehle claim karo: UPDATE quotes SET status = "running" WHERE id = 41 AND status = "queued". Ek hi worker ko "1 row badli" milega.',
    '**Bahar ka asar.** Email, payment, WhatsApp. Yahan pehle record likho, phir bhejo, aur saamne wali service ko bhi idempotency key do. Stripe jaisi API same key par wahi purana jawab lautati hai.',
  ]],
  ['p', 'Sach ye hai ki email mein ek chhota sa gap hamesha bachta hai: bheja, aur likhne se pehle crash. Tab chunna padta hai ki do baar jana bura hai ya ek baar bhi na jana. Quote ke email mein do baar chalega. Payment mein kabhi nahi.'],

  ['h', 'Har step save karo, dobara paisa mat do'],
  ['p', 'Ab AI wali khaas baat. Quote ke 5 step hain:'],
  ['code', `1. mail padho       AI    Rs 1
2. product chuno    AI    Rs 2
3. quote likho      AI    Rs 5
4. PDF banao        code  muft
5. email bhejo      code  muft`],
  ['p', 'Step 4 par PDF ka system gir gaya. Aam retry poori job shuru se chalati hai. Yaani Rs 8 ka AI kaam phir se. 3 koshish, Rs 24. Aur ek chhupi baat: AI doosri baar **alag** quote likh sakta hai. Status page par Rs 56,000 dikh chuka tha, PDF mein kuch aur.'],
  ['p', 'Hal seedha hai. Har step ke baad nateeja database mein. Dobara chalo to jo ho chuka use chhodo:'],
  ['code', `for (const step of steps) {
  if (step.name in job.done) continue;
  job.done[step.name] = step.run(job.done);
  save(job);
}`],
  ['p', 'Video game ka save point. Mar gaye to level 1 se nahi, pichhle save se. **Yahi chhota loop aap Practice mein likhoge.**'],
  ['p', 'Is idea ka bada roop [[durable execution]] kehlata hai. Temporal jaise tool har step ka hisaab khud rakhte hain. 5 seedhe step ke liye apni table kaafi hai. Jab step 50 hon, beech mein "2 din approval ka intezaar" ho, tab aise tool ka bojh uthana banta hai.'],

  ['h', 'Zyada worker = zyada speed? Nahi'],
  ['p', '500 quote line mein hain. Dil karta hai 100 worker chala do. Par AI company ki [[rate limit]] hai. Hadd paar, to 429 error. Saare 100 worker ek saath fail, sab ek saath retry, phir fail.'],
  ['p', 'Hisaab lagao. Limit 50 request har minute, aur ek AI call 20 second ki. Ek worker minute mein 3 call karta hai. To 50 / 3, yaani lagbhag 16 worker hi kaam ke hain. Thodi jagah chhod kar 12 rakho. 17va worker sirf bheed badhayega.'],
  ['p', 'Token ki limit alag hoti hai (ek minute mein kitne input token, kitne output). Bade PDF ho to pehle woh bharti hai. Dono ka hisaab karo, jo chhota number de woh lo.'],
  ['list', [
    '429 aaye to response ke retry-after header jitna ruko, thoda random jodo (lesson 4).',
    'Laravel mein RateLimited middleware job ko wapas line mein daal deta hai. Dhyan rahe, **ye wapsi bhi ek koshish ginti hai**. Isliye aisi job par tries ke bajay retryUntil lagao.',
    'Customer ke saamne wale kaam aur raat ke bulk kaam ki alag queue rakho. 5,000 description ke liye batch API lo, aadha daam, zyada tar ek ghante ke andar.',
    'Ek hi dukaan 500 job daal de to baaki dukaanein bhookhi na rahein. Har tenant ki ek saath 3-4 job ki hadd.',
  ]],

  ['h', 'Atki hui job'],
  ['p', 'Worker ko server ne memory zyada khaane par maar diya. Koi error nahi, koi log nahi. Database mein status abhi bhi "running". Kal tak. Customer ka chakka ghoom raha hai.'],
  ['p', '**Maraa hua worker apni maut ki khabar nahi deta.** Isliye bahar se dekhna padta hai:'],
  ['list', [
    '**[[heartbeat]].** Har step par updated_at badlo.',
    '**Safaai wali job.** Har 5 minute mein: jo "running" hai par 5 minute se hili nahi, use wapas queued karo, ya failed.',
    '**Koshish ki hadd.** 3 ke baad failed. Kuch job hamesha crash karti hain (kharab PDF), unhe ghumate mat raho.',
    '**Failed ka matlab ant nahi.** Customer ko saaf likho "ye quote team khud banayegi", aur team ko khabar do.',
  ]],
  ['p', 'Ek number zaroor dekho: line ki sabse purani job kitni der se khadi hai. Line ki lambai se zyada yahi batata hai ki customer kitna ruk raha hai.'],

  ['h', 'Kab queue NAHI chahiye'],
  ['p', 'Jawab 2-5 second mein aata hai aur customer saamne baitha hai? Streaming karo. Queue lagane se job, status, polling, worker, sab sambhalna padega, aur chhota sawaal aur dheema ho jayega.'],
  ['p', 'Mota niyam: 10 second se zyada, ya kaam ka kho jana mehnga ho, ya beech mein bahar ka asar ho (email, order), to queue. Baaki seedha.'],

  ['h', 'Pehle kya tha, ye kyun aaya'],
  ['list', [
    '**Sab kuch request mein.** Seedha code. **Problem:** email server dheema to poora page dheema.',
    '**Raat ka cron.** Bhaari kaam raat ko. **Problem:** customer kal tak nahi rukega.',
    '**Queue aur worker.** Turant line, peeche kaam. **Problem:** job do baar chalti hai, aur fail ho to shuru se.',
    '**Step save karna, durable execution.** Payment aur order jaise lambe kaam ke liye bana. AI agent aane par aur kaam ka ho gaya, kyunki ab har step ka bill hai.',
    '**AI API khud background mein.** Ab kuch AI companies lambi call ko apni taraf queue kar leti hain, taaki aapka connection 10 minute khula na rahe.',
  ]],

  ['h', 'Industry mein aaj'],
  ['p', '**OpenAI background mode.** Request mein background: true do. Turant ek id milti hai, status "queued" ya "in_progress", aur aap poochte raho. Theek wahi dhaba token wala dhaancha, bas AI company ki taraf.'],
  ['p', '**GitHub Copilot coding agent.** Aap kaam sauncho, woh background mein repository padhta hai, plan banata hai, badlaav karta hai. Aap tab khol kar baithe nahi rehte.'],
  ['p', '**Anthropic ka Research feature.** Unhone June 2025 mein likha ki lambe agent beech mein fail hon to shuru se chalana mehnga aur customer ke liye bura hai. Isliye aisa system banaya jo wahin se uthe jahan galti hui, retry aur beech-beech ke checkpoint ke saath.'],
  ['p', '**Temporal + OpenAI Agents SDK.** Temporal, jo durable execution bechti hai, ne iska jod banaya. Unka daava wahi hai jo aapne upar padha: crash ke baad wahin se chalo, token ka paisa bachao. Bechne wale ki baat hai, par idea sahi hai.'],

  ['h', 'Kya abhi bhi hal nahi hua'],
  ['list', [
    '**Kitna time lagega?** AI ka kaam kabhi 20 second, kabhi 3 minute. Progress bar ka sachha percent dena mushkil hai. Isliye step dikhao, percent nahi.',
    '**Chalte kaam mein naya code.** Purani job ke 3 step purane prompt se bane, deploy ke baad baaki 2 naye se. Job mein prompt ka version bhi likho.',
    '**Beech mein rokna.** Customer ne cancel dabaya. AI ki chal rahi call ka paisa aksar lag chuka hota hai. Har step se pehle cancel check karo, bas itna hi bas mein hai.',
    '**Theek ek baar.** Bahar ki duniya ke saath 100% "ek hi baar" ka vaada koi nahi de sakta. Nuksaan chhota kar sakte ho.',
  ]],

  ['h', 'Ek minute mein dohrao'],
  ['list', [
    'Lamba AI kaam web request mein nahi. 202 aur id do, worker karega.',
    'Queue kaam tez nahi karti, baaki pages ko bachati hai.',
    'retry_after hamesha timeout se bada, warna job do baar.',
    'Job do baar chalegi maan kar likho: claim karo, UNIQUE key lagao.',
    'Har step ka nateeja save karo. Retry wahin se, dobara paisa nahi.',
    'Worker ki ginti AI ki rate limit se nikalti hai, mann se nahi.',
  ]],
  ['p', 'Ab kitaab band karke ye 6 baatein zor se bolo. Phir "Practice" mein homepage ko jam hote dekho, aur woh step runner khud likho jo crash ke baad wahin se chalta hai.'],
];
