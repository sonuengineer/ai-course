const js = {
  name: 'JavaScript',
  starter: `// model(messages) do mein se ek cheez deta hai:
//   { tool: 'get_price', args: { qty: 200 } }   -> tool chalao
//   { text: 'Quote taiyaar hai' }               -> kaam khatam
function agent(model, tools, task, maxSteps = 8) {
  const messages = [{ role: 'user', content: task }];

  const reply = model(messages);
  if (reply.text) return reply.text;
  return tools[reply.tool](reply.args);
}
`,
  solution: `function agent(model, tools, task, maxSteps = 8) {
  const messages = [{ role: 'user', content: task }];

  for (let step = 0; step < maxSteps; step++) {
    const reply = model(messages);
    if (reply.text) return reply.text;

    messages.push({ role: 'assistant', content: JSON.stringify(reply) });

    let output;
    if (!tools[reply.tool]) {
      output = 'Tool nahi mila: ' + reply.tool;
    } else {
      try {
        output = tools[reply.tool](reply.args);
      } catch (error) {
        output = 'Error: ' + error.message;
      }
    }
    messages.push({ role: 'tool', content: output });
  }
  return 'Insaan ko do';
}
`,
  tests: `
const copy = (x) => JSON.parse(JSON.stringify(x));
const script = (...replies) => { const seen = []; const model = (m) => { seen.push(copy(m)); return replies[Math.min(seen.length, replies.length) - 1]; }; return { model, seen }; };
const lastTool = (messages) => (messages ?? []).filter((m) => m.role === 'tool').at(-1)?.content;

check('Seedha jawab ho to wahi lautao', 'reply.text ho to use return karo.', () => agent(script({ text: 'Namaste' }).model, {}, 'hi') === 'Namaste');
check('Tool ka jawab AI ko wapas bhejo', "messages.push({ role: 'tool', content: output }) karke loop dobara chalao.", () => {
  const s = script({ tool: 'get_price', args: { qty: 200 } }, { text: 'Total 56000' });
  const answer = agent(s.model, { get_price: ({ qty }) => 'Daam: ' + qty * 280 }, 'quote do');
  return answer === 'Total 56000' && lastTool(s.seen[1]) === 'Daam: 56000';
});
check('Tool hai hi nahi: AI ko batao, crash mat karo', "Tool ka jawab ye ho: 'Tool nahi mila: send_email'", () => {
  const s = script({ tool: 'send_email', args: {} }, { text: 'theek hai' });
  return agent(s.model, {}, 'x') === 'theek hai' && lastTool(s.seen[1]) === 'Tool nahi mila: send_email';
});
check('Tool fail ho: error AI ko padhao', "try/catch lagao. Tool ka jawab ye ho: 'Error: stock band hai'", () => {
  const s = script({ tool: 'check_stock', args: {} }, { text: 'baad mein batata hun' });
  return agent(s.model, { check_stock: () => { throw new Error('stock band hai'); } }, 'x') === 'baad mein batata hun' && lastTool(s.seen[1]) === 'Error: stock band hai';
});
check('maxSteps ke baad ruk jao', "Model ko theek maxSteps baar bulao, phir 'Insaan ko do' lautao.", () => {
  const s = script({ tool: 'ping', args: {} });
  return agent(s.model, { ping: () => 'ok' }, 'x', 3) === 'Insaan ko do' && s.seen.length === 3;
});
`,
};

const py = {
  name: 'Python',
  starter: `# model(messages) do mein se ek cheez deta hai:
#   {"tool": "get_price", "args": {"qty": 200}}   -> tool chalao
#   {"text": "Quote taiyaar hai"}                 -> kaam khatam
# tools[naam](**args) se tool chalta hai: get_price(qty=200)
def agent(model, tools, task, max_steps=8):
    messages = [{"role": "user", "content": task}]

    reply = model(messages)
    if "text" in reply:
        return reply["text"]
    return tools[reply["tool"]](**reply["args"])
`,
  solution: `import json

def agent(model, tools, task, max_steps=8):
    messages = [{"role": "user", "content": task}]

    for _ in range(max_steps):
        reply = model(messages)
        if "text" in reply:
            return reply["text"]

        messages.append({"role": "assistant", "content": json.dumps(reply)})

        if reply["tool"] not in tools:
            output = "Tool nahi mila: " + reply["tool"]
        else:
            try:
                output = tools[reply["tool"]](**reply["args"])
            except Exception as error:
                output = f"Error: {error}"
        messages.append({"role": "tool", "content": output})

    return "Insaan ko do"
`,
  tests: `
import copy as _copy

def _script(*replies):
    seen = []
    def model(messages):
        seen.append(_copy.deepcopy(messages))
        return replies[min(len(seen), len(replies)) - 1]
    return model, seen

def _last_tool(seen, i):
    found = [m["content"] for m in (seen[i] if len(seen) > i else []) if m["role"] == "tool"]
    return found[-1] if found else None

def _t1():
    return agent(_script({"text": "Namaste"})[0], {}, "hi") == "Namaste"
check("Seedha jawab ho to wahi lautao", 'reply mein "text" ho to use return karo.', _t1)

def _t2():
    model, seen = _script({"tool": "get_price", "args": {"qty": 200}}, {"text": "Total 56000"})
    answer = agent(model, {"get_price": lambda qty: f"Daam: {qty * 280}"}, "quote do")
    return answer == "Total 56000" and _last_tool(seen, 1) == "Daam: 56000"
check("Tool ka jawab AI ko wapas bhejo", 'messages.append({"role": "tool", "content": output}) karke loop dobara chalao.', _t2)

def _t3():
    model, seen = _script({"tool": "send_email", "args": {}}, {"text": "theek hai"})
    return agent(model, {}, "x") == "theek hai" and _last_tool(seen, 1) == "Tool nahi mila: send_email"
check("Tool hai hi nahi: AI ko batao, crash mat karo", 'Tool ka jawab ye ho: "Tool nahi mila: send_email"', _t3)

def _t4():
    model, seen = _script({"tool": "check_stock", "args": {}}, {"text": "baad mein batata hun"})
    def check_stock():
        raise RuntimeError("stock band hai")
    return agent(model, {"check_stock": check_stock}, "x") == "baad mein batata hun" and _last_tool(seen, 1) == "Error: stock band hai"
check("Tool fail ho: error AI ko padhao", 'try/except lagao. Tool ka jawab ye ho: "Error: stock band hai"', _t4)

def _t5():
    model, seen = _script({"tool": "ping", "args": {}})
    return agent(model, {"ping": lambda: "ok"}, "x", 3) == "Insaan ko do" and len(seen) == 3
check("max_steps ke baad ruk jao", 'Model ko theek max_steps baar bulao, phir "Insaan ko do" lautao.', _t5)
`,
};

export default {
  title: 'The agent loop',
  book: true, // theory: books/ai09.js
  guess: {
    question: 'Code ne stock check kar liya, par nateeja AI ko wapas bhejna bhool gaya. AI ab kya karega?',
    options: ['Agla kadam lega, daam dekhega', 'Phir se stock hi maangega', 'Error dega'],
    right: 1,
    why: 'AI ko pichhla kuch yaad nahi rehta. Use sirf wahi pata hai jo messages mein hai. Neeche chala kar dekho.',
  },
  parts: [
    {
      title: 'Nateeja wapas bhejna',
      problem: 'Wahi AI, wahi tools. Farq sirf ek line ka. (AI yahan nakli hai, taaki result har baar same aaye.)',
      runs: [
        { id: 'forgets', label: 'Nateeja nahi bheja', tone: 'bad' },
        { id: 'remembers', label: 'Nateeja wapas bheja', tone: 'good' },
      ],
      diff: `
  const output = tools[reply.tool](reply.args);
+ messages.push({ role: 'tool', content: output });`,
      why: 'messages hi AI ki yaaddasht hai. Jo usme nahi, woh AI ke liye hua hi nahi.',
    },
    {
      title: 'Rukna kab hai',
      problem: 'Godaam ka system band hai. AI har baar wahi tool dobara maang raha hai.',
      runs: [
        { id: 'noLimit', label: 'Koi limit nahi', tone: 'bad' },
        { id: 'withLimit', label: 'Zyada se zyada 8 step', tone: 'good' },
      ],
      diff: `
- while (true) {
+ for (let step = 0; step < 8; step++) {
    const reply = model(messages);
    ...
  }
+ return 'Insaan ko do';`,
      why: 'Har step ka paisa lagta hai. Limit ke bina ek kharab din bada bill bana sakta hai.',
    },
  ],
  practice: {
    task: 'agent() poora karo. Abhi ye tool ek baar chala kar ruk jata hai. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'AI bolta hai "quote bhej diya", par tool chala hi nahi. AI ki baat par nahi, tool ke record par bharosa karo.',
    'Lambi baatcheet mein har step par saare purane messages dobara jaate hain, to kharcha badhta jata hai.',
    'Step pehle se pata hain to agent mat banao. Seedha code sasta, tez aur test karne mein aasan hai.',
    'Yahan model() turant jawab deta hai. Asli API mein await lagega, aur format har company ka thoda alag hota hai.',
  ],
  interview: [
    ['Agent ka koi asli example batao, aur usme kya galat hua?', 'Klarna: AI ne do-tihaai support chats sambhali, par quality ki shikayat par insaan phir jode. Replit: AI ne live database delete kar diya, jabki mana kiya gaya tha. Dono se seekh: khatarnak kaam code se roko, aur insaan tak ka raasta khula rakho.'],
    ['Agent aur chatbot mein kya farq hai?', 'Chatbot sirf jawab likhta hai. Agent tools maang sakta hai, nateeja dekhta hai aur agla kadam khud chunta hai. Dono mein AI wahi ho sakta hai, farq uske aas-paas ke code ka hai.'],
    ['Agent hamesha ke liye loop mein phas jaye to?', 'Step ki limit, total time aur kharche ki limit. Wahi tool same input ke saath baar-baar aaye to pehle hi rok do. Limit par kaam insaan ko do, chup-chaap fail mat karo.'],
    ['Agent kab NAHI banaoge?', 'Jab kadam pehle se pata hon. Jaise har order par invoice email karna: seedha code. Agent tab jab agla kadam pichhle nateeje par nirbhar kare.'],
    ['Follow-up: 10,000 customers ek saath aayein to?', 'Har baatcheet queue mein job bane, workers use chalayein. messages database mein rakho taaki worker mar jaye to doosra wahin se uthaye. AI API ki rate limit ka bhi dhyan rakho.'],
  ],
  sources: [
    ['Anthropic: Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['ReAct paper (2022): sochna aur tool chalana ek saath', 'https://arxiv.org/abs/2210.03629'],
    ['AutoGPT (2023): kya tha, kahan atka', 'https://en.wikipedia.org/wiki/AutoGPT'],
    ['OpenAI: Function calling (June 2023)', 'https://openai.com/index/function-calling-and-other-api-updates'],
    ['Anthropic: Model Context Protocol (November 2024)', 'https://www.anthropic.com/news/model-context-protocol'],
    ['Klarna: AI support ka daava (Fortune, 2024)', 'https://fortune.com/europe/2024/02/28/klarna-ai-altered-hiring-chatbot-700-full-time-staff-openai/'],
    ['Klarna: insaan phir se hire (Entrepreneur, 2025)', 'https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/491396'],
    ['Klarna CEO ka jawab: AI kam nahi kiya (CMSWire)', 'https://www.cmswire.com/contact-center/klarna-ceo-were-giving-ai-more-customer-service-work-not-less/'],
    ['Replit: database delete (Fortune, 2025)', 'https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/'],
    ['LangChain: State of Agent Engineering (survey, 2026)', 'https://www.langchain.com/state-of-agent-engineering'],
    ['OpenAI aur prompt injection (The Decoder)', 'https://the-decoder.com/openai-admits-prompt-injection-may-never-be-fully-solved-casting-doubt-on-the-agentic-ai-vision/'],
  ],
};
