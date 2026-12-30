const C = require("../js/core.js");
let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", n); };
const near = (a, b, e = 1e-9) => Math.abs(a - b) <= e;

check("8 facts", C.FACTS.length === 8);
check("facts bilingual + sourced", C.FACTS.every(f => f.en.t && f.bn.t && f.en.b && f.bn.b && f.src));
check("fact ids unique", new Set(C.FACTS.map(f => f.id)).size === 8);
check("8 types", C.TYPES.length === 8);
check("types bilingual", C.TYPES.every(x => x.en.n && x.bn.n && x.en.d && x.bn.d));
check("type kinds valid", C.TYPES.every(x => ["fibre","weave"].includes(x.kind)));
check("8 quiz", C.QUIZ.length === 8);
check("quiz answers in range both langs", C.QUIZ.every(q => q.en.o.length === 3 && q.bn.o.length === 3 && q.en.a >= 0 && q.en.a < 3 && q.en.a === q.bn.a));

let p = C.planFabric(100, 1.5, 1.5, 100, null);
check("planner total metres 150", near(p.totalMetres, 150));
check("planner area 225", near(p.areaM2, 225));
check("planner weight 22.5kg", near(p.weightKg, 22.5));
check("planner kg/piece 0.225", near(p.kgPerPiece, 0.225));
check("planner no cost without price", p.cost === undefined);
p = C.planFabric(100, 1.5, 1.5, 100, 200);
check("planner cost 30000", near(p.cost, 30000));
check("planner cost/piece 300", near(p.costPerPiece, 300));
check("planner rejects 0 pieces", C.planFabric(0, 1.5, 1.5, 100).error === "pieces");
check("planner rejects fractional pieces", C.planFabric(2.5, 1.5, 1.5, 100).error === "pieces");
check("planner rejects negative metres", !!C.planFabric(10, -1, 1.5, 100).error);
check("planner rejects zero width", !!C.planFabric(10, 1, 0, 100).error);
check("planner rejects huge GSM", !!C.planFabric(10, 1, 1.5, 5000).error);
check("planner rejects negative price", !!C.planFabric(10, 1, 1.5, 100, -5).error);
check("planner NaN rejected", !!C.planFabric(NaN, 1, 1.5, 100).error);

let m = C.floatModel(5);
check("5-harness float 4", m.floatLen === 4);
check("5-harness face share 80%", near(m.faceSharePct, 80));
check("4-harness float 3 / 75%", C.floatModel(4).floatLen === 3 && near(C.floatModel(4).faceSharePct, 75));
check("8-harness float 7 / 87.5%", C.floatModel(8).floatLen === 7 && near(C.floatModel(8).faceSharePct, 87.5));
check("harness 6 rejected", !!C.floatModel(6).error);
check("sheen deepens with harness", C.floatModel(8).sheen === "deep" && C.floatModel(4).sheen === "soft");
check("100 GSM in oz", near(C.gsmToOzPerYd2(100).oz, 100 / 33.9057));
check("oz roundtrip", near(C.ozToGsm(C.gsmToOzPerYd2(150).oz).gsm, 150, 1e-6));
check("gsm 0 rejected", !!C.gsmToOzPerYd2(0).error);

const today = "2026-12-29";
check("valid log entry", C.validateLogEntry({date: today, kind: "buy", metres: 10}, today) === null);
check("future log rejected", C.validateLogEntry({date: "2026-12-30", kind: "buy", metres: 10}, today) === "future");
check("bad kind rejected", C.validateLogEntry({date: today, kind: "sell", metres: 10}, today) === "kind");
check("zero metres rejected", C.validateLogEntry({date: today, kind: "buy", metres: 0}, today) === "metres");
check("bad date rejected", C.validateLogEntry({date: "29-12-2026", kind: "buy", metres: 10}, today) === "date");
check("long note rejected", C.validateLogEntry({date: today, kind: "buy", metres: 10, note: "x".repeat(121)}, today) === "note");
let totals = C.logTotals([{kind:"buy",metres:100},{kind:"use",metres:30},{kind:"garments",metres:20}]);
check("log balance 50", near(totals.balance, 50) && totals.count === 3);
check("empty log totals", C.logTotals([]).balance === 0);
check("import valid", C.validateImport({app:"satin-bd",log:[{date:today,kind:"buy",metres:5}]}, today) === null);
check("import wrong app rejected", C.validateImport({app:"other",log:[]}, today) === "shape");
check("import future entry rejected", C.validateImport({app:"satin-bd",log:[{date:"2027-01-01",kind:"buy",metres:5}]}, today) === "future");
check("import non-object rejected", C.validateImport(null, today) === "shape");

console.log(pass + "/" + (pass + fail) + " unit passed");
process.exit(fail ? 1 : 0);
