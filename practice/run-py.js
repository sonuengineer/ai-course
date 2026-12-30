// Python bhi browser ke andar hi chalta hai (Pyodide). Pehli baar internet se download hota hai.
import { loadPyodide } from 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs';

const python = await loadPyodide({
  stdout: (text) => postMessage({ type: 'log', text }),
  stderr: (text) => postMessage({ type: 'log', text }),
});

const RUN = `
import json as _json

def _run(code, tests, send):
    def check(name, hint, test):
        ok, error = False, ""
        try:
            ok = test() is True
        except Exception as e:
            error = f"{type(e).__name__}: {e}"
        send(_json.dumps({"type": "check", "name": name, "hint": hint, "ok": ok, "error": error}))
    space = {"check": check, "__name__": "practice"}
    try:
        exec(compile(code, "aapka code", "exec"), space)
        exec(compile(tests, "tests", "exec"), space)
    except Exception as e:
        send(_json.dumps({"type": "error", "text": f"{type(e).__name__}: {e}"}))
_run
`;
const run = python.runPython(RUN);

onmessage = ({ data }) => {
  run(data.code, data.tests, (text) => postMessage(JSON.parse(text)));
  postMessage({ type: 'done' });
};
postMessage({ type: 'ready' });
