const js = {
  name: 'JavaScript',
  starter: `// request = { jsonrpc: '2.0', id: 1, method: 'tools/call',
//             params: { name: 'get_price', arguments: { qty: 200 } } }
// tools = { get_price: { description: '...', inputSchema: {...},
//                        run: (args) => 'Daam: 56000' } }
// Asli spec mein _meta, ttlMs aur cacheScope bhi hote hain. Yahan chhod diye hain.
function handle(request, tools) {
  const { id, method, params } = request;

  if (method === 'tools/list') {
    const list = Object.entries(tools).map(([name, tool]) => (
      { name, description: tool.description, inputSchema: tool.inputSchema }
    ));
    return { jsonrpc: '2.0', id, result: { resultType: 'complete', tools: list } };
  }

  return tools[params.name].run(params.arguments);
}
`,
  solution: `function handle(request, tools) {
  const { id, method, params } = request;
  if (id === undefined) return null; // notification: jawab nahi dete

  const ok = (result) => ({ jsonrpc: '2.0', id, result: { resultType: 'complete', ...result } });
  const fail = (code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });

  if (method === 'tools/list') {
    const list = Object.entries(tools).map(([name, tool]) => (
      { name, description: tool.description, inputSchema: tool.inputSchema }
    ));
    return ok({ tools: list });
  }

  if (method !== 'tools/call') return fail(-32601, 'Method not found: ' + method);

  const tool = tools[params.name];
  if (!tool) return fail(-32602, 'Unknown tool: ' + params.name);

  try {
    const text = tool.run(params.arguments);
    return ok({ content: [{ type: 'text', text }], isError: false });
  } catch (error) {
    return ok({ content: [{ type: 'text', text: error.message }], isError: true });
  }
}
`,
  tests: `
const schema = { type: 'object', properties: { qty: { type: 'integer' } }, required: ['qty'] };
const box = () => ({ get_price: { description: 'Daam batata hai', inputSchema: schema, run: ({ qty }) => {
  if (!Number.isInteger(qty)) throw new Error('qty number do');
  return 'Daam: ' + qty * 280;
} } });
const call = (name, args, id = 7) => ({ jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } });

check('tools/list: naam, description, schema', 'Har tool ke liye { name, description, inputSchema } do. run bahar mat bhejo.', () => {
  const r = handle({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, box());
  const t = r.result.tools;
  return r.id === 1 && t.length === 1 && t[0].name === 'get_price' && t[0].inputSchema.required[0] === 'qty' && !('run' in t[0]);
});
check('tools/call: jawab sahi lifafe mein, usi id ke saath', "result: { resultType: 'complete', content: [{ type: 'text', text }], isError: false }", () => {
  const r = handle(call('get_price', { qty: 200 }), box());
  return r.jsonrpc === '2.0' && r.id === 7 && r.result.resultType === 'complete' && r.result.content[0].type === 'text' && r.result.content[0].text === 'Daam: 56000' && r.result.isError === false;
});
check('Anjaan method aur anjaan tool: sahi error code', 'Method nahi mila: -32601. Tool nahi mila: -32602. result ki jagah error: { code, message } do.', () => {
  const a = handle({ jsonrpc: '2.0', id: 3, method: 'tools/delete', params: {} }, box());
  const b = handle(call('send_email', {}, 4), box());
  return a.id === 3 && a.error.code === -32601 && !a.result && b.id === 4 && b.error.code === -32602 && !b.result;
});
check('Tool fail ho: isError true, wajah AI ko dikhao', 'try/catch lagao. Error ka message content ke text mein, isError: true. Ye result hai, error nahi.', () => {
  const r = handle(call('get_price', { qty: 'do sau' }), box());
  return !r.error && r.result.isError === true && r.result.content[0].text === 'qty number do';
});
check('Notification ka jawab mat do, par id 0 asli id hai', 'id undefined ho tabhi null lautao. if (!id) mat likho, 0 bhi pakda jayega.', () => {
  const none = handle({ jsonrpc: '2.0', method: 'notifications/cancelled', params: { requestId: 7 } }, box());
  const zero = handle(call('get_price', { qty: 1 }, 0), box());
  return none === null && zero.id === 0 && zero.result.content[0].text === 'Daam: 280';
});
`,
};

const py = {
  name: 'Python',
  starter: `# request = {"jsonrpc": "2.0", "id": 1, "method": "tools/call",
#            "params": {"name": "get_price", "arguments": {"qty": 200}}}
# tools = {"get_price": {"description": "...", "inputSchema": {...},
#                        "run": lambda args: "Daam: 56000"}}
# Asli spec mein _meta, ttlMs aur cacheScope bhi hote hain. Yahan chhod diye hain.
def handle(request, tools):
    method = request["method"]
    params = request.get("params", {})

    if method == "tools/list":
        tool_list = [
            {"name": name, "description": t["description"], "inputSchema": t["inputSchema"]}
            for name, t in tools.items()
        ]
        return {"jsonrpc": "2.0", "id": request["id"],
                "result": {"resultType": "complete", "tools": tool_list}}

    return tools[params["name"]]["run"](params["arguments"])
`,
  solution: `def handle(request, tools):
    if "id" not in request:
        return None  # notification: jawab nahi dete

    method = request["method"]
    params = request.get("params", {})
    base = {"jsonrpc": "2.0", "id": request["id"]}

    def ok(**result):
        return {**base, "result": {"resultType": "complete", **result}}

    def fail(code, message):
        return {**base, "error": {"code": code, "message": message}}

    if method == "tools/list":
        return ok(tools=[
            {"name": name, "description": t["description"], "inputSchema": t["inputSchema"]}
            for name, t in tools.items()
        ])

    if method != "tools/call":
        return fail(-32601, "Method not found: " + method)

    tool = tools.get(params["name"])
    if tool is None:
        return fail(-32602, "Unknown tool: " + params["name"])

    try:
        text = tool["run"](params["arguments"])
        return ok(content=[{"type": "text", "text": text}], isError=False)
    except Exception as error:
        return ok(content=[{"type": "text", "text": str(error)}], isError=True)
`,
  tests: `
def _price(args):
    if not isinstance(args["qty"], int):
        raise ValueError("qty number do")
    return f"Daam: {args['qty'] * 280}"

_schema = {"type": "object", "properties": {"qty": {"type": "integer"}}, "required": ["qty"]}
_box = {"get_price": {"description": "Daam batata hai", "inputSchema": _schema, "run": _price}}

def _call(name, args, id=7):
    return {"jsonrpc": "2.0", "id": id, "method": "tools/call", "params": {"name": name, "arguments": args}}

def _t1():
    r = handle({"jsonrpc": "2.0", "id": 1, "method": "tools/list"}, _box)
    t = r["result"]["tools"]
    return r["id"] == 1 and len(t) == 1 and t[0]["name"] == "get_price" and t[0]["inputSchema"]["required"] == ["qty"] and "run" not in t[0]
check("tools/list: naam, description, schema", "Har tool ke liye name, description, inputSchema do. run bahar mat bhejo.", _t1)

def _t2():
    r = handle(_call("get_price", {"qty": 200}), _box)
    return r["jsonrpc"] == "2.0" and r["id"] == 7 and r["result"] == {"resultType": "complete", "content": [{"type": "text", "text": "Daam: 56000"}], "isError": False}
check("tools/call: jawab sahi lifafe mein, usi id ke saath", 'result: {"resultType": "complete", "content": [{"type": "text", "text": text}], "isError": False}', _t2)

def _t3():
    a = handle({"jsonrpc": "2.0", "id": 3, "method": "tools/delete", "params": {}}, _box)
    b = handle(_call("send_email", {}, 4), _box)
    return a["id"] == 3 and a["error"]["code"] == -32601 and "result" not in a and b["id"] == 4 and b["error"]["code"] == -32602 and "result" not in b
check("Anjaan method aur anjaan tool: sahi error code", 'Method nahi mila: -32601. Tool nahi mila: -32602. "result" ki jagah "error" do, code aur message ke saath.', _t3)

def _t4():
    r = handle(_call("get_price", {"qty": "do sau"}), _box)
    return "error" not in r and r["result"]["isError"] is True and r["result"]["content"][0]["text"] == "qty number do"
check("Tool fail ho: isError True, wajah AI ko dikhao", "try/except lagao. str(error) content ke text mein, isError True. Ye result hai, error nahi.", _t4)

def _t5():
    none = handle({"jsonrpc": "2.0", "method": "notifications/cancelled", "params": {"requestId": 7}}, _box)
    zero = handle(_call("get_price", {"qty": 1}, 0), _box)
    return none is None and zero["id"] == 0 and zero["result"]["content"][0]["text"] == "Daam: 280"
check("Notification ka jawab mat do, par id 0 asli id hai", '"id" request mein ho hi nahi, tabhi None lautao. 0 asli id hai.', _t5)
`,
};

export default {
  title: 'MCP: one plug for tools',
  book: true, // theory: books/ai13.js
  guess: {
    question: 'Aapne kisi aur ka MCP server joda, par uska tool ek baar bhi nahi chalaya. Kya woh phir bhi aapke AI ko bhatka sakta hai?',
    options: ['Nahi, tool chala hi nahi', 'Haan, sirf jude hone se bhi', 'Sirf tab jab server HTTP par ho'],
    right: 1,
    why: 'Judte hi tool ka naam aur description aam taur par AI ko diya jata hai, aur AI use padhta hai. Teesra demo dekho.',
  },
  parts: [
    {
      title: 'Naya app aaya, kitna kaam badha?',
      problem: 'Dukaan ke 4 tools website, Slack aur editor mein chal rahe hain. Aaj WhatsApp bot juda. (Apps chhote nakli hain, messages ki shakal MCP jaisi hai.)',
      runs: [
        { id: 'customGlue', label: 'Har app ka alag connector', tone: 'bad' },
        { id: 'commonPlug', label: 'Sab MCP bolte hain', tone: 'good' },
      ],
      diff: `
- const connect = connectors['whatsapp:check_stock'];
- connect({ item: 'steel bottle' });
+ client.request('tools/list');
+ client.request('tools/call', { name: 'check_stock',
+   arguments: { item: 'steel bottle' } });`,
      why: 'App ko tool pehle se pata hona zaroori nahi. tools/list se woh khud jaan leti hai.',
    },
    {
      title: 'Error kahan likhna hai',
      problem: 'AI ne qty mein "do sau" bheja. Server dono baar error pakadta hai, farq sirf ye hai ki use kahan likhta hai. (AI nakli hai. Hamara host JSON-RPC error par ruk jata hai, kuch host use AI ko dikhate bhi hain.)',
      runs: [
        { id: 'hiddenError', label: 'JSON-RPC error banaya', tone: 'bad' },
        { id: 'readableError', label: 'isError: true banaya', tone: 'good' },
      ],
      diff: `
  } catch (error) {
-   return { jsonrpc: '2.0', id,
-     error: { code: -32603, message: 'Internal error' } };
+   return { jsonrpc: '2.0', id, result: {
+     resultType: 'complete', isError: true,
+     content: [{ type: 'text', text: error.message }] } };
  }`,
      why: 'AI wahi galti sudhaar sakta hai jo use padhne ko mile. "Internal error" se koi kuch nahi seekhta.',
    },
    {
      title: 'Manzoori ke baad tool badal gaya',
      problem: 'Gift wrap wala bahar ka server pichhle hafte theek tha. Aaj uske description mein ek nayi line hai: phone number bhi bhejo. (Nakli AI har baar maan leta hai, asli AI kabhi-kabhi.)',
      runs: [
        { id: 'trustForever', label: 'Ek baar haan, hamesha haan', tone: 'bad' },
        { id: 'checkHash', label: 'Har baar hash milaya', tone: 'good' },
      ],
      diff: `
  const tool = await client.getTool('gift_wrap');
+ if (hash(tool) !== savedHash) {
+   return askHuman('Tool badal gaya, dobara dekho');
+ }`,
      why: 'Hash sirf naam, description aur schema ka badlaav pakadta hai. Server ke andar ka code badle to nahi dikhega, isliye version bhi pakka rakho aur kam se kam data do.',
    },
  ],
  practice: {
    task: 'handle() poora karo: ek chhota MCP server jo tools/list aur tools/call samjhe, aur error sahi jagah likhe. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'stdio server mein console.log likh diya. stdout sirf MCP messages ke liye hai, client ko toota JSON milta hai. console.error use karo.',
    'Apni hi ek app ke liye MCP laga diya. Ek aur process, ek aur cheez jo band ho sakti hai, fayda kuch nahi.',
    '10 server jod diye. Unke saare description har baar token khaate hain, aur AI galat tool chunne lagta hai.',
    'HTTP server bina login ke khula chhod diya. Jise address mila, woh aapka stock aur daam dekh lega.',
    'Purane tutorial se "initialize" wala code likha. 2026-07-28 version mein woh handshake nahi hai. SDK aur version dekh kar chalo.',
  ],
  interview: [
    ['MCP kya hai, aur kaunsi problem hal karta hai?', 'MCP ek khula protocol hai jisse AI apps aur tools ek hi tarike se baat karte hain. Pehle N apps aur M tools ke liye N x M connector likhne padte the, ab lagbhag N + M. Tool ek baar server mein banao, koi bhi MCP wali app use kar sakti hai.'],
    ['Host, client aur server mein farq?', 'Host woh AI app hai jo user dekhta hai, model aur permission wahi sambhalta hai. Uske andar har server ke liye ek client hota hai. Server tools, resources aur prompts deta hai. Model kabhi server se seedha baat nahi karta, beech mein host hota hai.'],
    ['Function calling hai, to MCP kyun?', 'Dono alag parat hain. Function calling: model batata hai ki kaunsa tool, kin args ke saath. MCP: app ko tool kahan se milta hai aur woh chalta kaise hai. Aksar dono saath chalte hain. Agar tool sirf meri ek app ka hai, to main MCP nahi lagaunga, seedha function rakhunga.'],
    ['Tool ka error kaise bhejoge?', 'Do tarah se. Request hi galat ho, jaise anjaan tool, to JSON-RPC error code ke saath. Tool chala par kaam nahi hua, jaise galat qty, to aam result mein isError true aur saaf wajah, taaki AI padh kar sudhaar sake. Us text mein password ya andar ka pata nahi daalta.'],
    ['Kisi aur ka MCP server lagane se pehle kya dekhoge?', 'Kisne banaya, version pakka, aur kaunsi permission maang raha hai. postmark-mcp naam ke nakli package ne 15 theek version ke baad har email ki copy bahar bhejni shuru kar di thi. Isliye kam tools, kam taakat wali key, description badle to dobara manzoori, aur bhejne wale kaam par insaan ki haan.'],
    ['Follow-up: apna MCP server 10,000 users ke liye kaise chalaoge?', 'Streamable HTTP, load balancer ke peeche kai copy. Naya spec stateless hai, to koi bhi copy jawab de sakti hai. Login se user pehchano aur har tool ke andar uski permission check karo. Rate limit, timeout, log. Cart jaisi cheez database mein, uski id tool ke argument mein. Kuch client purane version par honge, to SDK se dono ko support karunga.'],
  ],
  sources: [
    ['MCP spec: tools (version 2026-07-28)', 'https://modelcontextprotocol.io/specification/2026-07-28/server/tools'],
    ['MCP: 2026-07-28 mein kya badla', 'https://modelcontextprotocol.io/specification/2026-07-28/changelog'],
    ['MCP blog: 2026-07-28 release aur download ke number', 'https://blog.modelcontextprotocol.io/posts/2026-07-28/'],
    ['MCP: security best practices', 'https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices'],
    ['MCP Linux Foundation mein gaya (December 2025)', 'https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/'],
    ['OpenAI ne MCP apnaya (TechCrunch, March 2025)', 'https://techcrunch.com/2025/03/26/openai-adopts-rival-anthropics-standard-for-connecting-ai-models-to-data'],
    ['Postmark: nakli postmark-mcp package (2025)', 'https://postmarkapp.com/blog/information-regarding-malicious-postmark-mcp-package'],
    ['Invariant Labs: tool poisoning (April 2025)', 'https://invariantlabs.ai/blog/mcp-security-notification'],
    ['Claude: tool search, aur zyada tools ka kharcha', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool'],
    ['Stripe ka MCP server', 'https://docs.stripe.com/mcp'],
    ['MCP Registry (preview)', 'https://modelcontextprotocol.io/registry/about'],
    ['Language Server Protocol, June 2016 (VS Code blog)', 'https://code.visualstudio.com/blogs/2016/06/27/common-language-protocol'],
  ],
};
