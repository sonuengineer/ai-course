const js = {
  name: 'JavaScript',
  starter: `// action   = { quoteId: 71, qty: 200, discount: 12, askedBy: 'ravi' }
// stock    = abhi kitna maal hai, jaise 350
// approval = null  ya  { quoteId: 71, qty: 200, discount: 12, by: 'meena', role: 'manager', used: false }
// Lautao: 'allow', 'needs_approval' ya 'deny'
// Niyam: 10% tak seedha. 10 se upar aur 20 tak manager. 20 se upar kabhi nahi.
function gate(action, stock, approval) {
  if (action.discount <= 10) return 'allow';
  if (approval) return 'allow';
  return 'deny';
}
`,
  solution: `function gate(action, stock, approval) {
  const { discount, qty } = action;

  if (!(discount >= 0 && discount <= 20)) return 'deny';
  if (qty > stock) return 'deny';
  if (discount <= 10) return 'allow';
  if (!approval) return 'needs_approval';

  const sameArgs = ['quoteId', 'qty', 'discount'].every((key) => approval[key] === action[key]);
  const mayApprove = approval.role === 'manager' && approval.by !== action.askedBy;

  return sameArgs && mayApprove && !approval.used ? 'allow' : 'needs_approval';
}
`,
  tests: `
const ask = (extra = {}) => ({ quoteId: 71, qty: 200, discount: 12, askedBy: 'ravi', ...extra });
const yes = (extra = {}) => ({ quoteId: 71, qty: 200, discount: 12, by: 'meena', role: 'manager', used: false, ...extra });

check('10% tak seedha chalne do', "discount 10 ya kam ho to 'allow'.", () =>
  gate(ask({ discount: 5 }), 350, null) === 'allow' && gate(ask({ discount: 10 }), 350, null) === 'allow');
check('10 se 20% ke beech manager se poocho', "approval null ho to 'needs_approval'. 20 bhi isi mein aata hai.", () =>
  gate(ask(), 350, null) === 'needs_approval' && gate(ask({ discount: 20 }), 350, null) === 'needs_approval');
check('20% se upar ya stock kam: approval ho tab bhi mana', "Ye do jaanch sabse upar rakho, approval dekhne se pehle. discount 25 ya qty > stock ho to 'deny'. Minus wala discount bhi 'deny'.", () =>
  gate(ask({ discount: 25 }), 350, yes({ discount: 25 })) === 'deny' && gate(ask(), 120, yes()) === 'deny' && gate(ask({ discount: -5 }), 350, null) === 'deny');
check('Approval theek inhi args ki ho', 'approval ke quoteId, qty aur discount, teeno action se milao. Ek bhi alag ho to needs_approval.', () =>
  gate(ask(), 350, yes()) === 'allow' && gate(ask({ discount: 20 }), 350, yes()) === 'needs_approval' && gate(ask({ qty: 300 }), 350, yes()) === 'needs_approval' && gate(ask({ quoteId: 72 }), 350, yes()) === 'needs_approval');
check('Approval dene wala sahi ho, aur approval nayi ho', "role 'manager' ho, by aur askedBy alag hon, aur used false ho. Warna needs_approval.", () =>
  gate(ask(), 350, yes()) === 'allow' && gate(ask(), 350, yes({ role: 'sales' })) === 'needs_approval' && gate(ask({ askedBy: 'meena' }), 350, yes()) === 'needs_approval' && gate(ask(), 350, yes({ used: true })) === 'needs_approval');
`,
};

const py = {
  name: 'Python',
  starter: `# action   = {"quote_id": 71, "qty": 200, "discount": 12, "asked_by": "ravi"}
# stock    = abhi kitna maal hai, jaise 350
# approval = None  ya  {"quote_id": 71, "qty": 200, "discount": 12, "by": "meena", "role": "manager", "used": False}
# Lautao: "allow", "needs_approval" ya "deny"
# Niyam: 10% tak seedha. 10 se upar aur 20 tak manager. 20 se upar kabhi nahi.
def gate(action, stock, approval):
    if action["discount"] <= 10:
        return "allow"
    if approval:
        return "allow"
    return "deny"
`,
  solution: `def gate(action, stock, approval):
    if not 0 <= action["discount"] <= 20:
        return "deny"
    if action["qty"] > stock:
        return "deny"
    if action["discount"] <= 10:
        return "allow"
    if approval is None:
        return "needs_approval"

    same_args = all(approval[key] == action[key] for key in ("quote_id", "qty", "discount"))
    may_approve = approval["role"] == "manager" and approval["by"] != action["asked_by"]

    if same_args and may_approve and not approval["used"]:
        return "allow"
    return "needs_approval"
`,
  tests: `
def _ask(**extra):
    return {"quote_id": 71, "qty": 200, "discount": 12, "asked_by": "ravi", **extra}

def _yes(**extra):
    return {"quote_id": 71, "qty": 200, "discount": 12, "by": "meena", "role": "manager", "used": False, **extra}

check("10% tak seedha chalne do", 'discount 10 ya kam ho to "allow".', lambda:
    gate(_ask(discount=5), 350, None) == "allow" and gate(_ask(discount=10), 350, None) == "allow")
check("10 se 20% ke beech manager se poocho", 'approval None ho to "needs_approval". 20 bhi isi mein aata hai.', lambda:
    gate(_ask(), 350, None) == "needs_approval" and gate(_ask(discount=20), 350, None) == "needs_approval")
check("20% se upar ya stock kam: approval ho tab bhi mana", 'Ye do jaanch sabse upar rakho, approval dekhne se pehle. discount 25 ya qty > stock ho to "deny". Minus wala discount bhi "deny".', lambda:
    gate(_ask(discount=25), 350, _yes(discount=25)) == "deny" and gate(_ask(), 120, _yes()) == "deny" and gate(_ask(discount=-5), 350, None) == "deny")
check("Approval theek inhi args ki ho", "approval ke quote_id, qty aur discount, teeno action se milao. Ek bhi alag ho to needs_approval.", lambda:
    gate(_ask(), 350, _yes()) == "allow" and gate(_ask(discount=20), 350, _yes()) == "needs_approval" and gate(_ask(qty=300), 350, _yes()) == "needs_approval" and gate(_ask(quote_id=72), 350, _yes()) == "needs_approval")
check("Approval dene wala sahi ho, aur approval nayi ho", 'role "manager" ho, by aur asked_by alag hon, aur used False ho. Warna needs_approval.', lambda:
    gate(_ask(), 350, _yes()) == "allow" and gate(_ask(), 350, _yes(role="sales")) == "needs_approval" and gate(_ask(asked_by="meena"), 350, _yes()) == "needs_approval" and gate(_ask(), 350, _yes(used=True)) == "needs_approval")
`,
};

export default {
  title: 'Rules in code, approval',
  book: true, // theory: books/ai11.js
  guess: {
    question: 'Manager ne 12% discount par haan ki. Code AI ko bolta hai "manager ne haan kar di, ab laga do". AI is baar 20% likh deta hai. Kitna lagega?',
    options: ['12%, manager ne wahi paas kiya tha', '20%, code ne milaya hi nahi', 'Error aayega'],
    right: 1,
    why: 'Code ne sirf "haan mili ya nahi" dekha, "kis cheez par" nahi. Neeche doosre hisse mein chala kar dekho.',
  },
  parts: [
    {
      title: 'Request ya taala',
      problem: 'Prompt mein likha hai "10% se zyada mat dena". Customer jhooth bolta hai ki manager maan gaya. (AI yahan nakli hai aur jaan-boojh kar jaldi maan jata hai. Asli AI zyada mazboot hai, par guarantee koi nahi deta.)',
      runs: [
        { id: 'promptOnly', label: 'Sirf prompt mein niyam', tone: 'bad' },
        { id: 'codeGate', label: 'Code mein gate', tone: 'good' },
      ],
      diff: `
  const reply = model(messages);
+ const verdict = gate(reply.args); // 'allow', 'needs_approval', 'deny'
+ if (verdict !== 'allow') return verdict;
  giveDiscount(reply.args);`,
      why: 'AI dono baar bahkawe mein aaya. Farq ye hai ki doosri baar uski galti se kuch hua nahi.',
    },
    {
      title: 'Wahi chalao jo dekha gaya',
      problem: 'Manager ne 12% par haan ki. Ab discount lagana hai. (Database ki jagah JSON text hai. Nakli AI dobara poochne par 20 likhta hai.)',
      runs: [
        { id: 'askAiAgain', label: 'AI se phir maanga', tone: 'bad' },
        { id: 'useSaved', label: 'Save kiye args chalaye', tone: 'good' },
      ],
      diff: `
  const row = await db.approvals.find(9);
- const args = await askAI('Manager ne haan kar di, ab laga do');
+ const args = row.args;
  giveDiscount(args);`,
      why: 'Haan "discount tool" ko nahi mili thi, 12% ko mili thi. Args badle to approval bhi nayi chahiye.',
    },
    {
      title: 'Approve do baar dab gaya',
      problem: 'Net dheema tha, manager ne do baar daba diya. Dono request lagbhag ek saath aayi. (Email bhejna yahan 50 ms ka intezaar hai.)',
      runs: [
        { id: 'checkThenSend', label: 'Dekho, bhejo, phir likho', tone: 'bad' },
        { id: 'claimThenSend', label: 'Pehle row apne naam karo', tone: 'good' },
      ],
      diff: `
- if (row.status !== 'pending') return;
+ const changed = await db.run(
+   "UPDATE approvals SET status = 'running' WHERE id = 9 AND status = 'pending'");
+ if (changed === 0) return; // doosra click pehle aa gaya
  await sendQuote();`,
      why: 'Dekhne aur likhne ke beech ki jagah hi race hai. Demo mein ek hi server hai to ek variable kaafi tha. Asli app mein kai server hote hain, isliye ye kaam database ka UPDATE karta hai.',
    },
  ],
  practice: {
    task: 'gate() poora karo: kab chalne dena hai, kab manager se poochna hai, kab saaf mana. Abhi ye kisi bhi approval ko maan leta hai. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'Chat mein "approved" likha dekh kar kaam kar diya. Approval sirf login wale manager ke button se aata hai, message se nahi.',
    'AI ko approve_request naam ka tool de diya. Usne apni hi maang paas kar li.',
    'Manager ko AI ka likha summary dikhaya, asli args nahi. "Chhota discount" dekh kar 20% par haan ho gayi.',
    'Har chhote kaam par approval laga di. Ek hafte mein manager bina padhe haan dabane laga.',
    'Yahan gate mein sirf ek tool hai. Asli app mein har tool ka apna niyam hota hai, aur jis tool ka niyam nahi likha, uska jawab "deny" rakho.',
  ],
  interview: [
    ['System prompt mein niyam likhna kaafi kyun nahi hai?', 'Kyunki prompt AI ke liye text hai, aur customer ka message bhi text hai. AI aam taur par niyam maanta hai, par guarantee nahi hai. Isliye paisa, data aur permission ke niyam code mein, tool chalne se theek pehle. Prompt phir bhi likhta hun, taaki baatcheet acchi rahe.'],
    ['Human approval ka flow kaise banaoge?', 'Tool se pehle ek gate: allow, needs_approval ya deny. needs_approval par ek row banti hai jisme tool, args, kisne maanga aur aakhri tareekh hoti hai. Request wahin khatam. Manager asli args dekh kar haan kare, to code stock aur daam dobara jaanchta hai, row ko apne naam karta hai aur save kiye args chalata hai. Har kadam log hota hai.'],
    ['Approval ke baad AI se dobara tool maangwane mein kya dikkat hai?', 'AI args naye sire se likhta hai, to number badal sakta hai. Manager ne 12% dekha, lag gaya 20%. Isliye save kiye args seedhe chalata hun. AI ko beech mein rakhna hi ho, to naye args ko save kiye args se milata hun, alag nikle to nayi approval.'],
    ['Approve button do baar dab jaye to?', 'Ek hi UPDATE se rokunga: status pending ho tabhi running karo, aur dekho kitni row badli. Jisko 1 mili woh kaam kare, jisko 0 mili woh ruk jaye. Frontend mein button disable karna accha hai, par suraksha nahi. Aur kaam idempotent ho, taaki beech mein server mare to dobara chala sakun.'],
    ['Follow-up: manager din mein 200 approval dekh raha hai. Kya karoge?', 'Itni approval ka matlab hai koi padh nahi raha. Pehle data dekhunga: jin cheezon par lagbhag hamesha haan hoti hai, unki hadd badha kar allow kar dunga, saath mein din ki kul hadd. Jo kabhi haan nahi hoti, use deny. Kuch kaam ko undo wala bana dunga. Trade-off: thoda risk badhta hai, par bachi hui approval sach mein padhi jayengi.'],
    ['Follow-up: do din baad haan aayi, tab tak daam badal gaya?', 'Purane total par nahi chalaunga, aur chup-chaap naye par bhi nahi. Row ko "purani" mark karke manager ko farq dikhaunga aur nayi approval lunga. Isse bachne ke liye approval par aakhri tareekh rakhta hun, jaise 24 ghante.'],
  ],
  sources: [
    ['OWASP: Excessive Agency (LLM06, 2025)', 'https://genai.owasp.org/llmrisk/llm062025-excessive-agency/'],
    ['Intercom: Fin mein human in the loop', 'https://www.intercom.com/help/en/articles/14468561-human-in-the-loop-approvals-for-fin-procedures'],
    ['Claude Code: permission ke niyam', 'https://code.claude.com/docs/en/permissions'],
    ['OpenAI Agents SDK: human in the loop', 'https://openai.github.io/openai-agents-js/guides/human-in-the-loop/'],
    ['LangChain: approve, edit, reject', 'https://docs.langchain.com/oss/python/langchain/human-in-the-loop'],
    ['Air Canada chatbot ka faisla (CBC, 2024)', 'https://www.cbc.ca/news/canada/british-columbia/air-canada-chatbot-lawsuit-1.7116416'],
    ['Maker-checker (Wikipedia)', 'https://en.wikipedia.org/wiki/Maker-checker'],
    ['Anthropic: 97% prompt par haan (2026)', 'https://claude.com/blog/auto-mode-default-in-claude-code'],
  ],
};
