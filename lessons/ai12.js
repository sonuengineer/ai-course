const js = {
  name: 'JavaScript',
  starter: `// facts    = { qty: 200, budget: 300 }
// summary  = 'Ravi ko Diwali gift chahiye.'
// messages = [{ role: 'user', content: '...' }, ...]   role: 'user', 'assistant' ya 'tool'
// budget   = sab milakar zyada se zyada kitne token
// Lautao: { notes: 'facts aur summary ka text', messages: [jo bhejne hain] }

// Asli token ki jagah yahan shabd gin rahe hain, taaki hisaab aasan rahe.
const count = (text) => text.split(/\\s+/).filter(Boolean).length;

function buildContext({ facts, summary, messages, budget }) {
  return { notes: '', messages: messages.slice(-4) };
}
`,
  solution: `const count = (text) => text.split(/\\s+/).filter(Boolean).length;

function buildContext({ facts, summary, messages, budget }) {
  let notes = Object.entries(facts).map(([name, value]) => name + ': ' + value).join('\\n');

  // Aakhri user message se aage ka hissa hamesha jayega.
  let start = messages.findLastIndex((m) => m.role === 'user');
  let used = count(notes) + messages.slice(start).reduce((sum, m) => sum + count(m.content), 0);

  if (used + count(summary) <= budget) {
    notes += '\\n' + summary;
    used += count(summary);
  }

  // Peeche chalo. Sirf user ke message par rukna hai, taaki tool ki jodi na toote.
  for (let i = start - 1; i >= 0; i--) {
    used += count(messages[i].content);
    if (used > budget) break;
    if (messages[i].role === 'user') start = i;
  }
  return { notes, messages: messages.slice(start) };
}
`,
  tests: `
const msg = (role, content) => ({ role, content });
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const facts = { qty: 200, budget: 300 };
const chat = [
  msg('user', 'mujhe Diwali ke liye bottle'), msg('assistant', 'zaroor kitni bottle chahiye aapko'),
  msg('user', 'do sau bottle chahiye bas'), msg('assistant', 'theek hai logo bhi lagega'),
  msg('user', 'haan logo ek rang ka'),
];
const withTool = [
  msg('user', 'steel bottle stock mein hai'), msg('assistant', 'check_stock tool chalao item bottle'),
  msg('tool', 'Stock 350 steel bottle hain'), msg('assistant', 'haan 350 bottle stock mein'),
  msg('user', 'theek hai quote bana do'),
];

check('Chhoti chat poori bhejo', 'Sab kuch budget mein aa jaye to saare messages, usi kram mein.', () =>
  same(buildContext({ facts, summary: '', messages: chat.slice(0, 3), budget: 1000 }).messages, chat.slice(0, 3)));
check('Facts aur summary notes mein likho', "notes mein 'qty: 200', 'budget: 300' aur summary, teeno aane chahiye.", () => {
  const { notes } = buildContext({ facts, summary: 'Ravi ko Diwali gift chahiye.', messages: chat, budget: 1000 });
  return notes.includes('qty: 200') && notes.includes('budget: 300') && notes.includes('Ravi ko Diwali gift chahiye.');
});
check('Budget ke andar raho, naye message pehle', 'Aakhri message se peeche chalo aur count jodte jao. notes ke shabd bhi gino. Budget paar ho to ruk jao.', () => {
  const big = buildContext({ facts, summary: '', messages: chat, budget: 1000 }).messages;
  const small = buildContext({ facts, summary: '', messages: chat, budget: 22 }).messages;
  return same(big, chat) && same(small, chat.slice(2));
});
check('Tool ki jodi mat todo', "Bheje gaye hisse ka pehla message hamesha role 'user' ho. Beech mein kat raha ho to agle user message se shuru karo.", () => {
  const cut = buildContext({ facts, summary: '', messages: withTool, budget: 22 }).messages;
  const all = buildContext({ facts, summary: '', messages: withTool, budget: 33 }).messages;
  return same(cut, withTool.slice(4)) && same(all, withTool);
});
check('Jagah kam ho to summary chhodo, facts aur aakhri sawaal nahi', 'Pehle facts aur aakhri user message ka hisaab karo. Summary tabhi jodo jab uske baad bhi budget mein ho.', () => {
  const summary = 'Ravi ne logo dhakkan packing bill rang dabba aur delivery ke baare mein bahut saari baatein poochi thi';
  return [12, 5].every((budget) => {
    const { notes, messages } = buildContext({ facts, summary, messages: chat, budget });
    return notes.includes('budget: 300') && !notes.includes('dhakkan') && same(messages, chat.slice(4));
  });
});
`,
};

const py = {
  name: 'Python',
  starter: `# facts    = {"qty": 200, "budget": 300}
# summary  = "Ravi ko Diwali gift chahiye."
# messages = [{"role": "user", "content": "..."}, ...]   role: "user", "assistant" ya "tool"
# budget   = sab milakar zyada se zyada kitne token
# Lautao: {"notes": "facts aur summary ka text", "messages": [jo bhejne hain]}

# Asli token ki jagah yahan shabd gin rahe hain, taaki hisaab aasan rahe.
def count(text):
    return len(text.split())

def build_context(facts, summary, messages, budget):
    return {"notes": "", "messages": messages[-4:]}
`,
  solution: `def count(text):
    return len(text.split())

def build_context(facts, summary, messages, budget):
    notes = "\\n".join(f"{name}: {value}" for name, value in facts.items())

    # Aakhri user message se aage ka hissa hamesha jayega.
    start = max(i for i, m in enumerate(messages) if m["role"] == "user")
    used = count(notes) + sum(count(m["content"]) for m in messages[start:])

    if used + count(summary) <= budget:
        notes += "\\n" + summary
        used += count(summary)

    # Peeche chalo. Sirf user ke message par rukna hai, taaki tool ki jodi na toote.
    for i in range(start - 1, -1, -1):
        used += count(messages[i]["content"])
        if used > budget:
            break
        if messages[i]["role"] == "user":
            start = i

    return {"notes": notes, "messages": messages[start:]}
`,
  tests: `
def _msg(role, content):
    return {"role": role, "content": content}

_facts = {"qty": 200, "budget": 300}
_chat = [
    _msg("user", "mujhe Diwali ke liye bottle"), _msg("assistant", "zaroor kitni bottle chahiye aapko"),
    _msg("user", "do sau bottle chahiye bas"), _msg("assistant", "theek hai logo bhi lagega"),
    _msg("user", "haan logo ek rang ka"),
]
_with_tool = [
    _msg("user", "steel bottle stock mein hai"), _msg("assistant", "check_stock tool chalao item bottle"),
    _msg("tool", "Stock 350 steel bottle hain"), _msg("assistant", "haan 350 bottle stock mein"),
    _msg("user", "theek hai quote bana do"),
]

check("Chhoti chat poori bhejo", "Sab kuch budget mein aa jaye to saare messages, usi kram mein.", lambda:
    build_context(_facts, "", _chat[:3], 1000)["messages"] == _chat[:3])

def _t2():
    notes = build_context(_facts, "Ravi ko Diwali gift chahiye.", _chat, 1000)["notes"]
    return "qty: 200" in notes and "budget: 300" in notes and "Ravi ko Diwali gift chahiye." in notes
check("Facts aur summary notes mein likho", 'notes mein "qty: 200", "budget: 300" aur summary, teeno aane chahiye.', _t2)

def _t3():
    big = build_context(_facts, "", _chat, 1000)["messages"]
    small = build_context(_facts, "", _chat, 22)["messages"]
    return big == _chat and small == _chat[2:]
check("Budget ke andar raho, naye message pehle", "Aakhri message se peeche chalo aur count jodte jao. notes ke shabd bhi gino. Budget paar ho to ruk jao.", _t3)

def _t4():
    cut = build_context(_facts, "", _with_tool, 22)["messages"]
    everything = build_context(_facts, "", _with_tool, 33)["messages"]
    return cut == _with_tool[4:] and everything == _with_tool
check("Tool ki jodi mat todo", 'Bheje gaye hisse ka pehla message hamesha role "user" ho. Beech mein kat raha ho to agle user message se shuru karo.', _t4)

def _t5():
    summary = "Ravi ne logo dhakkan packing bill rang dabba aur delivery ke baare mein bahut saari baatein poochi thi"
    for budget in (12, 5):
        out = build_context(_facts, summary, _chat, budget)
        if "budget: 300" not in out["notes"] or "dhakkan" in out["notes"] or out["messages"] != _chat[4:]:
            return False
    return True
check("Jagah kam ho to summary chhodo, facts aur aakhri sawaal nahi", "Pehle facts aur aakhri user message ka hisaab karo. Summary tabhi jodo jab uske baad bhi budget mein ho.", _t5)
`,
};

export default {
  title: 'Memory in long chats',
  book: true, // theory: books/ai12.js
  guess: {
    question: 'Customer ne pehle message mein "Rs 300 se kam" bola. 40 message baad code AI ko sirf aakhri 7 message bhejta hai aur customer ek option maangta hai. Sabse zyada khatra kis baat ka hai?',
    options: ['AI kahega "budget yaad nahi"', 'API error degi', 'AI bharose se Rs 420 wali bottle bata dega'],
    right: 2,
    why: 'AI ko pata hi nahi ki kuch kata hai, to woh poochta bhi nahi. Koi error bhi nahi aata. Neeche chala kar dekho.',
  },
  parts: [
    {
      title: 'Budget kahan gaya',
      problem: '41 message ki chat, budget sirf pehle mein. Teen tarike se bhejo. (AI yahan nakli hai: budget dikhe to maanta hai, na dikhe to mehngi bottle bata deta hai. Token ki ginti asli hai, OpenAI ke tokenizer se.)',
      runs: [
        { id: 'fullChat', label: 'Poori chat', tone: 'plain' },
        { id: 'lastFew', label: 'Sirf aakhri 7 message', tone: 'bad' },
        { id: 'factsAndFew', label: 'Pakki baatein + aakhri 7', tone: 'good' },
      ],
      diff: `
+ const facts = await db.facts.find(chatId); // { qty: 200, budget: 300 }
  const context = [
+   { role: 'user', content: 'Pakki baatein: ' + toText(facts) },
    ...messages.slice(-7),
  ];`,
      why: 'Sirf kuch token zyada, aur budget wapas aa gaya. Poori chat bhi sahi jawab deti hai, par har sawaal par poora bill lagta hai. (Demo mein facts regex se nikle hain. Asli app mein AI se JSON mein nikalte hain.)',
    },
    {
      title: 'Kainchi galat jagah chali',
      problem: 'Aakhri 3 message rakhne the. Kaat theek tool ki maang aur uske nateeje ke beech aaya. (API nakli hai, par ye niyam Claude ki asli API ka hai.)',
      runs: [
        { id: 'cutAnywhere', label: 'slice(-3)', tone: 'bad' },
        { id: 'cutAtTurn', label: 'Customer ke message par kaata', tone: 'good' },
      ],
      diff: `
- return messages.slice(-3);
+ let start = messages.length - 3;
+ while (start > 0 && !isCustomerText(messages[start])) start--;
+ return messages.slice(start);`,
      why: 'Yahan 3 ki jagah 5 message gaye, aur ye theek hai. Dhyan do: Claude ki API mein tool ka nateeja bhi role "user" se jata hai, isliye sirf role dekhna kaafi nahi.',
    },
  ],
  practice: {
    task: 'buildContext() poora karo: facts hamesha, aakhri sawaal hamesha, phir jagah ho to summary aur purani baatein. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'Budget badal kar 350 hua, par facts mein 300 bhi pada raha. AI kabhi ek leta hai, kabhi doosra. Naya aaye to purana hatao.',
    'AI ne khud andaza lagaya "500 chahiye honge", aur woh fact ban gaya. Sirf customer ki kahi baat save karo.',
    'Har message par thoda kaata, to cache kabhi laga hi nahi. Hadd ke paas pahuncho tab ek baar mein kaato.',
    'Naye Claude model par purane message kaate par baad ke thinking block waise hi bheje: 400 error. Khud kaato to unhe hata do.',
    'Yahan token ki jagah shabd gine hain, aur tool ka role alag rakha hai. Asli app mein count_tokens ya pichhle response ka usage dekho.',
  ],
  interview: [
    ['Lambi chat ko kaise sambhaloge?', 'Teen parat: facts, summary aur aakhri messages. Facts jaise qty aur budget database mein, hamesha bhejta hun. Purani baatcheet ka summary. Aur jitni nayi baatein token budget mein sama jayein. Chhoti chat mein kuch nahi karta, poori history bhejta hun.'],
    ['Sirf summary kaafi kyun nahi?', 'Summary mein kuch na kuch chhoot-ta hai, aur pata nahi chalta kya. Number aur sharten sabse pehle ghiste hain, khaaskar jab summary ka summary bane. Isliye jo khona nahi chahiye, use alag field mein likhta hun. Summary kahani ke liye hai, facts faisle ke liye.'],
    ['History kaatne mein kya-kya toot sakta hai?', 'Teen cheezein. Tool ka nateeja apni maang se alag ho jaye to API 400 deti hai, isliye user ke message par kaat-ta hun. Shuru ka hissa badla to cache jata hai, isliye kabhi-kabhi aur bada kaat-ta hun. Aur naye Claude models mein purane thinking block badli hui history ke saath nahi chalte.'],
    ['Compaction API mein hai, to khud kyun karein?', 'Main compaction use karunga, summary ka code khud likhne se accha hai. Par woh nahi jaanti ki mere dhande mein kaunsi baat kabhi nahi khoni. Isliye facts apne database mein rakhta hun. Isse model ya company badalna bhi aasan rehta hai.'],
    ['Do chats ke beech memory kaise banaoge?', 'Customer ke id se judi facts ki table: baat, tareekh, kis message se aayi. Sirf woh jo agli baar bhi sach rahe. User dekh sake, badal sake, mita sake. Id login se aata hai, AI se nahi. Trade-off: jitna zyada yaad, utna behtar anubhav, par privacy ka bojh aur purani galat baat ka khatra bhi badhta hai.'],
    ['Follow-up: kaise pata chalega ki memory theek chal rahi hai?', 'Test chats banata hun jisme zaroori baat shuru mein ho aur sawaal ant mein, 5, 30 aur 100 message baad. Dekhta hun budget maana gaya ya nahi. Live mein do number: har chat ke input token, aur customer ne kitni baar apni baat dohrayi.'],
  ],
  sources: [
    ['LLMs Get Lost In Multi-Turn Conversation (2025 paper)', 'https://arxiv.org/abs/2505.06120'],
    ['Claude: compaction (beta)', 'https://platform.claude.com/docs/en/build-with-claude/compaction'],
    ['Claude: context editing, purane nateeje hatana', 'https://platform.claude.com/docs/en/build-with-claude/context-editing'],
    ['Claude: tool ka nateeja kahan aana chahiye', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls'],
    ['Claude: thinking block aur badli hui history', 'https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks'],
    ['Claude: memory tool', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool'],
    ['Anthropic: context engineering (2025)', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'],
    ['OpenAI Agents SDK (compaction session)', 'https://openai.github.io/openai-agents-js/guides/sessions/'],
    ['MemGPT paper (2023)', 'https://arxiv.org/abs/2310.08560'],
    ['ChatGPT memory (OpenAI, 2024-2025)', 'https://openai.com/index/memory-and-new-controls-for-chatgpt/'],
    ['ChatGPT memory kaise mitayein (OpenAI help)', 'https://help.openai.com/en/articles/8590148-memory-faq'],
    ['Claude Code: lambi baatcheet ka saar', 'https://code.claude.com/docs/en/how-claude-code-works'],
  ],
};
