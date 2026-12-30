const js = {
  name: 'JavaScript',
  starter: `// const feed = createParser();
// feed('data: {"text":"200 "}\\n\\n')  ->  [{ text: '200 ' }]
// feed() har chunk par chalta hai, aur us waqt tak POORE hue event lautata hai.
// Event khaali line (\\n\\n) par poora hota hai.
function createParser() {
  return function feed(chunk) {
    const data = chunk.split('data: ')[1];
    return [JSON.parse(data)];
  };
}
`,
  solution: `function createParser() {
  let buffer = '';

  return function feed(chunk) {
    buffer += chunk;
    const parts = buffer.split('\\n\\n');
    buffer = parts.pop(); // adha event, agle chunk ke liye

    const events = [];
    for (const part of parts) {
      const data = part
        .split('\\n')
        .filter((line) => line.startsWith('data:'))
        .map((line) => line.slice(5))
        .join('\\n');
      if (data) events.push(JSON.parse(data));
    }
    return events;
  };
}
`,
  tests: `
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sse = (x) => 'data: ' + JSON.stringify(x) + '\\n\\n';

check('Ek chunk mein ek poora event', "[{ text: '200 ' }] lautao.", () => same(createParser()(sse({ text: '200 ' })), [{ text: '200 ' }]));
check('Ek chunk mein do event', "chunk ko '\\\\n\\\\n' par todo, aur har hisse se ek event banao.", () => same(createParser()(sse({ text: '200 ' }) + sse({ text: 'bottle' })), [{ text: '200 ' }, { text: 'bottle' }]));
check('Event do chunk mein kata', "feed ke bahar let buffer = '' rakho. split ke baad aakhri hissa adha hai: buffer = parts.pop(). Adhe par [] lautao.", () => {
  const feed = createParser();
  return same(feed('data: {"text":"200 st'), []) && same(feed('eel"}\\n\\ndata: {"te'), [{ text: '200 steel' }]) && same(feed('xt":"!"}\\n\\n'), [{ text: '!' }]);
});
check('Ek-ek akshar aaye, do parser ek saath', 'Naya chunk pehle buffer mein jodo, phir todo. buffer createParser ke andar ho, taaki har chat ka apna ho.', () => {
  const a = createParser(), b = createParser();
  const got = [], other = [];
  for (const letter of sse({ text: 'Rs 56,000' }) + sse({ done: true })) { got.push(...a(letter)); other.push(...b(letter)); }
  return same(got, [{ text: 'Rs 56,000' }, { done: true }]) && same(other, got);
});
check('Ping, event naam aur do line ka data', "Har event ko line mein todo. Sirf 'data:' wali line lo, unhe '\\\\n' se jodo. Data hi na ho (jaise ': ping') to event chhod do.", () =>
  same(createParser()(': ping\\n\\nevent: text\\ndata: {"text":\\ndata: "ok"}\\n\\n'), [{ text: 'ok' }]));
`,
};

const py = {
  name: 'Python',
  starter: `import json

# feed = create_parser()
# feed('data: {"text":"200 "}\\n\\n')  ->  [{"text": "200 "}]
# feed() har chunk par chalta hai, aur us waqt tak POORE hue event lautata hai.
# Event khaali line (\\n\\n) par poora hota hai.
# Bahar ka variable badalna ho to feed ke andar "nonlocal buffer" likho.
def create_parser():
    def feed(chunk):
        data = chunk.split("data: ")[1]
        return [json.loads(data)]

    return feed
`,
  solution: `import json

def create_parser():
    buffer = ""

    def feed(chunk):
        nonlocal buffer
        buffer += chunk
        *parts, buffer = buffer.split("\\n\\n")  # aakhri hissa adha hai

        events = []
        for part in parts:
            data = "\\n".join(
                line[5:] for line in part.split("\\n") if line.startswith("data:")
            )
            if data:
                events.append(json.loads(data))
        return events

    return feed
`,
  tests: `
import json as _json

def _sse(x):
    return "data: " + _json.dumps(x) + "\\n\\n"

check("Ek chunk mein ek poora event", '[{"text": "200 "}] lautao.', lambda: create_parser()(_sse({"text": "200 "})) == [{"text": "200 "}])

check("Ek chunk mein do event", 'chunk ko "\\\\n\\\\n" par todo, aur har hisse se ek event banao.', lambda: create_parser()(_sse({"text": "200 "}) + _sse({"text": "bottle"})) == [{"text": "200 "}, {"text": "bottle"}])

def _t3():
    feed = create_parser()
    return feed('data: {"text":"200 st') == [] and feed('eel"}\\n\\ndata: {"te') == [{"text": "200 steel"}] and feed('xt":"!"}\\n\\n') == [{"text": "!"}]
check("Event do chunk mein kata", 'feed ke bahar buffer = "" rakho, andar nonlocal buffer. split ke baad aakhri hissa adha hai: buffer = parts.pop(). Adhe par [] lautao.', _t3)

def _t4():
    a, b = create_parser(), create_parser()
    got, other = [], []
    for letter in _sse({"text": "Rs 56,000"}) + _sse({"done": True}):
        got += a(letter)
        other += b(letter)
    return got == [{"text": "Rs 56,000"}, {"done": True}] and other == got
check("Ek-ek akshar aaye, do parser ek saath", "Naya chunk pehle buffer mein jodo, phir todo. buffer create_parser ke andar ho, taaki har chat ka apna ho.", _t4)

def _t5():
    return create_parser()(': ping\\n\\nevent: text\\ndata: {"text":\\ndata: "ok"}\\n\\n') == [{"text": "ok"}]
check("Ping, event naam aur do line ka data", 'Har event ko line mein todo. Sirf "data:" wali line lo, unhe "\\\\n" se jodo. Data hi na ho (jaise ": ping") to event chhod do.', _t5)
`,
};

export default {
  title: 'Streaming answers',
  book: true, // theory: books/ai03.js
  guess: {
    question: 'AI ka jawab 9 second mein aata hai. Streaming laga di. Ab poora jawab kitni der mein khatam hoga?',
    options: ['Lagbhag 1 second', 'Lagbhag aadhe time mein', 'Lagbhag 9 second hi'],
    right: 2,
    why: 'AI usi speed se likhta hai. Badla sirf ye ki pehla shabd jaldi dikhta hai, aur customer ko lagta hai kaam chal raha hai. Neeche chala kar dekho.',
  },
  parts: [
    {
      title: 'Pehla shabd kab dikha',
      problem: 'Wahi jawab, wahi speed. (AI yahan nakli hai, har 45 ms mein ek tukda deta hai. Time sach mein naapa jata hai, par asli AI second leta hai.)',
      runs: [
        { id: 'waitAll', label: 'Poora hone do, phir dikhao', tone: 'bad' },
        { id: 'streamIt', label: 'Jaise bane, dikhao', tone: 'good' },
      ],
      diff: `
- const answer = await askAll(message);
- setText(answer);
+ for await (const piece of askStream(message)) {
+   setText((old) => old + piece);
+ }`,
      why: 'Neeche wala bar dono mein lagbhag same hai. Sirf upar wala badla. Customer upar wala mehsoos karta hai.',
    },
    {
      title: 'Chunk event nahi hai',
      problem: 'Server ne 11 event bheje. Network ne unhe har 40 byte par kaat diya, event ke beech mein bhi. (Network ka katna nakli hai, parser asli chalta hai.)',
      runs: [
        { id: 'naiveChunks', label: 'Har chunk ko poora maana', tone: 'bad' },
        { id: 'bufferChunks', label: 'Adha tukda buffer mein', tone: 'good' },
      ],
      diff: `
- const text = new TextDecoder().decode(chunk);
- for (const part of text.split('\\n\\n')) show(part);
+ buffer += decoder.decode(chunk, { stream: true });
+ const parts = buffer.split('\\n\\n');
+ buffer = parts.pop();
+ for (const part of parts) show(part);`,
      why: 'Beech ke shabd chup-chaap gayab ho gaye. Laptop par chunk aksar poore aate hain, isliye ye bug live jaakar dikhta hai. decoder loop ke bahar ek hi baar banao, taaki kata hua akshar bhi jud jaye.',
    },
    {
      title: 'Ruk gaya, ya poora hua?',
      problem: 'Quote ke daam ke beech mein connection toota. Koi error nahi aaya, bas data aana band ho gaya.',
      runs: [
        { id: 'dropBlind', label: 'Ruka matlab poora', tone: 'bad' },
        { id: 'dropChecked', label: 'done event dhundha', tone: 'good' },
      ],
      diff: `
  for await (const event of events) {
    if (event.text) setText((old) => old + event.text);
+   if (event.done) finished = true;
  }
- save(text);
+ if (finished) save(text);
+ else showRetry();`,
      why: 'Lesson 1 mein adha jawab stop_reason se pakda tha. Yahan stop_reason aaya hi nahi. Aakhri event ka na aana hi ishaara hai.',
    },
  ],
  practice: {
    task: 'createParser() poora karo: SSE ke tukde aayein, poore event niklein. Abhi ye maan kar chalta hai ki har chunk mein theek ek event hai. 5 check pass karane hain. Ek bhasha mein kar lo, phir doosri mein bina dekhe likho.',
    languages: { js, py },
  },
  fails: [
    'nginx jawab jama kar raha hai, to live par sab ek saath aata hai. X-Accel-Buffering: no bhejo aur curl -N se jaancho.',
    'Stop dabaya, par sirf browser ki request ruki. Server AI se likhwata raha aur bill chalta raha.',
    'Har stream ek PHP-FPM worker pakad kar rakhti hai. 20 worker aur 20 chat, to baaki website ruk jaati hai.',
    'Har token par poora Markdown dobara render. Lambe jawab par page atakne lagta hai. 50-100 ms ka jama karke ek baar dikhao.',
    'Practice ka parser sirf \\n samajhta hai aur chunk text maanta hai. SSE ke niyam \\r\\n bhi allow karte hain, aur asli chunk byte hote hain. Live mein SDK ya achhi library use karo.',
  ],
  interview: [
    ['Streaming se kya fayda, jab total time wahi hai?', 'Pehla shabd jaldi dikhta hai, to user ko pata chalta hai kaam chal raha hai, aur woh padhna shuru kar deta hai. Galat lage to beech mein rok bhi sakta hai. Main TTFT aur total time alag-alag naapta hun, kyunki dono ka hal alag hai.'],
    ['SSE ya WebSocket, kya chunoge?', 'AI chat ke liye SSE. Sawaal ek POST hai, jawab sirf server se browser aata hai. Aam HTTP hai, to login aur proxy waise hi chalte hain. WebSocket tab jab dono taraf lagataar baat ho, jaise voice ya live editing.'],
    ['Local par stream chal rahi hai, live par sab ek saath aata hai. Kyun?', 'Beech mein koi buffer kar raha hai: PHP ka output buffer, nginx, gzip ya CDN. curl -N se har parat ko alag jaanchunga: seedha app, phir nginx, phir public URL. Fix aksar flush() aur X-Accel-Buffering: no hota hai.'],
    ['Stream beech mein toot jaye to?', 'Pehle pehchanna: aakhri done event nahi mila to jawab adhura hai, use poora maan kar save nahi karunga. User ko saaf bata kar Dobara button dunga. Jawab minuton lambe hon to AI ka kaam alag worker mein, tukde Redis mein, taaki browser wapas aakar wahin se jude.'],
    ['User ne Stop dabaya. Poora raasta batao.', 'Browser AbortController se fetch rokta hai. Mera server disconnect dekhta hai aur AI wali stream bhi abort karta hai, kyunki woh alag connection hai. Phir jitna text bana woh "adhura" nishaan ke saath save, aur jitna kharcha pata hai utna log.'],
    ['Follow-up: jawab dikhane se pehle jaanchna zaroori ho to?', 'Tab poori streaming nahi. Main jawab ko hisson mein baantunga: samjhane wala text stream ho, par daam aur total mera code database se nikaal kar jaanch ke baad ek saath dikhaye. Thoda intezaar badhega, par galat daam dikhane se sasta hai.'],
  ],
  sources: [
    ['Claude: streaming ke event aur error recovery', 'https://platform.claude.com/docs/en/build-with-claude/streaming'],
    ['Claude: TypeScript SDK, stream rokna aur timeout', 'https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript'],
    ['SSE ke niyam (WHATWG HTML standard)', 'https://html.spec.whatwg.org/multipage/server-sent-events.html'],
    ['Laravel 12: streamed responses', 'https://laravel.com/docs/12.x/responses#streamed-responses'],
    ['nginx: proxy_buffering aur X-Accel-Buffering', 'https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_buffering'],
    ['PHP: connection toota ya nahi', 'https://www.php.net/manual/en/features.connection-handling.php'],
    ['Nielsen Norman Group: 0.1, 1 aur 10 second', 'https://www.nngroup.com/articles/response-times-3-important-limits/'],
    ['Stardrift: resume hone wali stream (December 2025)', 'https://stardrift.ai/blog/streaming-resumptions'],
  ],
};
