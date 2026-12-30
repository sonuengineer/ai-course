const js = {
  name: 'JavaScript',
  starter: `// script = { problem: '...', solution: '...', decision: '...', failure: '...', learning: '...' }
// options = { wpm: 130, maxSeconds: 120, facts: [10, 6, 3] }
//   facts = woh number jinka saboot aapke paas hai (code mein hain ya aapne naape)
const NEEDED = ['problem', 'solution', 'decision', 'failure', 'learning'];

function checkScript(script, { wpm, maxSeconds, facts }) {
  const words = script.problem.split(' ').length;
  const seconds = Math.round((words / wpm) * 60);
  return { seconds, missing: [], tooLong: false, unproven: [] };
}
`,
  solution: `const NEEDED = ['problem', 'solution', 'decision', 'failure', 'learning'];

function checkScript(script, { wpm, maxSeconds, facts }) {
  const text = Object.values(script).join(' ');
  const words = text.split(/\\s+/).filter(Boolean).length;
  const seconds = Math.round((words / wpm) * 60);

  const missing = NEEDED.filter((part) => !script[part] || !script[part].trim());

  const numbers = (text.match(/\\d[\\d,]*/g) || [])
    .map((n) => Number(n.replace(/,/g, '')));
  const unproven = [...new Set(numbers)].filter((n) => !facts.includes(n));

  return { seconds, missing, tooLong: seconds > maxSeconds, unproven };
}
`,
  tests: `
const say = (count) => Array(count).fill('shabd').join(' ');
const full = (extra = {}) => ({ problem: 'dard', solution: 'hal', decision: 'faisla', failure: 'galti', learning: 'seekh', ...extra });
const options = (extra = {}) => ({ wpm: 130, maxSeconds: 120, facts: [], ...extra });
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

check('130 shabd = 60 second', 'shabd / wpm x 60, phir Math.round.', () => checkScript({ problem: say(130) }, options()).seconds === 60);
check('Saare hisse gino, extra space nahi', 'Object.values(script).join(" "), phir /\\\\s+/ par todo aur khaali tukde hatao.', () =>
  checkScript({ problem: say(65) + '   ', solution: '\\n' + say(65) }, options()).seconds === 60);
check('Gayab hisse batao', 'NEEDED ke kram mein. Sirf space wala hissa bhi gayab hai.', () =>
  same(checkScript(full({ decision: '   ', failure: undefined }), options()).missing, ['decision', 'failure']) && same(checkScript(full(), options()).missing, []));
check('Zyada lambi script pakdo', 'tooLong tab true jab seconds, maxSeconds se zyada ho. Barabar theek hai.', () =>
  checkScript({ problem: say(260) }, options()).tooLong === false && checkScript({ problem: say(300) }, options()).tooLong === true);
check('Bina saboot ke number pakdo', 'Text se number nikalo, "56,000" ko 56000 banao, jo facts mein nahi woh lautao. Har number ek hi baar.', () =>
  same(checkScript(full({ solution: 'Total 56,000 aur 10% ki hadd', learning: 'time 70% bacha, haan 70%' }), options({ facts: [10, 56000] })).unproven, [70]));
`,
};

const py = {
  name: 'Python',
  starter: `# script = {"problem": "...", "solution": "...", "decision": "...", "failure": "...", "learning": "..."}
# facts = woh number jinka saboot aapke paas hai (code mein hain ya aapne naape), jaise [10, 6, 3]
NEEDED = ["problem", "solution", "decision", "failure", "learning"]

def check_script(script, wpm, max_seconds, facts):
    words = len(script["problem"].split(" "))
    seconds = round(words / wpm * 60)
    return {"seconds": seconds, "missing": [], "too_long": False, "unproven": []}
`,
  solution: `import re

NEEDED = ["problem", "solution", "decision", "failure", "learning"]

def check_script(script, wpm, max_seconds, facts):
    text = " ".join(script.values())
    seconds = round(len(text.split()) / wpm * 60)

    missing = [part for part in NEEDED if not script.get(part, "").strip()]

    unproven = []
    for found in re.findall(r"\\d[\\d,]*", text):
        number = int(found.replace(",", ""))
        if number not in facts and number not in unproven:
            unproven.append(number)

    return {"seconds": seconds, "missing": missing, "too_long": seconds > max_seconds, "unproven": unproven}
`,
  tests: `
def _say(count):
    return " ".join(["shabd"] * count)

def _full(**extra):
    return {"problem": "dard", "solution": "hal", "decision": "faisla", "failure": "galti", "learning": "seekh", **extra}

def _run(script, facts=()):
    return check_script(script, 130, 120, list(facts))

check("130 shabd = 60 second", "shabd / wpm x 60, phir round.", lambda: _run({"problem": _say(130)})["seconds"] == 60)

check("Saare hisse gino, extra space nahi", '" ".join(script.values()), phir split() bina kisi argument ke.',
      lambda: _run({"problem": _say(65) + "   ", "solution": "\\n" + _say(65)})["seconds"] == 60)

def _t3():
    script = _full(decision="   ")
    del script["failure"]
    return _run(script)["missing"] == ["decision", "failure"] and _run(_full())["missing"] == []
check("Gayab hisse batao", "NEEDED ke kram mein. Sirf space wala hissa bhi gayab hai.", _t3)

check("Zyada lambi script pakdo", "too_long tab True jab seconds, max_seconds se zyada ho. Barabar theek hai.",
      lambda: _run({"problem": _say(260)})["too_long"] is False and _run({"problem": _say(300)})["too_long"] is True)

def _t5():
    script = _full(solution="Total 56,000 aur 10% ki hadd", learning="time 70% bacha, haan 70%")
    return _run(script, [10, 56000])["unproven"] == [70]
check("Bina saboot ke number pakdo", 'Text se number nikalo, "56,000" ko 56000 banao, jo facts mein nahi woh lautao. Har number ek hi baar.', _t5)
`,
};

export default {
  title: 'Your project in 2 minutes',
  book: true, // theory: books/ai23.js
  guess: {
    question: '2 minute ki project kahani mein lagbhag kitne shabd aane chahiye?',
    options: ['Lagbhag 100', 'Lagbhag 260', 'Lagbhag 600'],
    right: 1,
    why: '130 shabd har minute maano to 2 minute mein 260. Ye ek chhota panna hi hai, isliye har line ko apni jagah kamani padti hai.',
  },
  parts: [
    {
      title: 'Tech ki list ya kahani',
      problem: 'Wahi project, do tarah se bataya. Function shabd ginta hai, hisse dhundhta hai, aur number ko saboot ki list se milata hai. (AI nahi hai. Kahani acchi hai ya nahi, ye function nahi bata sakta.)',
      runs: [
        { id: 'techList', label: 'Tech ki list', tone: 'bad' },
        { id: 'story', label: '2 minute wali script', tone: 'good' },
      ],
      diff: `
- Laravel, React, Tailwind, MySQL use kiya...
- quote ka time 70% kam hua
+ problem:  quote banane mein 4 jagah dekhna padta hai
+ decision: 10% se upar approval, niyam code mein
+ failure:  nateeja messages mein joda hi nahi tha`,
      why: '70% aur 95% kisi ne naape nahi the. 10% aur 6 kadam code mein likhe hain, koi bhi khol kar dekh sakta hai.',
    },
    {
      title: '30 second wali',
      problem: 'Recruiter ki call ke liye. Isme sirf problem, solution aur ek faisla zaroori hai.',
      runs: [{ id: 'shortStory', label: 'Time naapo', tone: 'plain' }],
      why: 'Theek 30 par na aaye to chinta nahi, 25 se 35 second theek hai. Asli time aapki raftaar batayegi: record karke dekho.',
    },
  ],
  practice: {
    task: 'checkScript() poora karo: time, gayab hisse, zyada lambi, aur bina saboot ke number. 5 check pass karane hain. Phir isi box mein ant mein apni script daal kar console.log se dekho (Python mein print).',
    languages: { js, py },
  },
  fails: [
    'Function pass, kahani boring. Ye sirf ginti hai. Kisi dost ko sunao aur poocho: "problem kya thi?" Woh na bata paye to script badlo.',
    'facts mein aisa number daal diya jo naapa nahi. Function maan jayega, interviewer nahi. Khud ko dhokha mat do.',
    '"6 kadam" script mein hai, code mein 10 hai. Interview se pehle apna code ek baar khol kar milao.',
    'Script ratt li. Interviewer ne beech mein toka aur sab bhool gaye. 5 hisson ke naam yaad rakho, shabd nahi.',
  ],
  interview: [
    ['Poori kahani English mein sunao (2 minute).', 'I built a quote assistant. It is a learning project, no real customers yet. In corporate gifting, a customer writes "200 steel bottles, under 300 each", and someone has to check stock, price and discount, then write the quote. My assistant does this in a loop: React for chat, Laravel for the agent, and three tools: check_stock, get_price and create_quote. The AI asks for a tool, my code runs it and returns the result. After 6 steps it stops and hands over to a person. Usage and trace are saved for every call. The hardest decision was discounts. I could write "no big discounts" in the prompt, but a prompt is only a request. So the rule is inside create_quote: above 10%, the quote waits for a manager. The cost is that big quotes are slower. One mistake: the AI kept asking for stock again and again. I blamed the prompt first. Then I read the messages and saw that the tool result was never added. Now I always check what the model was sent. Next step is a test set of real questions. Shall I show you the discount code?'],
    ['Ye project live hai? Kitne log use karte hain?', 'Nahi, ye seekhne wala project hai, koi asli customer nahi. Isme maine un cheezon par dhyan diya jo live mein lagti hain: kadam ki limit, bade discount par approval, aur har call ka record. Live le jaane se pehle teen cheezein baaki hain: asli sawaalon ka test set, har user ki limit, aur kharche par alert. (Aapke yahan jo sach mein baaki hai, wahi bolo.)'],
    ['Agent kyun banaya? Seedha code kyun nahi?', 'Sahi sawaal hai, aur kai hisson mein seedha code hi hai: total ki ginti, discount ka niyam, quote save karna. Agent sirf wahan hai jahan raasta badalta hai: message khula hota hai, stock kam nikle to doosra product dekhna padta hai. Agar har customer ek hi form bharta, to main agent nahi banata. Trade-off: agent mehnga hai aur test karna mushkil, isliye uske paas sirf teen tool hain.'],
    ['Manager approval ke beech stock ya daam badal gaya to?', 'Approval us waqt ke quote par hai: itni qty, itna daam, itna discount. Manager haan kare to code bhejne se pehle stock aur daam dobara dekhega. Badla ho to purani approval kaam nahi karegi, naya quote banega. Trade-off: kabhi manager ko do baar haan karni padegi, par galat daam par quote bhejne se behtar hai. (Apne code mein ye nahi hai to bolo: "abhi nahi hai, main aise jodunga".)'],
    ['Fake AI se test kiya, to kaise pata ki asli AI ke saath chalega?', 'Poora nahi pata chalta, aur main ye maanta hun. Fake AI se mera code test hota hai: loop rukta hai ya nahi, 10% se upar approval lagti hai ya nahi, tool fail ho to kya hota hai. Har baar same nateeja, aur muft. AI ke faisle, jaise message se sahi qty nikalna, uske liye asli model par 20-50 sawaal ka test set chahiye. Dono alag cheez naapte hain.'],
    ['Code AI se likhwaya hai kya?', 'Sach bolo. Jaise: "Haan, kuch hisson mein AI ki madad li, jaise UI aur test ka dhancha. Agent ka loop maine pehle haath se likha, taaki samajh aaye. AI ka likha code padh kar hi rakha. Koi bhi file kholiye, main samjha deta hun." Aur ye aakhri line tabhi bolo jab sach mein samjha sako. Interview se ek din pehle poora code khud padho.'],
    ['Follow-up: aaj dobara banate to kya alag karte?', 'Test set pehle banata. Maine pehle agent banaya, phir socha ki sahi kaise naapun. Ulta hona chahiye tha: 20 asli jaise message likho, har ek ka sahi quote, phir code. Doosra, trace shuru se dikhata, kyunki messages dekhte hi meri sabse lambi galti mil gayi thi. (Ye namoona hai. Apna asli pachtawa bolo, woh hamesha behtar lagta hai.)'],
  ],
  sources: [
    ['MIT: STAR dhancha, aur sach kyun bolein', 'https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews/'],
    ['Amazon: interview guide ("we" nahi, "I")', 'https://www.aboutamazon.com/news/workplace/amazon-interview-guide'],
    ['Amazon recruiters ki salah (naakaami bhi batao)', 'https://www.aboutamazon.com/news/workplace/recruiters-offer-their-best-tips-for-interviewing-at-amazon'],
    ['VirtualSpeech: ek minute mein kitne shabd', 'https://virtualspeech.com/blog/average-speaking-rate-words-per-minute'],
  ],
};
