/* Russian with Amina — exercise generator.
   Day 1 of every topic = the hand-made 20 exercises.
   From day 2 on, topics listed in RWA.GEN get 20 NEW exercises per day, built from the word bank below
   (every form is written out in full, so the generator never guesses). Each exercise gets an automatic explanation.
   Topics without a generator repeat their exercises in a new order. */
(function () {
  "use strict";
  var CASES = ["nom", "gen", "dat", "acc", "ins", "pre"];
  var CASE_EN = { nom: "nominative", gen: "genitive", dat: "dative", acc: "accusative", ins: "instrumental", pre: "prepositional" };

  /* ---------- seeded random ---------- */
  function seedOf(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function RNG(seed) {
    var a = seed >>> 0;
    var r = function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    r.pick = function (arr) { return arr[Math.floor(r() * arr.length)]; };
    r.shuffle = function (arr) { arr = arr.slice(); for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; };
    return r;
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function uniq(arr) { var o = []; arr.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }

  /* ---------- NOUNS: nom | gender | animate | tags | 6 singular forms | 6 plural forms | class ----------
     tags: p person, prof profession, an animal, t thing, fu furniture, tool, fd food, v place with в, n place with на, out outdoor place
     cases order: nominative genitive dative accusative instrumental prepositional */
  var NOUN_DATA = [
    "брат|m|a|p sib|брат брата брату брата братом брате|братья братьев братьям братьев братьями братьях|mh!",
    "друг|m|a|p fr|друг друга другу друга другом друге|друзья друзей друзьям друзей друзьями друзьях|mh!",
    "студент|m|a|p|студент студента студенту студента студентом студенте|студенты студентов студентам студентов студентами студентах|mh",
    "учитель|m|a|p prof|учитель учителя учителю учителя учителем учителе|учителя учителей учителям учителей учителями учителях|ms",
    "врач|m|a|p prof|врач врача врачу врача врачом враче|врачи врачей врачам врачей врачами врачах|mh",
    "инженер|m|a|p prof|инженер инженера инженеру инженера инженером инженере|инженеры инженеров инженерам инженеров инженерами инженерах|mh",
    "директор|m|a|p prof|директор директора директору директора директором директоре|директора директоров директорам директоров директорами директорах|mh",
    "сосед|m|a|p fr|сосед соседа соседу соседа соседом соседе|соседи соседей соседям соседей соседями соседях|mh!",
    "сестра|f|a|p sib|сестра сестры сестре сестру сестрой сестре|сёстры сестёр сёстрам сестёр сёстрами сёстрах|fa",
    "мама|f|a|p|мама мамы маме маму мамой маме|мамы мам мамам мам мамами мамах|fa",
    "подруга|f|a|p fr|подруга подруги подруге подругу подругой подруге|подруги подруг подругам подруг подругами подругах|fk",
    "бабушка|f|a|p|бабушка бабушки бабушке бабушку бабушкой бабушке|бабушки бабушек бабушкам бабушек бабушками бабушках|fk",
    "студентка|f|a|p|студентка студентки студентке студентку студенткой студентке|студентки студенток студенткам студенток студентками студентках|fk",
    "папа|m|a|p|папа папы папе папу папой папе|папы пап папам пап папами папах|ma",
    "дедушка|m|a|p|дедушка дедушки дедушке дедушку дедушкой дедушке|дедушки дедушек дедушкам дедушек дедушками дедушках|ma",
    "кот|m|a|an|кот кота коту кота котом коте|коты котов котам котов котами котах|mh",
    "собака|f|a|an|собака собаки собаке собаку собакой собаке|собаки собак собакам собак собаками собаках|fk",
    "кошка|f|a|an|кошка кошки кошке кошку кошкой кошке|кошки кошек кошкам кошек кошками кошках|fk",
    "стол|m|i|t fu|стол стола столу стол столом столе|столы столов столам столы столами столах|mh",
    "стул|m|i|t fu col|стул стула стулу стул стулом стуле|стулья стульев стульям стулья стульями стульях|mh!",
    "диван|m|i|t fu col|диван дивана дивану диван диваном диване|диваны диванов диванам диваны диванами диванах|mh",
    "кровать|f|i|t fu col|кровать кровати кровати кровать кроватью кровати|кровати кроватей кроватям кровати кроватями кроватях|fs",
    "книга|f|i|t media|книга книги книге книгу книгой книге|книги книг книгам книги книгами книгах|fk",
    "машина|f|i|t col|машина машины машине машину машиной машине|машины машин машинам машины машинами машинах|fa",
    "телефон|m|i|t col|телефон телефона телефону телефон телефоном телефоне|телефоны телефонов телефонам телефоны телефонами телефонах|mh",
    "словарь|m|i|t|словарь словаря словарю словарь словарём словаре|словари словарей словарям словари словарями словарях|ms",
    "тетрадь|f|i|t col|тетрадь тетради тетради тетрадь тетрадью тетради|тетради тетрадей тетрадям тетради тетрадями тетрадях|fs",
    "письмо|n|i|t media|письмо письма письму письмо письмом письме|письма писем письмам письма письмами письмах|nh",
    "окно|n|i|t|окно окна окну окно окном окне|окна окон окнам окна окнами окнах|nh",
    "ручка|f|i|t tool col|ручка ручки ручке ручку ручкой ручке|ручки ручек ручкам ручки ручками ручках|fk",
    "карандаш|m|i|t tool col|карандаш карандаша карандашу карандаш карандашом карандаше|карандаши карандашей карандашам карандаши карандашами карандашах|mh",
    "фильм|m|i|t media|фильм фильма фильму фильм фильмом фильме|фильмы фильмов фильмам фильмы фильмами фильмах|mh",
    "город|m|i|v out|город города городу город городом городе|города городов городам города городами городах|mh",
    "школа|f|i|v bld|школа школы школе школу школой школе|школы школ школам школы школами школах|fa",
    "парк|m|i|v out|парк парка парку парк парком парке|парки парков паркам парки парками парках|mh",
    "музей|m|i|v bld|музей музея музею музей музеем музее|музеи музеев музеям музеи музеями музеях|mj",
    "университет|m|i|v bld|университет университета университету университет университетом университете|университеты университетов университетам университеты университетами университетах|mh",
    "библиотека|f|i|v bld|библиотека библиотеки библиотеке библиотеку библиотекой библиотеке|библиотеки библиотек библиотекам библиотеки библиотеками библиотеках|fk",
    "магазин|m|i|v bld|магазин магазина магазину магазин магазином магазине|магазины магазинов магазинам магазины магазинами магазинах|mh",
    "квартира|f|i|v|квартира квартиры квартире квартиру квартирой квартире|квартиры квартир квартирам квартиры квартирами квартирах|fa",
    "здание|n|i|v bld|здание здания зданию здание зданием здании|здания зданий зданиям здания зданиями зданиях|nie",
    "работа|f|i|n ev|работа работы работе работу работой работе|работы работ работам работы работами работах|fa",
    "почта|f|i|n|почта почты почте почту почтой почте|почты почт почтам почты почтами почтах|fa",
    "концерт|m|i|n ev|концерт концерта концерту концерт концертом концерте|концерты концертов концертам концерты концертами концертах|mh",
    "улица|f|i|n out|улица улицы улице улицу улицей улице|улицы улиц улицам улицы улицами улицах|fa",
    "море|n|i|n|море моря морю море морем море|моря морей морям моря морями морях|ns",
    "Москва|f|i|v|Москва Москвы Москве Москву Москвой Москве|-|fa",
    "Россия|f|i|v|Россия России России Россию Россией России|-|fiya",
    "молоко|n|i|fd|молоко молока молоку молоко молоком молоке|-|nh",
    "сахар|m|i|fd|сахар сахара сахару сахар сахаром сахаре|-|mh",
    "лимон|m|i|fd|лимон лимона лимону лимон лимоном лимоне|лимоны лимонов лимонам лимоны лимонами лимонах|mh",
    "музыка|f|i|t media|музыка музыки музыке музыку музыкой музыке|-|fk",
    "неделя|f|i|time|неделя недели неделе неделю неделей неделе|недели недель неделям недели неделями неделях|fy"
  ];
  var NOUNS = NOUN_DATA.map(function (line) {
    var f = line.split("|");
    return { nom: f[0], g: f[1], anim: f[2] === "a", tags: f[3].split(" "), sg: f[4].split(" "), pl: f[5] === "-" ? null : f[5].split(" "),
             cls: f[6].replace("!", ""), irrPl: f[6].indexOf("!") > -1 };
  });
  function nouns(tag) { return NOUNS.filter(function (n) { return n.tags.indexOf(tag) > -1; }); }
  function nform(n, cs, plural) { return (plural ? n.pl : n.sg)[CASES.indexOf(cs)]; }
  var GENDER_EN = { m: "masculine", f: "feminine", n: "neuter" };

  var RULE = {
    gen: { mh: "masculine → -а", ms: "soft -ь → -я", mj: "-й → -я", fa: "feminine -а → -ы", fk: "-а → -и (after г, к, х, ж, ш, щ, ч)", fy: "-я → -и", fs: "feminine -ь → -и", fiya: "-ия → -ии", nh: "neuter -о → -а", ns: "neuter -е → -я", nie: "-ие → -ия", ma: "a man in -а declines like a feminine noun: -а → -ы" },
    dat: { mh: "masculine → -у", ms: "-ь → -ю", mj: "-й → -ю", fa: "feminine -а → -е", fk: "-а → -е", fy: "-я → -е", fs: "feminine -ь → -и", fiya: "-ия → -ии", nh: "neuter -о → -у", ns: "-е → -ю", nie: "-ие → -ию", ma: "-а → -е" },
    ins: { mh: "masculine → -ом", ms: "soft → -ем (-ём when stressed)", mj: "-й → -ем", fa: "-а → -ой (-ей after ц, ж, ш, ч, щ when unstressed)", fk: "-а → -ой", fy: "-я → -ей", fs: "feminine -ь → -ью", fiya: "-ия → -ией", nh: "-о → -ом", ns: "-е → -ем", nie: "-ие → -ием", ma: "-а → -ой" },
    pre: { mh: "→ -е", ms: "-ь → -е", mj: "-й → -е", fa: "-а → -е", fk: "-а → -е", fy: "-я → -е", fs: "feminine -ь → -и", fiya: "-ия → -ии", nh: "-о → -е", ns: "-е stays -е", nie: "-ие → -ии", ma: "-а → -е" }
  };
  function nounRule(n, cs, plural) {
    if (plural) {
      if (n.irrPl) return "irregular plural";
      if (cs === "nom") return "nominative plural";
      if (cs === "gen") return { mh: "-ов (or -ей after ж, ш, ч, щ)", ms: "-ей", mj: "-ев", fa: "zero ending", fk: "zero ending", fy: "-ь", fs: "-ей", fiya: "-ий", nh: "zero ending", ns: "-ей", nie: "-ий", ma: "zero ending" }[n.cls];
      if (cs === "acc") return n.anim ? "animate plural = genitive" : "inanimate plural = nominative";
      return { dat: "plural -ам / -ям", ins: "plural -ами / -ями", pre: "plural -ах / -ях" }[cs];
    }
    if (cs === "nom") return "dictionary form";
    if (cs === "acc") {
      if (n.cls === "fa" || n.cls === "fk" || n.cls === "ma") return "-а → -у";
      if (n.cls === "fy") return "-я → -ю";
      if (n.cls === "fiya") return "-ия → -ию";
      if (n.cls === "fs") return "feminine -ь: no change";
      if (n.g === "n") return "neuter: no change";
      return n.anim ? "animate masculine = genitive" : "inanimate masculine = nominative";
    }
    return RULE[cs][n.cls];
  }

  /* ---------- ADJECTIVES (declined by rule) ---------- */
  var ADJ_END = {
    H: { m: ["ый", "ого", "ому", "*", "ым", "ом"], n: ["ое", "ого", "ому", "ое", "ым", "ом"], f: ["ая", "ой", "ой", "ую", "ой", "ой"], p: ["ые", "ых", "ым", "*", "ыми", "ых"] },
    S: { m: ["ий", "его", "ему", "*", "им", "ем"], n: ["ее", "его", "ему", "ее", "им", "ем"], f: ["яя", "ей", "ей", "юю", "ей", "ей"], p: ["ие", "их", "им", "*", "ими", "их"] }
  };
  function adjForm(base, type, g, cs, anim) {
    var stem = base.slice(0, -2), i = CASES.indexOf(cs), e;
    if (type === "S") e = ADJ_END.S[g][i];
    else e = ADJ_END.H[g][i];
    if (e === "*") e = anim ? (type === "S" ? ADJ_END.S : ADJ_END.H)[g][1] : (type === "S" ? ADJ_END.S : ADJ_END.H)[g][0];
    if (type === "O" && g === "m" && (cs === "nom" || (cs === "acc" && !anim))) e = "ой";
    if (type === "K" || type === "SH" || (type === "O" && /[гкхжшщч]$/.test(stem))) e = e.replace("ы", "и");
    if (type === "SH") { e = e.replace(/^о/, "е"); }
    if ((type === "K" || type === "SH") && g === "m" && (cs === "nom" || (cs === "acc" && !anim))) e = "ий";
    return stem + e;
  }
  var ADJS = [
    ["новый", "H", "prof fr col media v"], ["старый", "H", "fr t v out"], ["красивый", "H", "p t v out an"], ["интересный", "H", "media fr prof"], ["хороший", "SH", "p t v n out an"],
    ["большой", "O", "t v n out an"], ["маленький", "K", "col v an"], ["молодой", "O", "prof fr"], ["синий", "S", "col"], ["русский", "K", "media fr"],
    ["младший", "SH", "sib"], ["старший", "SH", "sib"], ["последний", "S", "media"], ["весёлый", "H", "p an"], ["умный", "H", "p an"], ["дорогой", "O", "t v"]
  ];
  var ADJ_TYPE_EN = { H: "hard adjective", O: "adjective with stressed -ой", K: "after к/г/х write и, not ы", SH: "after ж/ш/ч/щ: и instead of ы, е instead of unstressed о", S: "soft adjective" };
  function adjsFor(n) { return ADJS.filter(function (a) { return n.tags.some(function (t) { return a[2].split(" ").indexOf(t) > -1; }); }); }

  var POSS = {
    "мой": { m: "мой моего моему * моим моём", n: "моё моего моему моё моим моём", f: "моя моей моей мою моей моей", p: "мои моих моим * моими моих" },
    "твой": { m: "твой твоего твоему * твоим твоём", n: "твоё твоего твоему твоё твоим твоём", f: "твоя твоей твоей твою твоей твоей", p: "твои твоих твоим * твоими твоих" },
    "наш": { m: "наш нашего нашему * нашим нашем", n: "наше нашего нашему наше нашим нашем", f: "наша нашей нашей нашу нашей нашей", p: "наши наших нашим * нашими наших" },
    "ваш": { m: "ваш вашего вашему * вашим вашем", n: "ваше вашего вашему ваше вашим вашем", f: "ваша вашей вашей вашу вашей вашей", p: "ваши ваших вашим * вашими ваших" },
    "этот": { m: "этот этого этому * этим этом", n: "это этого этому это этим этом", f: "эта этой этой эту этой этой", p: "эти этих этим * этими этих" },
    "тот": { m: "тот того тому * тем том", n: "то того тому то тем том", f: "та той той ту той той", p: "те тех тем * теми тех" }
  };
  function possForm(w, g, cs, anim) {
    var arr = POSS[w][g].split(" "), i = CASES.indexOf(cs);
    if (arr[i] === "*") return anim ? arr[1] : arr[0];
    return arr[i];
  }

  /* noun phrase: optional possessive + optional adjective + noun */
  function phrase(r, n, cs, plural, opts) {
    opts = opts || {};
    var g = plural ? "p" : n.g, parts = [], base = [], notes = [];
    if (opts.poss) { var w = opts.poss === true ? r.pick(["мой", "твой", "наш", "ваш", "этот"]) : opts.poss; parts.push(possForm(w, g, cs, n.anim)); base.push(possForm(w, g, "nom", n.anim)); }
    if (opts.adj) {
      var al = adjsFor(n); if (al.length) { var a = r.pick(al); parts.push(adjForm(a[0], a[1], g, cs, n.anim)); base.push(adjForm(a[0], a[1], g, "nom", n.anim)); notes.push("adjective " + parts[parts.length - 1] + " (" + ADJ_TYPE_EN[a[1]] + ")"); }
    }
    parts.push(nform(n, cs, plural)); base.push(plural ? n.pl[0] : n.nom);
    notes.push(n.nom + " → " + nform(n, cs, plural) + " (" + nounRule(n, cs, plural) + ")");
    return { text: parts.join(" "), base: base.join(" "), note: notes.join("; ") };
  }

  /* ---------- case sentence frames ---------- */
  var FRAMES = {
    nom: [["___ ({w}) здесь.", "p an t", "the subject → nominative"], ["Где ___ ({w})?", "p an t", "the subject of the question → nominative"], ["У меня есть ___ ({w}).", "an t", "the thing you have → nominative"], ["Это ___ ({w}).", "p an t v", "after это → nominative"]],
    gen: [["У меня нет ___ ({w}).", "p an t", "нет + genitive"], ["Это подарок для ___ ({w}).", "p", "для + genitive"], ["Это машина ___ ({w}).", "p", "possession (“of”) → genitive"],
          ["Мы встретились около ___ ({w}).", "bld", "около + genitive"], ["Мы приехали из ___ ({w}).", "v", "из + genitive (from)"], ["Мы пришли с ___ ({w}).", "ev", "с (from) + genitive"], ["Мы были там после ___ ({w}).", "ev", "после + genitive"]],
    dat: [["Я звоню ___ ({w}).", "p", "звонить кому? → dative"], ["Я иду к ___ ({w}).", "p", "к + dative"], ["Я помогаю ___ ({w}).", "p", "помогать кому? → dative"],
          ["Я дарю подарок ___ ({w}).", "p", "дарить кому? → dative"], ["Мы гуляем по ___ ({w}).", "out", "по + dative"]],
    acc: [["Я вижу ___ ({w}).", "p an t", "direct object → accusative"], ["Я жду ___ ({w}).", "p", "ждать кого? → accusative"], ["Мы едем в ___ ({w}).", "v", "в + direction (куда?) → accusative"],
          ["Мы идём на ___ ({w}).", "n", "на + direction (куда?) → accusative"], ["Я люблю ___ ({w}).", "p an", "direct object → accusative"]],
    ins: [["Я гуляю с ___ ({w}).", "p an", "с = with → instrumental"], ["Чай с ___ ({w}), пожалуйста.", "fd", "с = with → instrumental"], ["Он работает ___ ({w}).", "prof", "работать кем? → instrumental"],
          ["Кошка сидит под ___ ({w}).", "fu", "под + location → instrumental"], ["Я пишу ___ ({w}).", "tool", "a tool → instrumental"], ["Мы поговорили с ___ ({w}).", "p", "с = with → instrumental"]],
    pre: [["Мы сейчас в ___ ({w}).", "v", "в + location (где?) → prepositional"], ["Мы сейчас на ___ ({w}).", "n", "на + location (где?) → prepositional"], ["Я думаю о ___ ({w}).", "p an t", "о + prepositional"],
          ["Книга лежит на ___ ({w}).", "fu", "на + location → prepositional"], ["Мы говорим о ___ ({w}).", "p t", "о + prepositional"]]
  };
  function framesFor(cs) { return FRAMES[cs]; }
  function fixPrep(frame, word) {
    if (/(^| )о ___/.test(frame) && /^[аоуэиыАОУЭИ]/.test(word)) frame = frame.replace(/(^| )о ___/, "$1об ___");
    if (/(^| )с ___/.test(frame) && /^([сзшж][бвгджзклмнпрстфхцчшщ]|мн)/.test(word)) frame = frame.replace(/(^| )с ___/, "$1со ___");
    return frame;
  }
  function nounsForFrame(fr) { var tags = fr[1].split(" "); return NOUNS.filter(function (n) { return n.tags.some(function (t) { return tags.indexOf(t) > -1; }); }); }

  /* one case exercise (typed or multiple choice) */
  function caseItem(r, cs, o) {
    o = o || {};
    var frs = framesFor(cs), fr, list, noPl;
    if (o.plural === 'only') frs = frs.filter(function (f) { return !/^(Мы приехали|Мы пришли|Мы сейчас|Мы едем|Мы идём|Мы были там|Мы встретились|Он работает|Мы гуляем по)/.test(f[0]); });
    fr = r.pick(frs); list = nounsForFrame(fr);
    if (o.plural) list = list.filter(function (n) { return n.pl; });
    var n = r.pick(list), noPl = /^(Мы приехали|Мы пришли|Мы сейчас|Мы едем|Мы идём|Мы были там|Мы встретились|Он работает|Мы гуляем по)/.test(fr[0]), plural = !!o.plural && !!n.pl && !noPl;
    var ph = phrase(r, n, cs, plural, { adj: o.adj && r() < 0.8, poss: o.adj && r() < 0.4 });
    var q = fixPrep(fr[0], ph.text).replace("{w}", ph.base), e = cap(CASE_EN[cs]) + ": " + fr[2] + ". " + ph.note + ".";
    if (o.mc) {
      var others = uniq(CASES.filter(function (c) { return c !== cs; }).map(function (c) { return phrase(RNG(1), n, c, plural, {}).text; }))
        .filter(function (x) { return x !== nform(n, cs, plural); });
      if (o.adj || others.length < 2) return I(q, ph.text, e);
      var opts = [nform(n, cs, plural)].concat(r.shuffle(others).slice(0, 2));
      return M(fr[0].replace(" ({w})", "").replace("{w}", ""), opts, e);
    }
    return I(q, ph.text, e);
  }
  /* “which case?” item */
  function whichCaseItem(r) {
    var cs = r.pick(["nom", "gen", "dat", "acc", "ins", "pre"]), fr = r.pick(FRAMES[cs]), n = r.pick(nounsForFrame(fr));
    var form = nform(n, cs, false), q = fixPrep(fr[0], form).replace("___ ({w})", "«" + form + "»");
    var names = ["Nominative", "Genitive", "Dative", "Accusative", "Instrumental", "Prepositional"], right = cap(CASE_EN[cs]);
    return M(q, [right].concat(r.shuffle(names.filter(function (x) { return x !== right; })).slice(0, 2)), fr[2] + ".");
  }

  /* ---------- VERBS ---------- */
  var VERB_DATA = [
    "читать|читаю читаешь читает читаем читаете читают|читал|t1|книгу", "знать|знаю знаешь знает знаем знаете знают|знал|t1|ответ",
    "работать|работаю работаешь работает работаем работаете работают|работал|t1|в офисе", "понимать|понимаю понимаешь понимает понимаем понимаете понимают|понимал|t1|по-русски",
    "слушать|слушаю слушаешь слушает слушаем слушаете слушают|слушал|t1|музыку", "делать|делаю делаешь делает делаем делаете делают|делал|t1|домашнее задание",
    "гулять|гуляю гуляешь гуляет гуляем гуляете гуляют|гулял|t1|в парке", "играть|играю играешь играет играем играете играют|играл|t1|в футбол",
    "отдыхать|отдыхаю отдыхаешь отдыхает отдыхаем отдыхаете отдыхают|отдыхал|t1|дома", "говорить|говорю говоришь говорит говорим говорите говорят|говорил|t2|по-русски",
    "смотреть|смотрю смотришь смотрит смотрим смотрите смотрят|смотрел|t2|фильм", "звонить|звоню звонишь звонит звоним звоните звонят|звонил|t2|маме",
    "любить|люблю любишь любит любим любите любят|любил|t2l|музыку", "готовить|готовлю готовишь готовит готовим готовите готовят|готовил|t2l|ужин",
    "видеть|вижу видишь видит видим видите видят|видел|t2z|море", "ходить|хожу ходишь ходит ходим ходите ходят|ходил|t2z|в школу",
    "учить|учу учишь учит учим учите учат|учил|t2|новые слова", "жить|живу живёшь живёт живём живёте живут|жил|irr|в Москве",
    "писать|пишу пишешь пишет пишем пишете пишут|писал|irr|письмо", "пить|пью пьёшь пьёт пьём пьёте пьют|пил|irr|чай",
    "хотеть|хочу хочешь хочет хотим хотите хотят|хотел|irr|спать", "мочь|могу можешь может можем можете могут|мог могла могло могли|irr|помочь",
    "идти|иду идёшь идёт идём идёте идут|шёл шла шло шли|irr|домой", "ехать|еду едешь едет едем едете едут|ехал|irr|на работу",
    "есть|ем ешь ест едим едите едят|ел|irr|суп"
  ];
  var VERBS = VERB_DATA.map(function (l) {
    var f = l.split("|"), p = f[2].split(" ");
    var past = p.length === 4 ? p : [p[0], p[0] + "а", p[0] + "о", p[0] + "и"];
    return { inf: f[0], pres: f[1].split(" "), past: past, type: f[3], compl: f[4] };
  });
  var VERB_RULE = { t1: "Type 1 verb: -ю, -ешь, -ет, -ем, -ете, -ют", t2: "Type 2 verb: -ю/-у, -ишь, -ит, -им, -ите, -ят/-ат",
    t2l: "Type 2 verb with an extra -л- only in the я-form", t2z: "Type 2 verb; the consonant changes (д → ж) only in the я-form", irr: "irregular verb" };
  var SUBJ = [["я", 0, "m"], ["ты", 1, "m"], ["он", 2, "m"], ["она", 2, "f"], ["Антон", 2, "m"], ["Анна", 2, "f"], ["мы", 3, "p"], ["вы", 4, "p"], ["они", 5, "p"], ["дети", 5, "p"]];
  /* English for the translation shown after the answer: [base, he/she form, past] — complement included */
  var VEN = {
    "читать": ["read a book", "reads a book", "read a book"], "знать": ["know the answer", "knows the answer", "knew the answer"],
    "работать": ["work in an office", "works in an office", "worked in an office"], "понимать": ["understand Russian", "understands Russian", "understood Russian"],
    "слушать": ["listen to music", "listens to music", "listened to music"], "делать": ["do homework", "does homework", "did homework"],
    "гулять": ["go for a walk in the park", "goes for a walk in the park", "went for a walk in the park"], "играть": ["play football", "plays football", "played football"],
    "отдыхать": ["rest at home", "rests at home", "rested at home"], "говорить": ["speak Russian", "speaks Russian", "spoke Russian"],
    "смотреть": ["watch a film", "watches a film", "watched a film"], "звонить": ["call mum", "calls mum", "called mum"],
    "любить": ["love music", "loves music", "loved music"], "готовить": ["cook dinner", "cooks dinner", "cooked dinner"],
    "видеть": ["see the sea", "sees the sea", "saw the sea"], "ходить": ["go to school", "goes to school", "went to school"],
    "учить": ["learn new words", "learns new words", "learned new words"], "жить": ["live in Moscow", "lives in Moscow", "lived in Moscow"],
    "писать": ["write a letter", "writes a letter", "wrote a letter"], "пить": ["drink tea", "drinks tea", "drank tea"],
    "хотеть": ["want to sleep", "wants to sleep", "wanted to sleep"], "мочь": ["can help", "can help", "could help"],
    "идти": ["am walking home", "is walking home", "was walking home"], "ехать": ["am driving to work", "is driving to work", "was driving to work"],
    "есть": ["eat soup", "eats soup", "ate soup"]
  };
  var SUBJ_EN = { "я": "I", "ты": "you", "он": "he", "она": "she", "Антон": "Anton", "Анна": "Anna", "мы": "we", "вы": "you", "они": "they", "дети": "the children", "я (Иван)": "I (Ivan)", "я (Маша)": "I (Masha)" };
  function enPresent(subj, inf) {
    var e = VEN[inf]; if (!e) return "";
    var s = SUBJ_EN[subj] || subj, third = /^(он|она|Антон|Анна)$/.test(subj), v = third ? e[1] : e[0];
    if (inf === "идти" || inf === "ехать") v = subj === "я" ? e[0] : third ? e[1] : e[0].replace(/^am /, "are ");
    return s.charAt(0).toUpperCase() + s.slice(1) + " " + v + ".";
  }
  function presentItem(r, list) {
    var v = r.pick(list || VERBS), s = r.pick(SUBJ), form = v.pres[s[1]];
    return withEn(enPresent(s[0], v.inf), I(cap(s[0]) + " ___ (" + v.inf + ") " + v.compl + ".", form, VERB_RULE[v.type] + ": " + s[0] + " → " + form + (v.type === "irr" ? " (" + v.pres.join(", ") + ")" : "") + "."));
  }
  function withEn(en, it) { if (en) it.en = en; return it; }
  var PSUBJ = [["Антон", 0, "a man → -л"], ["он", 0, "he → -л"], ["Анна", 1, "a woman → -ла"], ["она", 1, "she → -ла"], ["мы", 3, "plural → -ли"], ["они", 3, "plural → -ли"], ["вы", 3, "вы is always plural → -ли"], ["я (Иван)", 0, "a man speaking → -л"], ["я (Маша)", 1, "a woman speaking → -ла"]];
  function pastItem(r) {
    var v = r.pick(VERBS), s = r.pick(PSUBJ), form = v.past[s[1]];
    return withEn(VEN[v.inf] ? "Yesterday " + (SUBJ_EN[s[0]] || s[0]) + " " + VEN[v.inf][2] + "." : "",
      I("Вчера " + s[0] + " ___ (" + v.inf + ") " + v.compl + ".", form, "Past tense: " + s[2] + ". " + v.inf + " → " + form + (v.type === "irr" ? " (irregular: " + v.past.join(", ") + ")" : "") + "."));
  }
  var PERF = [
    ["читать", "прочитать", "прочитаю прочитаешь прочитает прочитаем прочитаете прочитают", "книгу"], ["делать", "сделать", "сделаю сделаешь сделает сделаем сделаете сделают", "задание"],
    ["писать", "написать", "напишу напишешь напишет напишем напишете напишут", "письмо"], ["смотреть", "посмотреть", "посмотрю посмотришь посмотрит посмотрим посмотрите посмотрят", "фильм"],
    ["звонить", "позвонить", "позвоню позвонишь позвонит позвоним позвоните позвонят", "маме"], ["покупать", "купить", "куплю купишь купит купим купите купят", "хлеб"],
    ["говорить", "сказать", "скажу скажешь скажет скажем скажете скажут", "правду"], ["готовить", "приготовить", "приготовлю приготовишь приготовит приготовим приготовите приготовят", "ужин"]
  ];
  var BUDU = ["буду", "будешь", "будет", "будем", "будете", "будут"];
  var PERF_EN = { "читать": ["read the book", "reading"], "делать": ["do the task", "working on it"], "писать": ["write the letter", "writing"], "смотреть": ["watch the film", "watching films"],
    "звонить": ["call mum", "making calls"], "покупать": ["buy bread", "shopping"], "говорить": ["tell the truth", "talking"], "готовить": ["cook dinner", "cooking"] };
  function futureItem(r) {
    var p = r.pick(PERF), s = r.pick(SUBJ), se = SUBJ_EN[s[0]] || s[0], pe = PERF_EN[p[0]];
    if (r() < 0.5) return withEn("Tomorrow " + se + " will " + pe[0] + ".", I("Завтра " + s[0] + " ___ (" + p[1] + ", perfective) " + p[3] + ".", p[2].split(" ")[s[1]], "Perfective future = conjugate the perfective verb: " + p[1] + " → " + p[2].split(" ")[s[1]] + ". Never «буду» + perfective."));
    return withEn("Tomorrow " + se + " will be " + pe[1] + " all day.", I("Завтра " + s[0] + " ___ (" + p[0] + ", imperfective) весь день.", BUDU[s[1]] + " " + p[0], "Imperfective future = быть + infinitive: " + BUDU[s[1]] + " " + p[0] + "."));
  }
  var IMPER = [
    ["читать", "читай", "vowel stem (чита-ют) → -й"], ["слушать", "слушай", "vowel stem → -й"], ["делать", "делай", "vowel stem → -й"], ["гулять", "гуляй", "vowel stem → -й"],
    ["отдыхать", "отдыхай", "vowel stem → -й"], ["говорить", "говори", "consonant stem, stressed ending → -и"], ["смотреть", "смотри", "consonant stem, stressed ending → -и"],
    ["звонить", "звони", "stressed ending → -и"], ["писать", "пиши", "пиш-ут → -и"], ["сказать", "скажи", "скаж-ут → -и"], ["помочь", "помоги", "помог-ут → -и"],
    ["купить", "купи", "stressed ending → -и"], ["повторить", "повтори", "stressed ending → -и"], ["ответить", "ответь", "stress on the stem → -ь"], ["открыть", "открой", "откро-ют → -й"],
    ["закрыть", "закрой", "закро-ют → -й"], ["готовить", "готовь", "stress on the stem → -ь"], ["сесть", "сядь", "irregular"], ["встать", "встань", "irregular"],
    ["дать", "дай", "irregular"], ["есть", "ешь", "irregular"], ["пить", "пей", "irregular"], ["взять", "возьми", "irregular"], ["прочитать", "прочитай", "vowel stem → -й"],
    ["написать", "напиши", "напиш-ут → -и"], ["рассказать", "расскажи", "расскаж-ут → -и"], ["позвонить", "позвони", "stressed ending → -и"], ["ждать", "жди", "жд-ут → -и"], ["идти", "иди", "ид-ут → -и"]
  ];
  function imperItem(r) {
    var v = r.pick(IMPER), vy = r() < 0.45, f = vy ? v[1] + "те" : v[1];
    return I("___ (" + v[0] + ", " + (vy ? "вы" : "ты") + ")" + (vy ? ", пожалуйста." : "!"), f, "Imperative: " + v[2] + (vy ? "; for вы add -те" : "") + " → " + f + ".");
  }
  var OVA = [["рисовать", "рису"], ["танцевать", "танцу"], ["фотографировать", "фотографиру"], ["советовать", "совету"], ["путешествовать", "путешеству"], ["участвовать", "участву"],
             ["чувствовать", "чувству"], ["рекомендовать", "рекоменду"], ["организовать", "организу"], ["пробовать", "пробу"], ["использовать", "использу"], ["требовать", "требу"]];
  var END1 = ["ю", "ешь", "ет", "ем", "ете", "ют"];
  function ovaItem(r) {
    var v = r.pick(OVA), s = r.pick(SUBJ), f = v[1] + END1[s[1]];
    return I(cap(s[0]) + " ___ (" + v[0] + ").", f, "-ова- / -ева- changes to -у-: " + v[0] + " → " + v[1] + "-; " + s[0] + " → " + f + ".");
  }
  var MODAL = { "хотеть": "хочу хочешь хочет хотим хотите хотят", "мочь": "могу можешь может можем можете могут" };
  function modalItem(r) {
    var v = r.pick(["хотеть", "мочь"]), s = r.pick(SUBJ), f = MODAL[v].split(" ")[s[1]];
    return I(cap(s[0]) + " ___ (" + v + ") " + (v === "хотеть" ? r.pick(["чай", "спать", "гулять", "в кино"]) : r.pick(["помочь", "прийти", "поговорить"])) + ".", f, v + ": " + MODAL[v].split(" ").join(", ") + ".");
  }

  /* ---------- other generators ---------- */
  var GENDER_WORDS = "стол:m книга:f окно:n музей:m неделя:f море:n ночь:f день:m имя:n время:n словарь:m тетрадь:f здание:n машина:f чай:m дверь:f кофе:m папа:m дедушка:m мама:f город:m школа:f письмо:n дом:m площадь:f учитель:m портфель:m соль:f слово:n кино:n метро:n лампа:f телефон:m семья:f газета:f зеркало:n яблоко:n кровать:f рубль:m мать:f дочь:f конь:m путь:m пальто:n поле:n";
  var GENDER_LIST = GENDER_WORDS.split(" ").map(function (x) { return x.split(":"); });
  function genderItem(r) {
    var w = r.pick(GENDER_LIST), L = w[0], g = w[1], why;
    if (/ь$/.test(L)) why = "nouns in -ь must be learned: " + L + " is " + GENDER_EN[g];
    else if (/мя$/.test(L)) why = "nouns in -мя are neuter";
    else if (L === "папа" || L === "дедушка") why = "a man → masculine, even with -а";
    else if (L === "кофе") why = "кофе is traditionally masculine";
    else if (L === "кино" || L === "метро" || L === "пальто") why = "foreign words in -о are neuter";
    else if (/[ая]$/.test(L)) why = "-а / -я → feminine";
    else if (/[ое]$/.test(L)) why = "-о / -е → neuter";
    else why = "consonant or -й → masculine";
    return M(L, [{ m: "он", f: "она", n: "оно" }[g]].concat({ m: ["она", "оно"], f: ["он", "оно"], n: ["он", "она"] }[g]), cap(why) + ".");
  }
  function pluralItem(r) {
    var n = r.pick(NOUNS.filter(function (x) { return x.pl; }));
    return I(n.nom + " → ___ (plural)", n.pl[0], n.irrPl ? "Irregular plural: " + n.nom + " → " + n.pl[0] + "." : "Nominative plural: " + n.nom + " → " + n.pl[0] + (/[гкхжшщч][иа]?$/.test(n.nom) ? " (after г, к, х, ж, ш, щ, ч write и)" : "") + ".");
  }
  function possItem(r, words) {
    var w = r.pick(words), n = r.pick(NOUNS.filter(function (x) { return x.tags.indexOf("v") < 0 && x.tags.indexOf("n") < 0; })), pl = n.pl && r() < 0.3;
    var g = pl ? "p" : n.g, right = possForm(w, g, "nom", false), all = ["m", "f", "n", "p"].map(function (x) { return possForm(w, x, "nom", false); });
    return M("___ " + (pl ? n.pl[0] : n.nom), [right].concat(all.filter(function (x) { return x !== right; })),
      (pl ? n.pl[0] + " is plural" : n.nom + " is " + GENDER_EN[n.g]) + " → " + right + ".");
  }
  function ktoItem(r) {
    var n = r.pick(NOUNS.filter(function (x) { return x.tags.indexOf("fd") < 0; })), who = n.anim;
    return M("___ это? — Это " + n.nom + ".", who ? ["Кто", "Что", "Где"] : ["Что", "Кто", "Где"], who ? n.nom + " is a person or an animal → кто." : n.nom + " is a thing or a place → что.");
  }
  function pronounItem(r) {
    var n = r.pick(NOUNS.filter(function (x) { return x.tags.indexOf("t") > -1 || x.tags.indexOf("v") > -1; })), pl = n.pl && r() < 0.25;
    var a = r.pick(ADJS.filter(function (x) { return x[2].indexOf("t") > -1; })), g = pl ? "p" : n.g;
    var right = { m: "Он", f: "Она", n: "Оно", p: "Они" }[g];
    return M("Это " + (pl ? n.pl[0] : n.nom) + ". ___ " + adjForm(a[0], a[1], g, "nom", false) + ".", [right].concat(["Он", "Она", "Оно", "Они"].filter(function (x) { return x !== right; }).slice(0, 2)),
      (pl ? "Plural" : cap(GENDER_EN[n.g])) + " noun → " + right.toLowerCase() + ".");
  }
  function adjAgreeItem(r) {
    var n = r.pick(NOUNS.filter(function (x) { return adjsFor(x).length && x.nom !== "Москва" && x.nom !== "Россия"; })), pl = n.pl && r() < 0.3, a = r.pick(adjsFor(n)), g = pl ? "p" : n.g;
    var f = adjForm(a[0], a[1], g, "nom", false);
    return I("Это ___ (" + a[0] + ") " + (pl ? n.pl[0] : n.nom) + ".", f, (pl ? "Plural" : cap(GENDER_EN[n.g])) + " noun → " + f + " (" + ADJ_TYPE_EN[a[1]] + ").");
  }
  var ADV = [["хороший", "хорошо"], ["плохой", "плохо"], ["быстрый", "быстро"], ["медленный", "медленно"], ["громкий", "громко"], ["тихий", "тихо"], ["красивый", "красиво"],
             ["правильный", "правильно"], ["весёлый", "весело"], ["спокойный", "спокойно"], ["интересный", "интересно"], ["прекрасный", "прекрасно"]];
  function advItem(r) {
    var a = r.pick(ADV);
    if (r() < 0.5) return I(r.pick(["Он говорит ___ (", "Она поёт ___ (", "Мы работаем ___ (", "Ты читаешь ___ ("]) + a[0] + ").", a[1], "Describes HOW the action happens → adverb in -о: " + a[1] + ".");
    a = r.pick([["хороший", "хорошо"], ["плохой", "плохо"], ["красивый", "красиво"], ["прекрасный", "прекрасно"], ["интересный", "интересно"]]);
    var n = r.pick(NOUNS.filter(function (x) { return x.tags.indexOf(a[0] === "интересный" ? "media" : "t") > -1; })), type = /[гкх]ий$/.test(a[0]) ? "K" : /[жшчщ]ий$/.test(a[0]) ? "SH" : /ой$/.test(a[0]) ? "O" : "H";
    var f = adjForm(a[0], type, n.g, "nom", false);
    return I("Это ___ (" + a[0] + ") " + n.nom + ".", f, "Describes the noun " + n.nom + " (" + GENDER_EN[n.g] + ") → adjective: " + f + ".");
  }
  var NAMES = [["Анна", "Анны"], ["Иван", "Ивана"], ["Мария", "Марии"], ["Олег", "Олега"], ["Ольга", "Ольги"], ["Антон", "Антона"], ["Маша", "Маши"], ["Дима", "Димы"], ["Лена", "Лены"], ["Сергей", "Сергея"]];
  function whoseItem(r) {
    if (r() < 0.5) {
      var n = r.pick(NOUNS.filter(function (x) { return x.tags.indexOf("t") > -1; })), pl = n.pl && r() < 0.3, g = pl ? "p" : n.g;
      var right = { m: "Чей", f: "Чья", n: "Чьё", p: "Чьи" }[g];
      return M("___ это " + (pl ? n.pl[0] : n.nom) + "?", [right].concat(["Чей", "Чья", "Чьё", "Чьи"].filter(function (x) { return x !== right; })), (pl ? "Plural" : cap(GENDER_EN[n.g])) + " → " + right.toLowerCase() + ".");
    }
    var nm = r.pick(NAMES), t = r.pick(NOUNS.filter(function (x) { return x.tags.indexOf("t") > -1; }));
    return I("Это " + t.nom + " ___ (" + nm[0] + ").", nm[1], "The owner goes in the genitive: " + nm[0] + " → " + nm[1] + ".");
  }
  function gdeItem(r) {
    var n = r.pick(NOUNS.filter(function (x) { return x.tags.indexOf("v") > -1 || x.tags.indexOf("n") > -1; })), v = n.tags.indexOf("v") > -1, k = Math.floor(r() * 3);
    if (k === 0) return I("Куда ты идёшь? — " + (v ? "В" : "На") + " ___ (" + n.nom + ").", n.sg[3], "Куда? → " + (v ? "в" : "на") + " + accusative: " + n.sg[3] + ".");
    if (k === 1) return I("Где ты сейчас? — " + (v ? "В" : "На") + " ___ (" + n.nom + ").", n.sg[5], "Где? → " + (v ? "в" : "на") + " + prepositional: " + n.sg[5] + ".");
    return I("Откуда ты идёшь? — " + (v ? "Из" : "С") + " ___ (" + n.nom + ").", n.sg[1], "Откуда? → " + (v ? "из" : "с") + " + genitive (" + (v ? "в ↔ из" : "на ↔ с") + "): " + n.sg[1] + ".");
  }
  var DATPRON = [["я", "мне"], ["ты", "тебе"], ["он", "ему"], ["она", "ей"], ["мы", "нам"], ["вы", "вам"], ["они", "им"]];
  function likeItem(r) {
    var d = r.pick(DATPRON), n = r.pick(NOUNS.filter(function (x) { return (x.tags.indexOf("t") > -1 || x.tags.indexOf("an") > -1 || x.tags.indexOf("v") > -1) && x.pl; })), pl = r() < 0.5;
    if (r() < 0.5) return I("___ (" + d[0] + ") нравится " + n.nom + ".", d[1], "The person who likes is in the dative: " + d[0] + " → " + d[1] + ".");
    return I(cap(d[1]) + " ___ (нравиться) " + (pl ? "эти " + n.pl[0] : (n.g === "m" ? "этот " : n.g === "f" ? "эта " : "это ") + n.nom) + ".", pl ? "нравятся" : "нравится",
      "The verb agrees with the thing you like: " + (pl ? "plural → нравятся." : "singular → нравится."));
  }
  var SHORT = { "занят": ["занят", "занята", "занято", "заняты"], "свободен": ["свободен", "свободна", "свободно", "свободны"], "должен": ["должен", "должна", "должно", "должны"],
                "рад": ["рад", "рада", null, "рады"], "готов": ["готов", "готова", "готово", "готовы"] };
  var SSUB = [["Антон", 0], ["Анна", 1], ["мама", 1], ["папа", 0], ["мы", 3], ["вы", 3], ["они", 3], ["студенты", 3], ["Маша", 1], ["Олег", 0]];
  function shortItem(r) {
    var k = r.pick(Object.keys(SHORT)), s = r.pick(SSUB), f = SHORT[k][s[1]];
    var tail = { "занят": " сегодня.", "свободен": " вечером.", "должен": " работать.", "рад": " вас видеть.", "готов": "?" }[k];
    return M(cap(s[0]) + " ___" + tail, uniq([f].concat(SHORT[k].filter(function (x) { return x && x !== f; }))).slice(0, 3),
      ["masculine", "feminine", "neuter", "plural"][s[1]] + " subject → " + f + (s[0] === "вы" ? " (вы always takes the plural)" : "") + ".");
  }
  var DVERB = [["помогаю", "помогать"], ["звоню", "звонить"], ["пишу письмо", "писать"], ["дарю цветы", "дарить"], ["отвечаю", "отвечать"], ["показываю фото", "показывать"], ["советую книгу", "советовать"], ["обещаю помочь", "обещать"]];
  function dverbItem(r) {
    var v = r.pick(DVERB), n = r.pick(nouns("p")), ph = phrase(r, n, "dat", false, { adj: r() < 0.4 });
    return I("Я " + v[0] + " ___ (" + ph.base + ").", ph.text, v[1] + " кому? → dative. " + ph.note + ".");
  }
  var COMP = [["быстрый", "быстрее", 0], ["интересный", "интереснее", 0], ["тёплый", "теплее", 0], ["холодный", "холоднее", 0], ["трудный", "труднее", 0], ["умный", "умнее", 0],
              ["сильный", "сильнее", 0], ["новый", "новее", 0], ["красивый", "красивее", 0], ["медленный", "медленнее", 0], ["длинный", "длиннее", 0], ["хороший", "лучше", 1],
              ["плохой", "хуже", 1], ["большой", "больше", 1], ["маленький", "меньше", 1], ["дорогой", "дороже", 1], ["дешёвый", "дешевле", 1], ["высокий", "выше", 1], ["низкий", "ниже", 1],
              ["молодой", "моложе", 1], ["старый", "старше", 1], ["лёгкий", "легче", 1], ["простой", "проще", 1], ["громкий", "громче", 1], ["тихий", "тише", 1], ["близкий", "ближе", 1],
              ["далёкий", "дальше", 1], ["короткий", "короче", 1], ["широкий", "шире", 1], ["богатый", "богаче", 1], ["жаркий", "жарче", 1]];
  function compItem(r) {
    var c = r.pick(COMP);
    return I(c[0] + " → ___ (comparative)", c[1], c[2] ? "Special form: " + c[0] + " → " + c[1] + "." : "Regular comparative: stem + -ее → " + c[1] + ".");
  }
  var NUMN = [["книга", "книги", "книг"], ["стол", "стола", "столов"], ["студент", "студента", "студентов"], ["рубль", "рубля", "рублей"], ["день", "дня", "дней"], ["неделя", "недели", "недель"],
              ["окно", "окна", "окон"], ["сестра", "сестры", "сестёр"], ["брат", "брата", "братьев"], ["час", "часа", "часов"], ["минута", "минуты", "минут"], ["машина", "машины", "машин"]];
  function numForm(k) { var a = k % 100, b = k % 10; if (a >= 11 && a <= 14) return 2; if (b === 1) return 0; if (b >= 2 && b <= 4) return 1; return 2; }
  var NUM_WHY = ["ends in 1 → nominative singular", "ends in 2, 3, 4 → genitive singular", "5–20 (and 11–14) or ends in 0, 5–9 → genitive plural"];
  function numItem(r) {
    var k = r.pick([1, 2, 3, 4, 5, 7, 11, 12, 14, 15, 20, 21, 22, 23, 25, 31, 34, 40, 41, 52, 100, 101, 102, 111, 115]);
    if (r() < 0.3) { var yrs = ["год", "года", "лет"][numForm(k)]; return M("Мне " + k + " ___.", [yrs].concat(["год", "года", "лет"].filter(function (x) { return x !== yrs; })), k + " " + NUM_WHY[numForm(k)] + ": " + k + " " + yrs + "."); }
    var n = r.pick(NUMN), f = n[numForm(k)];
    return I(k + " ___ (" + n[0] + ")", f, k + " " + NUM_WHY[numForm(k)] + " → " + f + ".");
  }
  var KFR = [["Это {n}, ___ я вижу каждый день.", "acc", "видеть кого? → accusative"], ["Это {n}, о ___ я часто думаю.", "pre", "думать о ком? → prepositional"],
             ["Это {n}, ___ я звоню каждый день.", "dat", "звонить кому? → dative"], ["Это {n}, с ___ я гуляю каждый день.", "ins", "гулять с кем? → instrumental"],
             ["Это {n}, у ___ есть машина.", "gen", "у кого? → genitive"], ["Это {n}, ___ живёт рядом.", "nom", "subject of живёт → nominative"]];
  function kotItem(r) {
    var fr = r.pick(KFR), n = r.pick(fr[1] === "acc" || fr[1] === "nom" || fr[1] === "pre" ? nouns("p").concat(nouns("an")) : nouns("p")), pl = n.pl && r() < 0.3, g = pl ? "p" : n.g;
    var f = adjForm("который", "H", g, fr[1], n.anim);
    var others = uniq(["nom", "acc", "gen", "dat", "ins", "pre"].map(function (c) { return adjForm("который", "H", g, c, n.anim); })).filter(function (x) { return x !== f; });
    var sent = fr[0].replace("{n}", pl ? n.pl[0] : n.nom); if (pl && fr[1] === "nom") sent = sent.replace("живёт", "живут");
    return M(sent, [f].concat(r.shuffle(others).slice(0, 2)), (pl ? n.pl[0] + " is plural" : n.nom + " is " + GENDER_EN[n.g]) + " (gender/number of который); " + fr[2] + " → " + f + ".");
  }

  /* ---------- generators per topic ---------- */
  function mix(fns) { return function (r) { return r.pick(fns)(r); }; }
  RWA.GEN = {
    "a1-gender": genderItem, "a1-plural": pluralItem, "a1-present": function (r) { return presentItem(r); },
    "a1-possessive": function (r) { return possItem(r, ["мой", "твой", "наш", "ваш"]); }, "a1-demonstratives": function (r) { return possItem(r, ["этот", "тот"]); },
    "a1-kto-chto": ktoItem, "a1-pronouns": pronounItem,
    "a1-prepositional": function (r) { return caseItem(r, "pre", { mc: r() < 0.3 }); },
    "a2-accusative": function (r) { return caseItem(r, "acc", { mc: r() < 0.3 }); }, "a2-genitive": function (r) { return caseItem(r, "gen", { mc: r() < 0.3 }); },
    "a2-dative": function (r) { return caseItem(r, "dat", { mc: r() < 0.3 }); }, "a2-instrumental": function (r) { return caseItem(r, "ins", { mc: r() < 0.3 }); },
    "a2-prep-adjectives": function (r) { return caseItem(r, "pre", { adj: true, plural: r() < 0.25 }); },
    "a2-past": pastItem, "a2-future": futureItem, "a2-adjectives": adjAgreeItem, "a2-adverbs": advItem, "a2-ova-verbs": ovaItem, "a2-want-can": modalItem,
    "a2-whose": whoseItem, "a2-gde-kuda": gdeItem, "a2-like-love": likeItem, "a2-short-forms": shortItem, "a2-dative-verbs": dverbItem,
    "b1-imperative": imperItem, "b1-comparative": compItem, "b1-kotoryj": kotItem, "b2-numerals": numItem,
    "case-overview": whichCaseItem,
    "case-nom": function (r) { return r() < 0.5 ? pluralItem(r) : caseItem(r, "nom", { adj: true }); },
    "case-gen": function (r) { return caseItem(r, "gen", { adj: r() < 0.7, plural: r() < 0.3, mc: r() < 0.2 }); },
    "case-dat": function (r) { return caseItem(r, "dat", { adj: r() < 0.7, plural: r() < 0.3, mc: r() < 0.2 }); },
    "case-acc": function (r) { return caseItem(r, "acc", { adj: r() < 0.7, plural: r() < 0.3, mc: r() < 0.2 }); },
    "case-ins": function (r) { return caseItem(r, "ins", { adj: r() < 0.7, plural: r() < 0.3, mc: r() < 0.2 }); },
    "case-pre": function (r) { return caseItem(r, "pre", { adj: r() < 0.7, plural: r() < 0.3, mc: r() < 0.2 }); },
    "case-plural": function (r) { return caseItem(r, r.pick(["gen", "dat", "ins", "pre", "acc"]), { plural: "only" }); },
    "case-adjectives": function (r) { return caseItem(r, r.pick(["gen", "dat", "acc", "ins", "pre"]), { adj: true, plural: r() < 0.25 }); }
  };

  /* build the set of 20 for a topic on day n */
  RWA.buildSet = function (t, n) {
    var r = RNG(seedOf(t.id + "#" + n));
    if (n <= 1) return t.items.slice();
    var gen = RWA.GEN[t.id];
    if (!gen) return r.shuffle(t.items);
    var out = [], seen = {}, guard = 0;
    while (out.length < 20 && guard++ < 400) {
      var it = gen(r), key = it.q + "|" + (it.a ? it.a[0] : it.o[0]);
      if (seen[key]) continue; seen[key] = 1; out.push(it);
    }
    return out;
  };
  RWA.hasGenerator = function (t) { return !!RWA.GEN[t.id]; };
  RWA.bank = { nouns: NOUNS, verbs: VERBS };
})();
