// Satin BD core: pure data + math, no DOM. Works in browser (window.SatinCore) and Node (module.exports).
(function (root) {
  "use strict";
  var FACTS = [
    { id:"weave", en:{t:"Satin is a weave, not a fibre", b:"Satin names how threads interlace, not what they are made of. Silk satin, polyester satin and nylon satin share one weave structure in different fibres — so a label that only says \u201csatin\u201d does not tell you the fibre."}, bn:{t:"সাটিন একটি বুনন, তন্তু নয়", b:"সাটিন বলতে সুতো কীভাবে জড়ানো তা বোঝায়, সুতো কী দিয়ে তৈরি তা নয়। সিল্ক সাটিন, পলিয়েস্টার সাটিন ও নাইলন সাটিন — একই বুনন, ভিন্ন তন্তু। তাই শুধু \u201cসাটিন\u201d লেখা লেবেল তন্তুর নাম বলে না।"}, src:"Encyclopaedia Britannica / Wikipedia, Satin (checked 2026-12-29)" },
    { id:"float", en:{t:"The float makes the shine", b:"In a satin weave, warp yarns float over four or more weft yarns before passing under one. Those long, uninterrupted floats reflect light evenly instead of scattering it — that is the glossy face, with a dull back."}, bn:{t:"ফ্লোটই ঝলক তৈরি করে", b:"সাটিন বুননে টানা সুতো চার বা তার বেশি পড়েন সুতোর ওপর ভেসে তারপর একটির নিচে যায়। এই লম্বা অবিচ্ছিন্ন ফ্লোট আলো সমানভাবে প্রতিফলিত করে — তাই এক পাশ চকচকে, অন্য পাশ ম্যাট।"}, src:"Wikipedia, Satin weave (checked 2026-12-29)" },
    { id:"basic", en:{t:"One of three basic weaves", b:"Satin sits alongside plain weave and twill as one of the three fundamental weave structures from which most woven cloth is built."}, bn:{t:"তিনটি মৌলিক বুননের একটি", b:"প্লেইন ও টুইলের পাশাপাশি সাটিন তিনটি মৌলিক বুনন কাঠামোর একটি, যেগুলো থেকে বেশিরভাগ বোনা কাপড় তৈরি হয়।"}, src:"Encyclopaedia Britannica (checked 2026-12-29)" },
    { id:"harness", en:{t:"Harness count = float length", b:"A 4-harness (crowfoot) satin floats over 3 yarns, a 5-harness over 4, an 8-harness over 7. More harness generally means longer floats, deeper sheen and more fluid drape — and easier snagging."}, bn:{t:"হার্নেস সংখ্যা = ফ্লোটের দৈর্ঘ্য", b:"৪-হার্নেস সাটিন ৩টি সুতোর ওপর, ৫-হার্নেস ৪টির ওপর, ৮-হার্নেস ৭টির ওপর ভাসে। হার্নেস বেশি মানে সাধারণত লম্বা ফ্লোট, গভীর ঝলক ও নরম ঝুল — আর সহজে আটকে যাওয়া।"}, src:"Textile references on satin harness types (checked 2026-12-29)" },
    { id:"sateen", en:{t:"Sateen is the mirror image", b:"Satin is normally warp-faced: warp yarns float on the face. Sateen flips it — weft yarns float — and is almost always cotton. Cotton in a satin-family weave is sold as sateen, with a softer, more matte lustre."}, bn:{t:"সাটিন (সেটিন) হলো উল্টো ছবি", b:"সাটিন সাধারণত টানা-মুখী: টানা সুতো মুখে ভাসে। সেটিনে উল্টো — পড়েন সুতো ভাসে — এবং প্রায় সবসময় তুলা দিয়ে হয়। সাটিন-পরিবারের বুননে তুলা বিক্রি হয় সেটিন নামে, নরম ও কম চকচকে।"}, src:"Satin vs sateen references (checked 2026-12-29)" },
    { id:"origin", en:{t:"From silk China; the name from Zaytun", b:"Satin originated in China and was originally made solely of silk. The word is traced to Zaytun (zaituni), the medieval Arabic name for the Chinese port of Quanzhou, from which silk satin shipped west."}, bn:{t:"চীনের সিল্ক থেকে; নাম জায়তুন থেকে", b:"সাটিনের উৎপত্তি চীনে এবং শুরুতে শুধু সিল্ক দিয়েই হতো। শব্দটি এসেছে জায়তুন (জাইতুনি) থেকে — চীনের ছুয়ানঝৌ বন্দরের মধ্যযুগীয় আরবি নাম, যেখান থেকে সিল্ক সাটিন পশ্চিমে যেত।"}, src:"Wikipedia, Satin — History/Etymology (checked 2026-12-29)" },
    { id:"bd", en:{t:"Satin in Bangladesh's garment trade", b:"Bangladeshi makers sew satin slip dresses, blouses, camisoles and sleepwear, mostly in polyester or blended satin, with fabric from local mills and stock or imported (e.g. China, Taiwan, Hong Kong, South Korea), per one BD manufacturer's own page. Paramount Textile's published range also lists satin among its woven constructions."}, bn:{t:"বাংলাদেশের পোশাক শিল্পে সাটিন", b:"বাংলাদেশি কারখানায় সাটিনের স্লিপ ড্রেস, ব্লাউজ, ক্যামিসোল ও স্লিপওয়্যার সেলাই হয়, বেশিরভাগ পলিয়েস্টার বা মিশ্র সাটিনে; কাপড় আসে স্থানীয় মিল ও স্টক থেকে অথবা আমদানি (যেমন চীন, তাইওয়ান, হংকং, দক্ষিণ কোরিয়া) — একটি বাংলাদেশি প্রস্তুতকারকের নিজের পেজ অনুযায়ী। প্যারামাউন্ট টেক্সটাইলের প্রকাশিত রেঞ্জেও বোনা কাঠামোর মধ্যে সাটিন আছে।"}, src:"SDF Clothing (BD) silk/satin page; Paramount Textile range via Infoghor directory (checked 2026-12-29) — company claims, not audited" },
    { id:"care", en:{t:"Care follows the fibre, not the weave", b:"Silk satin wants hand washing or dry cleaning and cool ironing; polyester satin tolerates a cool gentle machine wash (a mesh bag stops snags); cotton sateen washes like good cotton. Always read the fibre on the label first."}, bn:{t:"যত্ন নির্ভর করে তন্তুর ওপর, বুননের ওপর নয়", b:"সিল্ক সাটিনে হাতে ধোয়া বা ড্রাই ক্লিন ও হালকা আয়রন; পলিয়েস্টার সাটিন ঠান্ডা পানিতে হালকা মেশিন ওয়াশ সহ্য করে (মেশ ব্যাগে আটকানো কমে); তুলার সেটিন ভালো তুলার মতোই ধোয়া যায়। আগে লেবেলের তন্তু পড়ুন।"}, src:"Satin/sateen care references (checked 2026-12-29)" }
  ];
  var TYPES = [
    { id:"charmeuse", kind:"fibre", en:{n:"Silk charmeuse", d:"Mulberry silk in a satin weave: shiny face, matte back. Slip dresses, camisoles, sleepwear. Hand wash or dry clean."}, bn:{n:"সিল্ক শারমিউজ", d:"সাটিন বুননে মালবেরি সিল্ক: চকচকে মুখ, ম্যাট পিঠ। স্লিপ ড্রেস, ক্যামিসোল, স্লিপওয়্যার। হাতে ধুয়ে বা ড্রাই ক্লিন।"} },
    { id:"poly", kind:"fibre", en:{n:"Polyester satin", d:"The budget satin: high shine, machine wash cool, but traps heat and can snag. Sleepwear, linings, fashion pieces."}, bn:{n:"পলিয়েস্টার সাটিন", d:"সাশ্রয়ী সাটিন: বেশি ঝলক, ঠান্ডা পানিতে মেশিন ওয়াশ, কিন্তু গরম আটকে রাখে ও আটকে যেতে পারে। স্লিপওয়্যার, লাইনিং, ফ্যাশন পোশাক।"} },
    { id:"sateen", kind:"fibre", en:{n:"Cotton sateen", d:"Weft-faced satin weave in cotton: soft matte lustre, breathes, washes easily. Bed sheets and shirting."}, bn:{n:"তুলার সেটিন", d:"তুলায় পড়েন-মুখী সাটিন বুনন: নরম ম্যাট ঝলক, বাতাস চলাচল করে, সহজে ধোয়া যায়। বিছানার চাদর ও শার্টিং।"} },
    { id:"duchess", kind:"weave", en:{n:"Duchess satin", d:"A heavier, stiff satin with a rich sheen that holds shape. Bridal gowns and structured evening wear."}, bn:{n:"ডাচেস সাটিন", d:"ভারী, শক্ত সাটিন, গাঢ় ঝলক, আকৃতি ধরে রাখে। ব্রাইডাল গাউন ও কাঠামোবদ্ধ সান্ধ্য পোশাক।"} },
    { id:"stretch", kind:"weave", en:{n:"Stretch satin", d:"Satin with elastane woven in, for closer fits in camisoles, shells and dresses. Check the elastane % on the label."}, bn:{n:"স্ট্রেচ সাটিন", d:"ইলাস্টেন মেশানো সাটিন, ক্যামিসোল ও ড্রেসে ঘন ফিটের জন্য। লেবেলে ইলাস্টেনের % দেখুন।"} },
    { id:"backcrepe", kind:"weave", en:{n:"Satin-back crepe", d:"Satin face over a crepe back: shine on one side, soft matte grip on the other. Blouses and draped dresses."}, bn:{n:"সাটিন-ব্যাক ক্রেপ", d:"ক্রেপ পিঠের ওপর সাটিন মুখ: এক পাশে ঝলক, অন্য পাশে নরম ম্যাট। ব্লাউজ ও ঝুলন্ত ড্রেস।"} },
    { id:"matte", kind:"weave", en:{n:"Matte satin", d:"Satin weave finished for low shine: the smooth hand and drape without the mirror face. Boutique day-to-evening pieces."}, bn:{n:"ম্যাট সাটিন", d:"কম ঝলকের ফিনিশে সাটিন বুনন: আয়না-মুখ ছাড়াই মসৃণ হাত ও ঝুল। বুটিকের দিন-থেকে-সন্ধ্যা পোশাক।"} },
    { id:"acetate", kind:"fibre", en:{n:"Acetate satin", d:"A classic lining satin with a silky face. Dislikes water and heat — care label matters most here."}, bn:{n:"অ্যাসিটেট সাটিন", d:"রেশমি মুখের ক্লাসিক লাইনিং সাটিন। পানি ও তাপ পছন্দ করে না — এখানে কেয়ার লেবেলই সবচেয়ে জরুরি।"} }
  ];
  var QUIZ = [
    { en:{q:"Satin is best described as…", o:["A fibre","A weave structure","A brand"], a:1}, bn:{q:"সাটিন সবচেয়ে ভালোভাবে বলা যায়…", o:["একটি তন্তু","একটি বুনন কাঠামো","একটি ব্র্যান্ড"], a:1} },
    { en:{q:"In a 5-harness satin, a warp yarn floats over how many weft yarns?", o:["2","4","7"], a:1}, bn:{q:"৫-হার্নেস সাটিনে টানা সুতো কয়টি পড়েন সুতোর ওপর ভাসে?", o:["২","৪","৭"], a:1} },
    { en:{q:"Cotton in a weft-faced satin weave is called…", o:["Charmeuse","Sateen","Duchess"], a:1}, bn:{q:"পড়েন-মুখী সাটিন বুননে তুলাকে বলে…", o:["শারমিউজ","সেটিন","ডাচেস"], a:1} },
    { en:{q:"The word satin is traced to Zaytun, the medieval name for…", o:["Quanzhou, China","Dhaka, Bangladesh","Lyon, France"], a:0}, bn:{q:"সাটিন শব্দটি এসেছে জায়তুন থেকে, যা মধ্যযুগীয় নাম…", o:["ছুয়ানঝৌ, চীন","ঢাকা, বাংলাদেশ","লিওঁ, ফ্রান্স"], a:0} },
    { en:{q:"Satin's shine comes from…", o:["Metallic dye","Long floats reflecting light evenly","A plastic coating"], a:1}, bn:{q:"সাটিনের ঝলক আসে…", o:["ধাতব রং থেকে","লম্বা ফ্লোটের সমান আলো প্রতিফলন থেকে","প্লাস্টিক আবরণ থেকে"], a:1} },
    { en:{q:"Which satin is usually machine-washable cool?", o:["Silk charmeuse","Polyester satin","Acetate satin"], a:1}, bn:{q:"কোন সাটিন সাধারণত ঠান্ডা পানিতে মেশিনে ধোয়া যায়?", o:["সিল্ক শারমিউজ","পলিয়েস্টার সাটিন","অ্যাসিটেট সাটিন"], a:1} },
    { en:{q:"Satin is one of the three basic weaves, with…", o:["Plain and twill","Knit and crochet","Lace and net"], a:0}, bn:{q:"সাটিন তিনটি মৌলিক বুননের একটি, বাকি দুটি…", o:["প্লেইন ও টুইল","নিট ও ক্রোশে","লেস ও নেট"], a:0} },
    { en:{q:"A satin label that does not name a fibre tells you…", o:["It is silk","Only the weave — ask for the fibre","It is cotton"], a:1}, bn:{q:"তন্তুর নাম ছাড়া সাটিন লেবেল আপনাকে বলে…", o:["এটি সিল্ক","শুধু বুনন — তন্তু জিজ্ঞেস করুন","এটি তুলা"], a:1} }
  ];
  function isPos(x){ return typeof x === "number" && isFinite(x) && x > 0; }
  // Fabric planner: pieces x metres/piece, width (m), GSM, optional price per metre.
  function planFabric(pieces, metresPerPiece, widthM, gsm, pricePerMetre) {
    if (!isPos(pieces) || Math.floor(pieces) !== pieces) return { error: "pieces" };
    if (!isPos(metresPerPiece) || metresPerPiece > 100) return { error: "metresPerPiece" };
    if (!isPos(widthM) || widthM > 10) return { error: "widthM" };
    if (!isPos(gsm) || gsm > 2000) return { error: "gsm" };
    var totalMetres = pieces * metresPerPiece;
    var areaM2 = totalMetres * widthM;
    var weightKg = areaM2 * gsm / 1000;
    var out = { totalMetres: totalMetres, areaM2: areaM2, weightKg: weightKg, kgPerPiece: weightKg / pieces };
    if (pricePerMetre !== null && pricePerMetre !== undefined && pricePerMetre !== "") {
      if (!isPos(Number(pricePerMetre))) return { error: "pricePerMetre" };
      out.cost = totalMetres * Number(pricePerMetre);
      out.costPerPiece = out.cost / pieces;
    }
    return out;
  }
  // Simplified float model: harness h -> float h-1 over, 1 under.
  function floatModel(harness) {
    if ([4,5,8].indexOf(harness) < 0) return { error: "harness" };
    var floatLen = harness - 1;
    return { harness: harness, floatLen: floatLen, repeat: harness,
      faceSharePct: floatLen / harness * 100,
      interlacingsPerRepeat: harness,
      sheen: harness === 4 ? "soft" : harness === 5 ? "classic" : "deep",
      snag: harness === 4 ? "lower" : harness === 5 ? "medium" : "higher" };
  }
  function gsmToOzPerYd2(gsm){ if (!isPos(gsm)) return { error:"gsm" }; return { oz: gsm / 33.9057 }; }
  function ozToGsm(oz){ if (!isPos(oz)) return { error:"oz" }; return { gsm: oz * 33.9057 }; }
  var LOG_KINDS = ["buy","use","garments"];
  function validateLogEntry(e, todayStr) {
    if (!e || typeof e !== "object") return "entry";
    if (LOG_KINDS.indexOf(e.kind) < 0) return "kind";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date || "")) return "date";
    if (todayStr && e.date > todayStr) return "future";
    if (!isPos(Number(e.metres)) || Number(e.metres) > 1000000) return "metres";
    if (e.note !== undefined && (typeof e.note !== "string" || e.note.length > 120)) return "note";
    return null;
  }
  function logTotals(entries) {
    var t = { buy:0, use:0, garments:0, balance:0, count: entries.length };
    entries.forEach(function(e){ t[e.kind] += Number(e.metres); });
    t.balance = t.buy - t.use - t.garments;
    return t;
  }
  function validateImport(obj, todayStr) {
    if (!obj || obj.app !== "satin-bd" || !Array.isArray(obj.log)) return "shape";
    for (var i = 0; i < obj.log.length; i++) { var err = validateLogEntry(obj.log[i], todayStr); if (err) return err; }
    return null;
  }
  var api = { FACTS:FACTS, TYPES:TYPES, QUIZ:QUIZ, LOG_KINDS:LOG_KINDS,
    planFabric:planFabric, floatModel:floatModel, gsmToOzPerYd2:gsmToOzPerYd2, ozToGsm:ozToGsm,
    validateLogEntry:validateLogEntry, logTotals:logTotals, validateImport:validateImport };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SatinCore = api;
})(typeof window !== "undefined" ? window : globalThis);
