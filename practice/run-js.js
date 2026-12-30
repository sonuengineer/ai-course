// Aapka JavaScript yahan alag worker mein chalta hai, taaki loop atke to page na atke.
postMessage({ type: 'ready' });

onmessage = ({ data }) => {
  console.log = (...items) => postMessage({ type: 'log', text: items.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' ') });
  const check = (name, hint, test) => {
    let ok = false;
    let error = '';
    try { ok = test() === true; } catch (e) { error = String(e); }
    postMessage({ type: 'check', name, hint, ok, error });
  };
  try {
    new Function(data.code); // pehle sirf aapka code padho, taaki syntax error usi ka dikhe
    new Function('check', `${data.code}\n${data.tests}`)(check);
  } catch (e) {
    postMessage({ type: 'error', text: String(e) });
  }
  postMessage({ type: 'done' });
};
