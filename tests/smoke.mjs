import { spawn } from "node:child_process"; import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const shell = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright")).find((d) => d.startsWith("chromium_headless_shell"));
const bin = path.join(os.homedir(), ".cache/ms-playwright", shell, "chrome-linux", "headless_shell");
const url = "file://" + path.resolve("index.html"); let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", n); };
for (const width of [1280, 390]) {
  const port = width === 1280 ? 9985 : 9986;
  const chrome = spawn(bin, ["--headless", "--no-sandbox", "--disable-gpu", `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
  try {
    let targets; for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await new Promise((r) => setTimeout(r, 200)); } }
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl); await new Promise((r) => ws.onopen = r);
    let id = 0; const pending = new Map(), errors = [], net = [];
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
      if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
      if (m.method === "Network.requestWillBeSent" && /^https?:/.test(m.params.request.url)) net.push(m.params.request.url); };
    const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
    await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
    await send("Page.navigate", { url }); await new Promise((r) => setTimeout(r, 700));
    const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true }); return r.result?.result?.value; };
    await ev(`localStorage.clear();location.reload()`); await new Promise((r) => setTimeout(r, 500));
    check(`${width} title`, await ev(`document.title.includes("Satin BD")`));
    check(`${width} 6 tabs`, await ev(`document.querySelectorAll("#tabs button").length===6`));
    check(`${width} bangla visible`, await ev(`document.body.textContent.includes("সাটিন")`));
    check(`${width} 8 fact cards`, await ev(`document.querySelectorAll("#facts .card").length===8`));
    check(`${width} weave-not-fibre fact`, await ev(`document.getElementById("facts").textContent.includes("not a fibre")`));
    check(`${width} no overflow`, await ev(`document.documentElement.scrollWidth<=${width}+1`));
    await ev(`document.querySelector('[data-tab="types"]').click()`);
    check(`${width} types 8 cards`, await ev(`document.querySelectorAll("#types .card").length===8`));
    await ev(`document.getElementById("typeSearch").value="sateen";document.getElementById("typeSearch").dispatchEvent(new Event("input"))`);
    check(`${width} search filters`, await ev(`document.querySelectorAll("#types .card").length>=1&&document.querySelectorAll("#types .card").length<8`));
    await ev(`document.querySelector('[data-tab="planner"]').click();document.getElementById("planForm").requestSubmit()`);
    check(`${width} planner 22.50 kg`, await ev(`document.getElementById("planOut").textContent.includes("22.50 kg")`));
    await ev(`document.querySelector('[data-tab="weave"]').click();document.getElementById("weaveForm").requestSubmit()`);
    check(`${width} weave float 4 / 80`, await ev(`document.getElementById("weaveOut").textContent.includes("80.0%")`));
    await ev(`document.querySelector('[data-tab="log"]').click();
      document.getElementById("logDate").value="2026-12-29";document.getElementById("logMetres").value="10";
      document.getElementById("logForm").requestSubmit()`);
    check(`${width} log saved`, await ev(`document.getElementById("logList").textContent.includes("10.00")`));
    await ev(`document.getElementById("langToggle").click()`);
    check(`${width} bangla toggle`, await ev(`document.getElementById("tagline").textContent.includes("বুনন")`));
    check(`${width} no overflow bn`, await ev(`document.documentElement.scrollWidth<=${width}+1`));
    await ev(`document.querySelector('[data-tab="quiz"]').click()`);
    check(`${width} quiz renders`, await ev(`document.querySelectorAll(".quizOpt").length===3`));
    check(`${width} no page errors`, errors.length === 0);
    check(`${width} no network`, net.length === 0);
    ws.close();
  } finally { chrome.kill(); }
}
console.log(pass + "/" + (pass + fail) + " smoke passed");
process.exit(fail ? 1 : 0);
