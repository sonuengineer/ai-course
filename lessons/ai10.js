const js = {
  name: 'JavaScript',
  starter: `// tools = { get_price: { input: {...}, run: (args) => 'Rs 280 har ek' } }
// input = { qty:   { type: 'number' },
//           color: { type: 'string', enum: ['steel', 'black'] } }   (har field zaroori hai)
// call  = { tool: 'get_price', args: { qty: 200, color: 'steel' } }
// Lautao: { ok: true, text: nateeja }  ya  { ok: false, text: 'kya galat hai' }
function runTool(tools, call) {
  const tool = tools[call.tool];
  return { ok: true, text: tool.run(call.args) };
}
`,
  solution: `function runTool(tools, call) {
  const tool = tools[call.tool];
  if (!tool) {
    const names = Object.keys(tools).join(', ');
    return { ok: false, text: 'Tool nahi mila: ' + call.tool + '. Ye tools hain: ' + names };
  }

  const problems = [];
  for (const [name, rule] of Object.entries(tool.input)) {
    const value = call.args[name];
    if (value === undefined) {
      problems.push(name + ' zaroori hai');
    } else if (typeof value !== rule.type) {
      problems.push(name + ' ' + rule.type + ' hona chahiye');
    } else if (rule.enum && !rule.enum.includes(value)) {
      problems.push(name + ' inme se ek ho: ' + rule.enum.join(', '));
    }
  }
  for (const name of Object.keys(call.args)) {
    if (!tool.input[name]) problems.push(name + ' naam ka field nahi hai');
  }

  if (problems.length) return { ok: false, text: problems.join('. ') };
  return { ok: true, text: tool.run(call.args) };
}
`,
  tests: `
const box = () => {
  const ran = [];
  const tools = {
    get_price: { input: { qty: { type: 'number' }, color: { type: 'string', enum: ['steel', 'black'] } }, run: (args) => { ran.push(args); return 'Total Rs ' + args.qty * 280; } },
    check_stock: { input: { item: { type: 'string' } }, run: () => 'Stock: 350' },
  };
  return { tools, ran };
};
const says = (result, ...parts) => result.ok === false && parts.every((part) => result.text.includes(part));

check('Sab sahi ho to tool chalao', 'tool.run(call.args) ka jawab text mein do, ok true.', () => {
  const r = runTool(box().tools, { tool: 'get_price', args: { qty: 200, color: 'steel' } });
  return r.ok === true && r.text === 'Total Rs 56000';
});
check('Tool hai hi nahi: jo hain unke naam batao', "text: 'Tool nahi mila: send_whatsapp. Ye tools hain: get_price, check_stock', ok false.", () =>
  says(runTool(box().tools, { tool: 'send_whatsapp', args: {} }), 'Tool nahi mila: send_whatsapp', 'get_price, check_stock'));
check('Field gayab ho to batao, tool mat chalao', "tool.input ke har field par ghumo. text: 'qty zaroori hai', ok false.", () => {
  const { tools, ran } = box();
  return says(runTool(tools, { tool: 'get_price', args: { color: 'steel' } }), 'qty zaroori hai') && ran.length === 0;
});
check('Galat type aur enum ke bahar ki value pakdo', "typeof value ko rule.type se milao: 'qty number hona chahiye'. enum ke liye: 'color inme se ek ho: steel, black'.", () => {
  const { tools, ran } = box();
  const type = runTool(tools, { tool: 'get_price', args: { qty: 'do sau', color: 'steel' } });
  const list = runTool(tools, { tool: 'get_price', args: { qty: 200, color: 'pink' } });
  return says(type, 'qty number hona chahiye') && says(list, 'color inme se ek ho: steel, black') && ran.length === 0;
});
check('Saari galtiyan ek saath, anjaan field bhi', "Pehli galti par mat ruko: problems ki list banao aur join('. ') karo. Anjaan field: 'discount naam ka field nahi hai'.", () => {
  const { tools, ran } = box();
  const r = runTool(tools, { tool: 'get_price', args: { color: 'pink', discount: 50 } });
  return says(r, 'qty zaroori hai', 'color inme se ek ho: steel, black', 'discount naam ka field nahi hai') && ran.length === 0;
});
`,
};

const py = {
  name: 'Python',
  starter: `# tools = {"get_price": {"input": {...}, "run": function}}
# input = {"qty":   {"type": "number"},
#          "color": {"type": "string", "enum": ["steel", "black"]}}   (har field zaroori hai)
# call  = {"tool": "get_price", "args": {"qty": 200, "color": "steel"}}
# Lautao: {"ok": True, "text": nateeja}  ya  {"ok": False, "text": "kya galat hai"}
TYPES = {"number": (int, float), "string": str}

def run_tool(tools, call):
    tool = tools[call["tool"]]
    return {"ok": True, "text": tool["run"](**call["args"])}
`,
  solution: `TYPES = {"number": (int, float), "string": str}

def run_tool(tools, call):
    args = call["args"]
    tool = tools.get(call["tool"])
    if tool is None:
        names = ", ".join(tools)
        return {"ok": False, "text": f"Tool nahi mila: {call['tool']}. Ye tools hain: {names}"}

    problems = []
    for name, rule in tool["input"].items():
        if name not in args:
            problems.append(f"{name} zaroori hai")
        elif not isinstance(args[name], TYPES[rule["type"]]):
            problems.append(f"{name} {rule['type']} hona chahiye")
        elif "enum" in rule and args[name] not in rule["enum"]:
            problems.append(f"{name} inme se ek ho: {', '.join(rule['enum'])}")
    for name in args:
        if name not in tool["input"]:
            problems.append(f"{name} naam ka field nahi hai")

    if problems:
        return {"ok": False, "text": ". ".join(problems)}
    return {"ok": True, "text": tool["run"](**args)}
`,
  tests: `
def _box():
    ran = []
    def get_price(**args):
        ran.append(args)
        return f"Total Rs {args['qty'] * 280}"
    tools = {
        "get_price": {"input": {"qty": {"type": "number"}, "color": {"type": "string", "enum": ["steel", "black"]}}, "run": get_price},
        "check_stock": {"input": {"item": {"type": "string"}}, "run": lambda item: "Stock: 350"},
    }
    return tools, ran

def _says(result, *parts):
    return result["ok"] is False and all(part in result["text"] for part in parts)

def _t1():
    r = run_tool(_box()[0], {"tool": "get_price", "args": {"qty": 200, "color": "steel"}})
    return r["ok"] is True and r["text"] == "Total Rs 56000"
check("Sab sahi ho to tool chalao", 'tool["run"](**args) ka jawab text mein do, ok True.', _t1)

def _t2():
    return _says(run_tool(_box()[0], {"tool": "send_whatsapp", "args": {}}), "Tool nahi mila: send_whatsapp", "get_price, check_stock")
check("Tool hai hi nahi: jo hain unke naam batao", 'text: "Tool nahi mila: send_whatsapp. Ye tools hain: get_price, check_stock", ok False.', _t2)

def _t3():
    tools, ran = _box()
    return _says(run_tool(tools, {"tool": "get_price", "args": {"color": "steel"}}), "qty zaroori hai") and ran == []
check("Field gayab ho to batao, tool mat chalao", 'tool["input"].items() par ghumo. text: "qty zaroori hai", ok False.', _t3)

def _t4():
    tools, ran = _box()
    kind = run_tool(tools, {"tool": "get_price", "args": {"qty": "do sau", "color": "steel"}})
    listed = run_tool(tools, {"tool": "get_price", "args": {"qty": 200, "color": "pink"}})
    return _says(kind, "qty number hona chahiye") and _says(listed, "color inme se ek ho: steel, black") and ran == []
check("Galat type aur enum ke bahar ki value pakdo", 'isinstance(value, TYPES[rule["type"]]): "qty number hona chahiye". enum ke liye: "color inme se ek ho: steel, black".', _t4)

def _t5():
    tools, ran = _box()
    r = run_tool(tools, {"tool": "get_price", "args": {"color": "pink", "discount": 50}})
    return _says(r, "qty zaroori hai", "color inme se ek ho: steel, black", "discount naam ka field nahi hai") and ran == []
check("Saari galtiyan ek saath, anjaan field bhi", 'Pehli galti par mat ruko: problems ki list banao aur ". ".join() karo. Anjaan field: "discount naam ka field nahi hai".', _t5)
`,
};

export default {
  title: 'Building good tools',
  book: true, // theory: books/ai10.js
  guess: {
    question: 'Agent ke paas 30 tools hain. Customer ne sirf "Namaste" likha aur AI ne koi tool nahi chalaya. Tools ka kuch paisa laga?',
    options: ['Nahi, tool chala hi nahi', 'Sirf pehle message par', 'Haan, 30 tools ki list har bulawe mein jaati hai'],
    right: 2,
    why: 'Tool ka naam, description aur schema bhi AI ko bheja gaya text hai. Neeche dekho kitne token, aur bheed ka doosra nuksaan bhi.',
  },
  parts: [
    {
      title: '30 milte-julte tools ya 4 saaf',
      problem: 'Wahi 5 sawaal, wahi AI. (AI yahan nakli hai: sawaal aur description ke milte shabd ginta hai. Asli AI isse kahin samajhdaar hai, par uljhan ki jad yahi hai. Token ki ginti asli hai, OpenAI ke tokenizer se.)',
      runs: [
        { id: 'manyTools', label: '30 tools, dhundhli description', tone: 'bad' },
        { id: 'fewTools', label: '4 tools, saaf description', tone: 'good' },
      ],
      diff: `
- { name: 'get_price_old', description: 'Purani list se daam' },
- { name: 'get_rate', description: 'Rate, qty ke hisaab se' },
- { name: 'rate_card', description: 'Rate card' },
+ { name: 'get_price',
+   description: 'Ek item ka daam batata hai, qty ke hisaab se. ' +
+     'Tab use karo jab customer daam ya rate pooche. Stock nahi batata.' },`,
      why: 'AI ko code nahi dikhta, sirf naam aur description. Jo farq aapne likha nahi, woh AI ke liye hai hi nahi.',
    },
    {
      title: 'Error jo raasta dikhaye',
      problem: 'AI ne item ki spelling galat likhi aur qty mein "do sau". (Nakli AI wahi sudharta hai jo error mein likha ho.)',
      runs: [
        { id: 'vagueError', label: '"Error 400"', tone: 'bad' },
        { id: 'clearError', label: 'Kya galat, sahi kya', tone: 'good' },
      ],
      diff: `
- return 'Error 400';
+ return 'Galat args. ' + problems.join(' ') + ' Theek karke dobara bhejo.';`,
      why: 'Error bhi AI ke liye ek hidayat hai. Dono galtiyan ek saath batayi, isliye ek hi baar mein theek ho gayi.',
    },
    {
      title: 'Wahi kaam dobara',
      problem: 'Quote ban gaya, par jawab timeout mein kho gaya. AI ko laga nahi bana, to usne phir maanga. (Database yahan ek list hai.)',
      runs: [
        { id: 'doubleQuote', label: 'Har baar naya quote', tone: 'bad' },
        { id: 'singleQuote', label: 'Key se pehchana', tone: 'good' },
      ],
      diff: `
+ const key = messageId + ':' + item + ':' + qty;
+ const old = quotes.find((quote) => quote.key === key);
+ if (old) return old.id;
  quotes.push({ key, item, qty });`,
      why: 'Key hamara code banata hai, AI nahi. Asli database mein key par unique index bhi lagao, taaki ek saath aayi do request bhi pakdi jayein.',
    },
  ],
  practice: {
    task: 'runTool() poora karo: args ko schema se milao, aur galti ho to aisa text do jise padh kar AI khud theek kar le. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'Har API route ko tool bana diya. AI ko 30 mein se chunna pada, aur purana daam wala tool chun liya.',
    'Search ne 62 mein se 5 product dikhaye par ye nahi bataya. AI ne customer se kaha "hamare paas sirf 5 hain".',
    'strict laga kar validation hata di. Shakal sahi thi, par qty stock se zyada thi. Matlab ki jaanch code mein hi hogi.',
    'Idempotency key AI se banwayi. Dobara koshish mein AI ne nayi key likh di, aur do quote ban gaye.',
    'Yahan ka schema chhota aur apna banaya hua hai. Asli API mein JSON Schema likhte hain, aur validate karne ke liye Zod, Ajv ya Pydantic jaisi library use karte hain.',
  ],
  interview: [
    ['AI agent ke liye accha tool kaise design karoge?', 'Char cheezein. Naam aur description saaf: kya karta hai, kab use karna hai, kya nahi karta. Input mein type aur enum, taaki galat bhejna mushkil ho. Nateeja chhota, sirf kaam ke field. Aur error aisa jo agla kadam bataye. Phir asli sawaalon par test karke dekhunga ki AI sahi tool chunta hai ya nahi.'],
    ['Agent baar-baar galat tool chun raha hai. Kya karoge?', 'Pehle log dekhunga: kin do tools mein uljhan hai. Aksar unki description milti-julti hoti hai. Ek ko hata dunga ya dono jod dunga, aur description mein likhunga ki kaunsa kab nahi use karna. Model badalna aakhri kadam hai. Har badlaav ke baad wahi test dobara.'],
    ['strict mode laga diya, ab validation ki zaroorat hai?', 'Haan. Strict shakal pakki karta hai: field hain, type sahi hai, value enum mein hai. Par qty stock se zyada hai, ya quote kisi doosre customer ka hai, ye use nahi pata. Business aur permission ki jaanch server par hi hogi.'],
    ['Write tool do baar chal jaye to? Kaise rokoge?', 'Use idempotent banaunga. Code ek key banata hai, jaise customer message ka id aur args. Pehle dekho key hai to purana nateeja lautao. Unique index se race bhi ruk jati hai. Key AI se nahi banwaunga, aur tool call ka id bhi nahi lunga, kyunki nayi koshish mein woh badal jata hai.'],
    ['Follow-up: 200 tools chahiye hi chahiye, tab?', 'Sab ek saath nahi dikhaunga. Pehla raasta: user ke kaam ya page ke hisaab se code hi 5-10 tools chun kar bheje. Doosra: tool search, jisme AI zaroorat par tool dhundhta hai. Trade-off: ek kadam zyada lagta hai, aur dhundhna bhi naam aur description par tika hai, to woh phir bhi acche likhne padenge.'],
    ['Follow-up: ek bada tool ya kai chhote?', 'Jo hamesha saath chalte hain unhe jod dunga, isse bulawe kam hote hain. Par padhne aur badalne wale kaam kabhi nahi jodunga, kyunki un par alag permission aur approval chahiye. Aur itna bada bhi nahi ki 25 field ho jayein.'],
  ],
  sources: [
    ['Claude: tools kaise likhein', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools'],
    ['Claude: strict tool use', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use'],
    ['Claude: tool ka nateeja aur is_error', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls'],
    ['Claude: tool search (55,000 token, 30-50 tools)', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool'],
    ['Anthropic: Writing effective tools for agents (2025)', 'https://www.anthropic.com/engineering/writing-tools-for-agents'],
    ['GitHub Copilot: 40 se 13 tools (2025)', 'https://github.blog/ai-and-ml/github-copilot/how-were-making-github-copilot-smarter-with-fewer-tools/'],
    ['Vercel: 80% tools hataye (2025)', 'https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools'],
    ['Stripe: idempotent requests', 'https://docs.stripe.com/api/idempotent_requests'],
  ],
};
