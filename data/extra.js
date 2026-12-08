/* ===== Extra topics: alphabet, connecting words, introductory words, advanced motion verbs ===== */

/* ---------- A1: Alphabet & pronunciation ---------- */
topic({ id: "a1-alphabet", level: "A1", icon: "🔤",
  title: { en: "Alphabet & pronunciation", ru: "Алфавит и произношение" },
  ins: { en: "Choose the correct answer.", ru: "Выберите правильный ответ." },
  tip: { en: "Russian spelling is mostly phonetic. Learn the 33 letters, watch out for the “false friends” (В, Н, Р, С, У, Х), and remember three rules: stress changes vowels, voiced consonants go voiceless at the end of a word, and some letters are silent.",
         ru: "33 буквы, «ложные друзья» (В, Н, Р, С, У, Х), редукция безударных гласных, оглушение на конце слова, непроизносимые согласные." },
  items: [
    M("Which letter sounds like English “v”?", ["В", "Б", "Н"]),
    M("Which letter sounds like English “n”?", ["Н", "П", "И"]),
    M("Which letter sounds like a rolled “r”?", ["Р", "П", "Г"]),
    M("Which letter sounds like English “s”?", ["С", "Ш", "З"]),
    M("Which letter sounds like “oo” in “food”?", ["У", "Ю", "Ы"]),
    M("How do you pronounce «молоко»?", ["[malaKO]", "[moloKO]", "[MOloko]"], "Unstressed о sounds like a short [a]."),
    M("How do you pronounce «хлеб»?", ["[khlyep]", "[khlyeb]", "[hleb]"], "A voiced consonant at the end of a word becomes voiceless: б → [p]."),
    M("How do you pronounce «город»?", ["[GOrat]", "[GOrod]", "[goROD]"]),
    M("How do you pronounce «сегодня»?", ["[sivODnya]", "[segODnya]", "[SEgodnya]"], "In -ого / -его and сегодня, г sounds like [v]."),
    M("How do you pronounce «что»?", ["[shto]", "[chto]", "[sto]"]),
    M("How does -тся in «учится» sound?", ["[tsa]", "[tsya]", "[t-sya]"]),
    M("Which letter is silent in «здравствуйте»?", ["the first в", "д", "т"]),
    M("Which letter is silent in «солнце»?", ["л", "н", "ц"]),
    M("Which letter has no sound and makes the consonant before it soft?", ["ь", "ъ", "ы"]),
    M("Which letter is always stressed?", ["ё", "е", "о"]),
    M("Which consonants are always hard?", ["ж, ш, ц", "ч, щ, й", "б, в, г"]),
    M("Which consonants are always soft?", ["ч, щ, й", "ж, ш, ц", "к, г, х"]),
    M("How do you pronounce «вокзал»?", ["[vagZAL]", "[vokZAL]", "[vakSAL]"], "A voiceless consonant before a voiced one becomes voiced: к → [g]."),
    M("Unstressed «е» and «я» sound like…", ["a short [i]", "[ye]", "[o]"]),
    M("How do you pronounce «жизнь»?", ["[zhyzn']", "[zhizn]", "[zheezn']"], "ж is always hard, so и after it sounds like ы.")
  ]});

theory("a1-alphabet", [
  H("The 33 letters"),
  TBL(["Letter", "Sound", "Example", "Letter", "Sound", "Example"], [
    ["А а", "a — father", "мама [MAma]", "<b class=\"l\">Р р</b>", "rolled r", "рука [ruKA]"],
    ["Б б", "b — book", "банк [bank]", "<b class=\"l\">С с</b>", "s — sun", "сок [sok]"],
    ["В в", "v — very", "вода [vaDA]", "<b class=\"l\">Т т</b>", "t — stop", "тут [tut]"],
    ["Г г", "g — go", "город [GOrat]", "<b class=\"l\">У у</b>", "oo — food", "улица [Ulitsa]"],
    ["Д д", "d — dog", "дом [dom]", "<b class=\"l\">Ф ф</b>", "f — fun", "фото [FOta]"],
    ["Е е", "ye — yes", "нет [nyet]", "<b class=\"l\">Х х</b>", "kh — loch", "хлеб [khlyep]"],
    ["Ё ё", "yo — yonder", "ёлка [YOLka]", "<b class=\"l\">Ц ц</b>", "ts — cats", "цирк [tsyrk]"],
    ["Ж ж", "zh — measure", "жена [zheNA]", "<b class=\"l\">Ч ч</b>", "ch — chair", "чай [chay]"],
    ["З з", "z — zoo", "зима [ziMA]", "<b class=\"l\">Ш ш</b>", "sh — shut", "школа [SHKOla]"],
    ["И и", "ee — see", "игра [iGRA]", "<b class=\"l\">Щ щ</b>", "long soft sh", "борщ [borshch]"],
    ["Й й", "y — boy", "мой [moy]", "<b class=\"l\">Ъ ъ</b>", "no sound (hard sign)", "подъезд"],
    ["К к", "k — sky", "кот [kot]", "<b class=\"l\">Ы ы</b>", "i in “bill”, tongue back", "ты [ty]"],
    ["Л л", "l", "лампа [LAMpa]", "<b class=\"l\">Ь ь</b>", "no sound (soft sign)", "мать [mat']"],
    ["М м", "m — mom", "мама [MAma]", "<b class=\"l\">Э э</b>", "e — bed", "это [Eta]"],
    ["Н н", "n — no", "нос [nos]", "<b class=\"l\">Ю ю</b>", "yu — you", "юг [yuk]"],
    ["О о", "o — more (stressed)", "окно [akNO]", "<b class=\"l\">Я я</b>", "ya — yard", "яблоко [YAbloka]"],
    ["П п", "p — spin", "папа [PApa]", "", "", ""]
  ]),
  NOTE("In the brackets: CAPITAL letters = stressed syllable, <b>'</b> = soft consonant, kh = Scottish “loch”, zh = s in “measure”."),
  H("Learn the letters in three groups"),
  CARDS([
    ["1. Same look, same sound", "А, К, М, О, Т → you can already read КОТ, ТОМ, МАМА"],
    ["2. False friends ⚠️", "В = v, Н = n, Р = r, С = s, У = oo, Х = kh, Е = ye"],
    ["3. New shapes", "Б, Г, Д, Ж, З, И, Й, Л, П, Ф, Ц, Ч, Ш, Щ, Ъ, Ы, Ь, Э, Ю, Я, Ё"]
  ]),
  P("Warm-up — words you already know: банк, парк, кафе, метро, такси, театр, футбол, ресторан."),
  H("Hard and soft vowels"),
  TBL(["Hard", "Soft", "Soft vowel at the start", "Examples"], [
    ["а", "<b class=\"l\">я</b>", "ya", "рад → ряд; яблоко"], ["э", "<b class=\"l\">е</b>", "ye", "это; нет"], ["ы", "<b class=\"l\">и</b>", "ee", "был → бил"],
    ["о", "<b class=\"l\">ё</b>", "yo", "все → всё; ёлка"], ["у", "<b class=\"l\">ю</b>", "yu", "лук → люк; юг"]
  ]),
  CARDS([
    ["Job 1: soften", "After a consonant, я, е, ё, ю, и make it soft: нет [n'et], люблю [l'ubl'u]"],
    ["Job 2: add [y]", "At the start of a word, after a vowel, ь or ъ: яблоко [YAbloka], моя [maYA], семья [simYA]"]
  ]),
  H("Consonants: voiced and voiceless"),
  TBL(["Voiced", "б", "в", "г", "д", "ж", "з"], [["Voiceless", "п", "ф", "к", "т", "ш", "с"]]),
  CARDS([
    ["Always hard", "<b>ж, ш, ц</b> — и after them sounds like ы: жизнь [zhyzn'], цирк [tsyrk]"],
    ["Always soft", "<b>ч, щ, й</b> — even before а, у: чай [chay], щука [SHCHUka]"]
  ]),
  H("Stress and vowel reduction"),
  P("Every word has <b>one</b> stressed syllable, and it has to be learned with the word. <b>Ё</b> is always stressed. In unstressed syllables vowels get weaker:"),
  TBL(["Rule", "Word", "Sounds like"], [
    ["unstressed о, а → short [a]", "молоко, вода, хорошо", "[malaKO], [vaDA], [kharaSHO]"],
    ["unstressed е, я → short [i]", "сестра, язык, река", "[sisTRA], [yiZYK], [riKA]"]
  ]),
  NOTE("Stress can change the meaning: <b>за́</b>мок (castle) — зам<b>о́</b>к (lock); <b>до́</b>ма (at home) — дом<b>а́</b> (houses)."),
  H("Consonants change their sound"),
  TBL(["Rule", "Examples"], [
    ["voiced → voiceless at the end of a word", "хлеб [khlyep], друг [druk], глаз [glas], нож [nosh]"],
    ["voiced → voiceless before a voiceless consonant", "ложка [LOSHka], лодка [LOTka], вторник [FTORnik]"],
    ["voiceless → voiced before a voiced consonant", "вокзал [vagZAL], футбол [fudBOL], сделать [ZDYElat']"]
  ]),
  H("Special combinations"),
  TBL(["Spelling", "Sounds like", "Examples"], [
    ["-ого, -его", "г = [v]", "нового [NOvava], его [yiVO], сегодня [sivODnya]"],
    ["-тся, -ться", "[tsa]", "учится [UCHitsa], учиться [uchItsa]"],
    ["что, чтобы", "ч = [sh]", "что [shto], чтобы [SHTObi]"],
    ["-чн- in some words", "[shn]", "конечно [kaNYEshna], скучно [SKUshna]"],
    ["сч, зч, жч", "long щ", "счастье [SHCHAst'ye], мужчина [mushCHIna]"]
  ]),
  H("Silent letters"),
  CHIPS(["здра<s>в</s>ствуйте", "со<s>л</s>нце", "сер<s>д</s>це", "чу<s>в</s>ство", "праз<s>д</s>ник", "лес<s>т</s>ница", "грус<s>т</s>ный", "поз<s>д</s>но"]),
  H("ь and ъ"),
  CARDS([
    ["ь — soft sign", "1) softens: мат → мать, брат → брать<br>2) separates: семья [simYA], платье [PLAT'ye]"],
    ["ъ — hard sign", "only after a prefix, before е, ё, ю, я: объяснить, подъезд, съесть"]
  ]),
  WARN("Common mistakes: reading В as B, Н as H, Р as P, С as K, У as Y · saying “voda” instead of [vaDA] · ignoring soft consonants (мат ≠ мать) · reading ы as и (ты ≠ ти).")
]);

/* ---------- A2: Connecting words ---------- */
topic({ id: "a2-connectors", level: "A2", icon: "🔗",
  title: { en: "Connecting words", ru: "Слова-связки" },
  ins: { en: "Choose the right connecting word.", ru: "Выберите подходящее слово-связку." },
  tip: { en: "и (and), а (and/whereas — contrast), но (but), или (or); потому что (because), поэтому (so), чтобы (in order to), если (if), хотя (although); сначала → потом → наконец.",
         ru: "и, а, но, или; потому что, поэтому, чтобы, если, хотя; сначала → потом → наконец." },
  items: [
    M("Я живу в Лондоне, ___ моя сестра живёт в Москве.", ["а", "и", "но"], "а = contrast between two different things."),
    M("Я хочу пить, ___ у меня нет воды.", ["но", "а", "или"]),
    M("Ты хочешь чай ___ кофе?", ["или", "и", "а"]),
    M("Я дома, ___ идёт дождь.", ["потому что", "поэтому", "чтобы"], "потому что = because (the reason)."),
    M("У меня нет машины, ___ я еду на метро.", ["поэтому", "потому что", "хотя"], "поэтому = so (the result)."),
    M("Мы дома из-за ___.", ["дождя", "дождь", "дождём"], "из-за + genitive."),
    M("Я учу русский, ___ жить в России.", ["чтобы", "потому что", "что"]),
    M("Я знаю, ___ он дома.", ["что", "чтобы", "если"]),
    M("___ у тебя есть время, давай погуляем.", ["Если", "Когда", "Хотя"]),
    M("Я читаю, ___ ты готовишь.", ["пока", "после", "до"]),
    M("___ было холодно, мы гуляли.", ["Хотя", "Потому что", "Если"]),
    M("Это дорого, ___ хорошо.", ["зато", "поэтому", "или"], "зато = but on the plus side."),
    M("___ я пью кофе, потом иду на работу.", ["Сначала", "Наконец", "Поэтому"]),
    M("___ мы дома!", ["Наконец", "Сначала", "Потом"]),
    M("Я ___ люблю музыку. (me too)", ["тоже", "ещё", "только"]),
    M("Хочешь ___ чаю? (more)", ["ещё", "тоже", "уже"]),
    M("У меня ___ одна ручка. (only)", ["только", "тоже", "ещё"]),
    M("Я ___ пью чай утром. (always)", ["всегда", "никогда", "иногда"]),
    M("Я ___ не пью кофе. (never)", ["никогда", "всегда", "иногда"], "никогда + не."),
    M("Он ___ не дома. (not yet)", ["ещё", "уже", "тоже"])
  ]});

theory("a2-connectors", [
  H("Basic connectors"),
  TBL(["Russian", "English", "Example"], [
    ["и", "and", "Я читаю <b>и</b> пишу."], ["а", "and / whereas (contrast)", "Я живу в Лондоне, <b>а</b> сестра — в Москве."],
    ["но", "but", "Я хочу пить, <b>но</b> у меня нет воды."], ["или", "or", "Чай <b>или</b> кофе?"],
    ["тоже", "also, too", "Я <b>тоже</b> люблю музыку."], ["ещё", "more, still", "Хочешь <b>ещё</b> чаю?"], ["только", "only", "У меня <b>только</b> одна ручка."]
  ]),
  NOTE("<b>и, а or но?</b> и joins similar ideas; а compares two different things; но shows something unexpected."),
  H("Reason, result, purpose"),
  FLOW(["Reason<br><b>потому что</b> / из-за + gen.", "Result<br><b>поэтому</b>", "Purpose<br><b>чтобы</b> + infinitive"]),
  EX([["Я дома, потому что идёт дождь.", "I’m home because it’s raining."], ["Идёт дождь, поэтому я дома.", "It’s raining, so I’m home."], ["Я учу русский, чтобы жить в России.", "I study Russian in order to live in Russia."]]),
  H("Conditions, time and contrast"),
  TBL(["Russian", "English", "Example"], [
    ["если", "if", "<b>Если</b> есть время, давай погуляем."], ["когда", "when", "<b>Когда</b> я дома, я читаю."],
    ["пока", "while", "Я читаю, <b>пока</b> ты готовишь."], ["после / до + gen.", "after / before", "<b>После</b> урока я иду домой."],
    ["хотя", "although", "<b>Хотя</b> было холодно, мы гуляли."], ["зато", "but on the plus side", "Дорого, <b>зато</b> хорошо."],
    ["однако", "however (formal)", "Он молодой, <b>однако</b> умный."], ["всё-таки", "still, all the same", "Я <b>всё-таки</b> пойду."]
  ]),
  H("Telling a story in order"),
  FLOW(["сначала<br><small>first</small>", "потом / затем<br><small>then</small>", "после этого<br><small>after that</small>", "наконец<br><small>finally</small>"]),
  H("How often?"),
  FLOW(["всегда", "обычно", "часто", "иногда", "редко", "никогда не"]),
  WARN("Никогда needs <b>не</b>: Я никогда <b>не</b> пью кофе. Уже (already) ↔ ещё не (not yet): Он уже дома. — Он ещё не дома.")
]);

/* ---------- B1: Introductory words & spoken phrases ---------- */
topic({ id: "b1-intro-words", level: "B1", icon: "💬",
  title: { en: "Introductory words & spoken phrases", ru: "Вводные слова и разговорные фразы" },
  tip: { en: "Вводные слова (конечно, наверное, к сожалению, кстати…) show your attitude. In writing they are separated by commas: Он, наверное, дома.",
         ru: "Вводные слова выражают отношение говорящего и выделяются запятыми: Он, наверное, дома." },
  items: [
    C("конечно", "of course"), C("наверное", "probably"), C("возможно", "possibly"), C("может быть", "maybe"),
    C("к сожалению", "unfortunately"), C("к счастью", "fortunately"), C("кстати", "by the way"), C("например", "for example"),
    C("по-моему", "in my opinion"), C("на самом деле", "actually, in fact"), C("в общем", "all in all, in short"), C("кажется", "it seems"),
    C("видимо", "apparently"), C("пожалуй", "I suppose, perhaps"), C("значит", "so, that means"), C("итак", "so, well then"),
    C("мне кажется, что…", "it seems to me that…"), C("я согласен / согласна", "I agree (m / f)"), C("Что ты имеешь в виду?", "What do you mean?"), C("Ничего себе!", "Wow!")
  ]});

theory("b1-intro-words", [
  H("Introductory words — with commas"),
  TBL(["Meaning", "Words", "Example"], [
    ["certainty", "конечно, безусловно", "Ты придёшь? — <b>Конечно</b>!"],
    ["probability", "наверное, возможно, может быть, кажется, видимо", "Он, <b>наверное</b>, дома."],
    ["feelings", "к сожалению, к счастью", "<b>К сожалению</b>, у меня нет времени."],
    ["opinion", "по-моему, мне кажется", "<b>По-моему</b>, это интересный фильм."],
    ["order & summary", "во-первых, во-вторых, итак, в общем, значит", "<b>Итак</b>, начнём урок."],
    ["adding a thought", "кстати, например, на самом деле", "<b>Кстати</b>, где ты была вчера?"]
  ]),
  NOTE("Comma rule: an introductory word is separated from the rest of the sentence: <b>Он, наверное, дома.</b> <b>К счастью, все дома.</b>"),
  H("Spoken fillers and reactions (informal)"),
  CHIPS(["ну — well", "вот — here, so", "так — so, right", "слушай — listen", "понимаешь — you see", "короче — long story short", "ладно — okay", "давай — let’s", "ага — yeah", "ничего себе! — wow!"]),
  H("Agreeing and disagreeing"),
  TBL(["Russian", "English"], [
    ["я думаю, что… / мне кажется, что…", "I think that… / it seems to me that…"],
    ["я согласен / согласна (с тобой)", "I agree (with you)"], ["я не согласен / согласна", "I disagree"],
    ["ты прав / права", "you’re right"], ["точно! / именно!", "exactly!"], ["правда?", "really?"], ["это зависит от…", "it depends on…"]
  ]),
  H("Keeping the conversation going"),
  CHIPS(["Что ты имеешь в виду?", "Что это значит?", "Как по-русски …?", "Повторите, пожалуйста.", "Говорите медленнее, пожалуйста.", "Можно спросить?", "Спасибо за помощь."]),
  H("Mini dialogue"),
  EX([["— Привет! Что ты делаешь сегодня?", "Hi! What are you doing today?"], ["— Сначала у меня урок, а потом я свободна. А ты?", "First I have a lesson, and then I’m free. And you?"],
      ["— Кстати, хочешь пойти в кино?", "By the way, do you want to go to the cinema?"], ["— Конечно! Ну, по-моему, новый фильм интересный.", "Of course! Well, in my opinion the new film is interesting."], ["— Ладно, давай!", "Okay, let’s go!"]])
]);

/* ---------- B2: Prefixed motion verbs in depth ---------- */
topic({ id: "b2-motion-advanced", level: "B2", icon: "🚀",
  title: { en: "Motion verbs in depth: aspect, по-, с-, нести / везти / вести", ru: "Глаголы движения: вид, по-, с-, нести / везти / вести" },
  ins: { en: "Choose the correct verb.", ru: "Выберите правильный глагол." },
  tip: { en: "Prefix + determinate verb (идти, ехать, нести) → perfective; prefix + indeterminate verb (ходить, ездить, носить) → imperfective. по- = set off; с- + indeterminate = go and come back. нести (carry), везти (transport), вести (lead).",
         ru: "Приставка + однонаправленный → СВ, + разнонаправленный → НСВ. по- = отправиться; с- + ходить = сходить туда и обратно. нести, везти, вести." },
  items: [
    M("Каждый день он ___ в офис в 9 часов.", ["приходит", "придёт", "пришёл"], "Repeated action → imperfective."),
    M("Вчера он ___ в офис в 9 часов.", ["пришёл", "приходит", "придёт"]),
    M("Завтра я ___ в Москву.", ["приеду", "приезжаю", "приехал"]),
    M("Вчера ко мне ___ друг. (He came and left.)", ["приходил", "пришёл", "придёт"], "Imperfective past = came and already left."),
    M("Смотри, к нам ___ гости! (They are here now.)", ["пришли", "приходили", "приходят"]),
    M("Я ___ в магазин и сразу вернусь.", ["схожу", "похожу", "сойду"], "с- + indeterminate = a round trip."),
    M("На выходных он ___ в Москву (и вернулся).", ["съездил", "поехал", "заехал"]),
    M("Где папа? — Он ___ в магазин.", ["пошёл", "сходил", "походил"], "по- = set off (he is still away)."),
    M("Каждое утро мама ___ детей в школу.", ["водит", "ведёт", "носит"], "Leading on foot, regularly → водить."),
    M("Сейчас папа ___ сына в школу на машине.", ["везёт", "ведёт", "несёт"], "By transport → везти."),
    M("Я ___ тебе книгу завтра.", ["принесу", "привезу", "приведу"], "Carrying in your hands → нести."),
    M("Он ___ из Японии много подарков.", ["привёз", "принёс", "привёл"]),
    M("Приходи и ___ свою подругу!", ["приведи", "принеси", "привези"], "Bringing a person on foot → вести."),
    M("Машина ___ к дому.", ["подъехала", "подехала", "подьехала"], "Hard sign after a consonant prefix before е."),
    M("Он ___ в комнату.", ["вошёл", "вшёл", "вышёл"], "в + йти → войти (extra о)."),
    M("Она ___ замуж в прошлом году.", ["вышла", "ушла", "пришла"], "выйти замуж = to get married (of a woman)."),
    M("Мы ___ к выводу, что он прав.", ["пришли", "вышли", "зашли"], "прийти к выводу = to come to a conclusion."),
    M("Это платье тебе очень ___.", ["подходит", "приходит", "проходит"], "подходить = to suit."),
    M("Я ___ на новую работу.", ["перешёл", "прошёл", "зашёл"]),
    M("Мы ___ без помощи.", ["обошлись", "прошли", "ушли"], "обойтись без = to manage without.")
  ]});

theory("b2-motion-advanced", [
  H("The 14 basic motion verbs"),
  TBL(["Meaning", "➡️ Determinate", "🔁 Indeterminate"], [
    ["go on foot", "идти", "ходить"], ["go by transport", "ехать", "ездить"], ["run", "бежать", "бегать"], ["fly", "лететь", "летать"],
    ["swim, sail", "плыть", "плавать"], ["carry (in hands)", "нести", "носить"], ["transport, drive sb", "везти", "возить"],
    ["lead, take (on foot)", "вести", "водить"], ["climb", "лезть", "лазить"], ["crawl", "ползти", "ползать"]
  ]),
  H("The golden rule"),
  FLOW(["prefix + <b>determinate</b><br>при + йти", "= <b>perfective</b><br>прийти"]),
  FLOW(["prefix + <b>indeterminate</b><br>при + ходить", "= <b>imperfective</b><br>приходить"]),
  EX([["Каждый день он приходит в 9. (НСВ)", "Every day he arrives at 9."], ["Вчера он пришёл в 9. (СВ)", "Yesterday he arrived at 9."], ["Завтра я приеду в Москву. (СВ)", "Tomorrow I’ll arrive in Moscow."]]),
  H("Stems you must memorise"),
  TBL(["Basic pair", "Imperfective", "Perfective"], [
    ["идти / ходить", "-ходить: приходить", "-йти: прийти"], ["ехать / ездить", "<b>-езжать</b>: приезжать", "-ехать: приехать"],
    ["бежать / бегать", "-бегать: убегать", "-бежать: убежать"], ["лететь / летать", "-летать: улетать", "-лететь: улететь"],
    ["плыть / плавать", "<b>-плывать</b>: уплывать", "-плыть: уплыть"], ["нести / носить", "-носить: приносить", "-нести: принести"],
    ["везти / возить", "-возить: привозить", "-везти: привезти"], ["вести / водить", "-водить: приводить", "-вести: привести"]
  ]),
  WARN("✘ приездить, приезжить → ✔ <b>приезжать</b>."),
  H("Spelling: extra о and the hard sign"),
  CARDS([
    ["-о- before -йти", "в + йти → в<b>о</b>йти, от + йти → от<b>о</b>йти, под<b>о</b>йти, об<b>о</b>йти, с<b>о</b>йти (but: прийти, уйти, зайти, дойти)"],
    ["ъ before -ехать", "в<b>ъ</b>ехать, от<b>ъ</b>ехать, под<b>ъ</b>ехать, с<b>ъ</b>ехать, об<b>ъ</b>ехать"]
  ]),
  H("Special prefixes: по- and с-"),
  CARDS([
    ["по- + determinate = set off", "пойти, поехать, побежать, полететь<br>Я <b>пойду</b> в магазин. (I’m off to the shop.)"],
    ["по- + indeterminate = for a while", "походить, поездить, поплавать<br>Мы <b>поплавали</b> час."],
    ["с- + indeterminate = there and back", "сходить, съездить, слетать (perfective!)<br>Я <b>схожу</b> в магазин и вернусь."]
  ]),
  H("Came and left — or came and stayed?"),
  TBL(["Imperfective past", "Perfective past"], [
    ["Вчера ко мне <b>приходил</b> друг. (he came and has gone)", "К нам <b>пришёл</b> друг. (he came and is still here)"],
    ["Он <b>уходил</b>. (went out and came back)", "Он <b>ушёл</b>. (left and is not back)"]
  ]),
  H("Carry, transport, lead"),
  CARDS([
    ["нести / носить 👜", "carry in your hands: принести книгу, отнести письмо"],
    ["везти / возить 🚗", "transport by vehicle: привезти подарки, отвезти в аэропорт"],
    ["вести / водить 🤝", "lead a person or animal on foot: привести подругу, водить детей в школу"]
  ]),
  TBL(["", "принести", "привезти", "привести"], [["я (future)", "принесу", "привезу", "приведу"], ["past", "принёс, принесла", "привёз, привезла", "привёл, привела"]]),
  H("Figurative meanings"),
  TBL(["Phrase", "Meaning"], [
    ["прийти к выводу", "to come to a conclusion"], ["выйти замуж", "to get married (of a woman)"], ["войти в историю", "to go down in history"],
    ["перейти на новую работу", "to switch to a new job"], ["пройти экзамен", "to pass an exam"], ["обойтись без помощи", "to manage without help"],
    ["подойти (кому-то)", "to suit someone"], ["уйти с работы", "to quit a job"], ["зайти слишком далеко", "to go too far"]
  ]),
  WARN("✘ Каждый день он придёт → ✔ <b>приходит</b>.<br>✘ Я пришла в Москву на поезде → ✔ <b>приехала</b>.<br>✘ подошёл до двери → ✔ подошёл <b>к двери</b>.<br>✘ подехать → ✔ под<b>ъ</b>ехать.")
]);

/* ---------- More theory for B1 prefixed motion verbs ---------- */
RWA.theory["b1-prefixed-motion"] += [
  H("Opposite pairs — learn them together"),
  TBL(["", "", ""], [["при- ↔ у-", "прийти ↔ уйти", "приехать ↔ уехать"], ["в- ↔ вы-", "войти ↔ выйти", "въехать ↔ выехать"], ["под- ↔ от-", "подойти ↔ отойти", "подъехать ↔ отъехать"]]),
  H("Pairs that students often confuse"),
  TBL(["Contrast", "Difference", "Example"], [
    ["приехать / доехать", "arrive (the fact) / reach (after a long or hard way)", "Я приехала в Малайзию в январе. — Как доехать до университета?"],
    ["войти / зайти", "enter (neutral) / drop in (short visit, on the way)", "Он вошёл в аудиторию. — Я зайду в аптеку по дороге."],
    ["подойти / прийти", "come up to / arrive at a destination", "Он подошёл к двери. — Он пришёл домой."],
    ["перейти / пройти", "cross from side to side / pass by, through", "перейти улицу — пройти мимо магазина, через парк"],
    ["выйти / уйти", "leave a closed space / depart from a place", "выйти из комнаты — уйти с работы, домой"]
  ]),
  NOTE("The prefix gives the <b>direction</b>, the verb gives the <b>way</b> of moving: войти (on foot) — въехать (by transport); выйти — выехать; подойти — подъехать.")
].join("");
