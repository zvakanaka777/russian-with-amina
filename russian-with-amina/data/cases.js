/* ===== CASES SECTION (Падежи) =====
   Every topic here has  section: "cases"  and a colour:
   nom = Nominative (blue), gen = Genitive (yellow), dat = Dative (green),
   acc = Accusative (red), ins = Instrumental (purple), pre = Prepositional (orange) */

function CK(c, text) { return '<span class="ck ' + c + '">' + text + "</span>"; }
var NOM = CK("nom", "Nominative"), GEN = CK("gen", "Genitive"), DAT = CK("dat", "Dative"),
    ACC = CK("acc", "Accusative"), INS = CK("ins", "Instrumental"), PRE = CK("pre", "Prepositional");

/* ---------- 0. Overview ---------- */
topic({ id: "case-overview", level: "CASES", section: "cases", color: "all", icon: "🎡",
  title: { en: "Cases at a glance: which case?", ru: "Все падежи: какой падеж выбрать?" },
  ins: { en: "Which case is the word in «…»?", ru: "В каком падеже слово в «…»?" },
  tip: { en: "Six cases, six questions. Find the preposition first, then look at the verb, then at the meaning — and the case chooses itself.",
         ru: "Шесть падежей — шесть вопросов. Сначала ищем предлог, потом смотрим на глагол, потом на смысл." },
  items: [
    M("Я живу в «Москве».", ["Prepositional", "Accusative", "Dative"], "в + location (где?) → prepositional."),
    M("Я иду в «школу».", ["Accusative", "Prepositional", "Genitive"], "в + direction (куда?) → accusative."),
    M("У меня нет «времени».", ["Genitive", "Dative", "Prepositional"], "нет → genitive."),
    M("Я звоню «маме».", ["Dative", "Accusative", "Instrumental"], "звонить кому? → dative."),
    M("Я пишу «ручкой».", ["Instrumental", "Accusative", "Dative"], "A tool → instrumental."),
    M("«Студент» читает книгу.", ["Nominative", "Accusative", "Genitive"], "Who does the action? → nominative."),
    M("Я читаю «книгу».", ["Accusative", "Nominative", "Genitive"], "The thing acted on → accusative."),
    M("Мы идём к «другу».", ["Dative", "Genitive", "Accusative"], "к + person → dative."),
    M("У «сестры» есть собака.", ["Genitive", "Dative", "Nominative"], "у + person → genitive."),
    M("Он работает «врачом».", ["Instrumental", "Nominative", "Dative"], "Profession after работать → instrumental."),
    M("Мы говорим о «фильме».", ["Prepositional", "Accusative", "Instrumental"], "о + topic → prepositional."),
    M("Это подарок для «мамы».", ["Genitive", "Dative", "Accusative"], "для → genitive."),
    M("«Мне» двадцать лет.", ["Dative", "Nominative", "Accusative"], "Age → dative."),
    M("Я вижу «брата».", ["Accusative", "Genitive", "Nominative"], "A direct object; animate masculine looks like the genitive but it is accusative."),
    M("Кошка спит под «столом».", ["Instrumental", "Prepositional", "Accusative"], "под + location → instrumental."),
    M("Мне нравится «музыка».", ["Nominative", "Accusative", "Dative"], "The thing you like is the subject → nominative."),
    M("Здесь пять «книг».", ["Genitive", "Nominative", "Accusative"], "5 and more → genitive plural."),
    M("Я еду на «автобусе».", ["Prepositional", "Instrumental", "Accusative"], "на + transport → prepositional."),
    M("Мы гуляем по «парку».", ["Dative", "Prepositional", "Accusative"], "по → dative."),
    M("Чай с «лимоном».", ["Instrumental", "Genitive", "Dative"], "с = with → instrumental.")
  ]});

theory("case-overview", [
  '<div class="wheel-wrap"><svg viewBox="0 0 300 300" class="wheel" role="img" aria-label="Wheel of the six Russian cases">' +
  '<path d="M150 150L150 10A140 140 0 0 1 271.2 80Z" fill="#cfe0ff"/><path d="M150 150L271.2 80A140 140 0 0 1 271.2 220Z" fill="#fbe7a8"/>' +
  '<path d="M150 150L271.2 220A140 140 0 0 1 150 290Z" fill="#c4ecd3"/><path d="M150 150L150 290A140 140 0 0 1 28.8 220Z" fill="#f9cdca"/>' +
  '<path d="M150 150L28.8 220A140 140 0 0 1 28.8 80Z" fill="#e3d2f8"/><path d="M150 150L28.8 80A140 140 0 0 1 150 10Z" fill="#fbd9bb"/>' +
  '<g font-family="Nunito, sans-serif" text-anchor="middle" fill="#13254A">' +
  '<text x="200" y="70" font-size="12" font-weight="800">Nominative</text><text x="200" y="85" font-size="11">кто? что?</text>' +
  '<text x="232" y="147" font-size="12" font-weight="800">Genitive</text><text x="232" y="162" font-size="11">кого? чего?</text>' +
  '<text x="200" y="222" font-size="12" font-weight="800">Dative</text><text x="200" y="237" font-size="11">кому? чему?</text>' +
  '<text x="100" y="222" font-size="12" font-weight="800">Accusative</text><text x="100" y="237" font-size="11">кого? что?</text>' +
  '<text x="68" y="147" font-size="12" font-weight="800">Instrumental</text><text x="68" y="162" font-size="11">кем? чем?</text>' +
  '<text x="100" y="70" font-size="12" font-weight="800">Prepositional</text><text x="100" y="85" font-size="11">о ком? о чём?</text></g>' +
  '<circle cx="150" cy="150" r="34" fill="#fff"/><text x="150" y="147" font-size="12" text-anchor="middle" font-weight="800" fill="#1F55D6">Which</text>' +
  '<text x="150" y="162" font-size="12" text-anchor="middle" font-weight="800" fill="#1F55D6">case?</text></svg>' +
  '<ul class="legend">' +
  '<li class="nom"><b>Nominative — who or what does it</b>the subject, the dictionary form</li>' +
  '<li class="gen"><b>Genitive — of, without, none, how many</b>whose? from where? nothing?</li>' +
  '<li class="dat"><b>Dative — to / for someone</b>giving, helping, age, feelings</li>' +
  '<li class="acc"><b>Accusative — the thing acted on</b>direct object, direction “where to?”</li>' +
  '<li class="ins"><b>Instrumental — with, by means of</b>tool, company, job</li>' +
  '<li class="pre"><b>Prepositional — where, about what</b>always after a preposition</li></ul></div>',
  H("What is a case?"),
  P("A case is the <b>form</b> a noun, adjective or pronoun takes depending on its <b>job</b> in the sentence. In English we use word order and little words (to, with, of). In Russian the <b>ending</b> does this job — so word order is free:"),
  EX([["Мама любит папу. = Папу любит мама.", "Mum loves Dad. (both mean the same — the endings tell us who loves whom)"]]),
  H("How to choose: ask these questions in order"),
  '<ol class="steps">' +
  '<li><span class="num">1</span><div><b>Is there a preposition?</b> The preposition decides. Look at the table “Prepositions by case” below. ⚠️ в, на, за, под take two cases: location vs direction.</div></li>' +
  '<li class="nom"><span class="num">2</span><div><b>No preposition. Who or what does the action?</b> → ' + NOM + '<br>Студент читает.</div></li>' +
  '<li class="acc"><span class="num">3</span><div><b>What or whom is the action done to?</b> → ' + ACC + '<br>Я читаю книгу. Я вижу брата.</div></li>' +
  '<li class="dat"><span class="num">4</span><div><b>To whom? For whom? Who feels, needs, how old?</b> → ' + DAT + '<br>Я даю книгу брату. Мне холодно.</div></li>' +
  '<li class="ins"><span class="num">5</span><div><b>With what? By what means? As whom (job)?</b> → ' + INS + '<br>Я пишу ручкой. Он работает врачом.</div></li>' +
  '<li class="gen"><span class="num">6</span><div><b>Whose? None of? How many? Of what?</b> → ' + GEN + '<br>книга брата, нет времени, пять книг</div></li></ol>',
  NOTE("Some verbs simply demand a case — learn them with their question: помогать <b>кому?</b>, гордиться <b>кем?</b>, бояться <b>кого?</b>"),
  H("Prepositions by case"),
  TBL(["Case", "Prepositions", "Example"], [
    [GEN, "без, для, до, из, из-за, от, после, у, около, вокруг, кроме, против, с (= from)", "подарок <b>для мамы</b>"],
    [DAT, "к, по, благодаря", "Я иду <b>к другу</b>."],
    [ACC, "в, на (direction), за, про, через, под (direction)", "Я иду <b>в парк</b>."],
    [INS, "с (= with), над, под, перед, за, между, рядом с", "Лампа <b>над столом</b>."],
    [PRE, "в, на (location), о / об / обо, при", "Книга <b>на столе</b>."]
  ]),
  H("Where? Where to? Where from?"),
  TBL(["", "Inside / institution", "Surface / event", "A person"], [
    ["<b>Где?</b> where", PRE + "<br>в школе", PRE + "<br>на работе", GEN + "<br>у врача"],
    ["<b>Куда?</b> where to", ACC + "<br>в школу", ACC + "<br>на работу", DAT + "<br>к врачу"],
    ["<b>Откуда?</b> from where", GEN + "<br>из школы", GEN + "<br>с работы", GEN + "<br>от врача"]
  ]),
  H("Three typical nouns in all six cases"),
  TBL(["Case", "стол (m)", "книга (f)", "окно (n)"], [
    [NOM, "стол", "книг<b>а</b>", "окн<b>о</b>"], [GEN, "стол<b>а</b>", "книг<b>и</b>", "окн<b>а</b>"],
    [DAT, "стол<b>у</b>", "книг<b>е</b>", "окн<b>у</b>"], [ACC, "стол", "книг<b>у</b>", "окн<b>о</b>"],
    [INS, "стол<b>ом</b>", "книг<b>ой</b>", "окн<b>ом</b>"], [PRE, "(о) стол<b>е</b>", "(о) книг<b>е</b>", "(о) окн<b>е</b>"]
  ]),
  NOTE("Memory trick — the order of the cases: <b>И</b>ван <b>Р</b>одил <b>Д</b>евчонку, <b>В</b>елел <b>Т</b>ащить <b>П</b>елёнку (И-Р-Д-В-Т-П = именительный, родительный, дательный, винительный, творительный, предложный).")
]);

/* ---------- 1. Nominative ---------- */
topic({ id: "case-nom", level: "CASES", section: "cases", color: "nom", icon: "🔵",
  title: { en: "Nominative — именительный", ru: "Именительный падеж" },
  ins: { en: "Choose or write the nominative form.", ru: "Выберите или напишите форму именительного падежа." },
  tip: { en: "Кто? Что? The subject of the sentence and the dictionary form. Also the thing you have (у меня есть…), like (мне нравится…) and need (мне нужен…).",
         ru: "Кто? Что? Подлежащее и словарная форма. А также то, что у меня есть, что мне нравится и что мне нужно." },
  items: [
    M("___ читает книгу.", ["Студент", "Студента", "Студенту"]),
    M("У меня есть ___.", ["собака", "собаку", "собаки"], "The thing you have is the subject → nominative."),
    M("Мне нравится ___.", ["эта песня", "эту песню", "этой песне"], "The thing you like → nominative."),
    M("Меня зовут ___.", ["Анна", "Анну", "Анны"]),
    M("Это мой ___.", ["брат", "брата", "брату"]),
    M("Мне нужен ___.", ["словарь", "словаря", "словарём"], "The thing you need → nominative."),
    M("Москва — большой ___.", ["город", "города", "городе"]),
    M("Где ___? — На столе.", ["моя книга", "моей книги", "мою книгу"]),
    M("Сегодня хорошая ___.", ["погода", "погоду", "погоды"]),
    M("Мои ___ живут в Москве.", ["родители", "родителей", "родителям"]),
    M("В комнате стоит новый ___.", ["диван", "дивана", "диваном"]),
    M("Кто это? — Это наш новый ___.", ["учитель", "учителя", "учителем"]),
    M("У нас есть ___.", ["время", "времени", "временем"]),
    I("Это новые ___ (книга, plural).", "книги"),
    I("Это мои ___ (друг, plural).", "друзья"),
    I("Там большие ___ (дом, plural).", "дома"),
    I("Где ___ (ребёнок, plural)?", "дети"),
    I("Это наши ___ (студент, plural).", "студенты"),
    I("Это красивые ___ (место, plural).", "места"),
    I("Здесь работают хорошие ___ (врач, plural).", "врачи")
  ]});

theory("case-nom", [
  '<div class="case-hero nom"><div class="ch-ru">Именительный падеж</div><div class="ch-q">кто? что?</div><div class="ch-en">the “naming” case: who or what does the action</div></div>',
  H("When do we use it?"),
  TBL(["Use", "Example", "Translation"], [
    ["Subject — who / what does the action", "<b>Студент</b> читает. <b>Книга</b> лежит на столе.", "The student reads. The book is on the table."],
    ["Dictionary form, names", "Меня зовут <b>Анна</b>.", "My name is Anna."],
    ["After это", "Это мой <b>брат</b>.", "This is my brother."],
    ["Predicate in the present (no “to be”)", "Он <b>врач</b>. Москва — большой <b>город</b>.", "He is a doctor. Moscow is a big city."],
    ["The thing you have: у меня есть…", "У меня есть <b>собака</b>.", "I have a dog."],
    ["The thing you like: мне нравится…", "Мне нравится <b>музыка</b>.", "I like music."],
    ["The thing you need: мне нужен…", "Мне нужен <b>словарь</b>.", "I need a dictionary."]
  ]),
  NOTE("<b>Big hint:</b> in English “I have <u>a dog</u>”, “I like <u>music</u>” look like objects. In Russian they are <b>subjects</b> — so they stay in the nominative: У меня есть <b>собака</b> (not собаку)."),
  H("Singular: the dictionary form"),
  TBL(["Gender", "Typical endings", "Examples"], [
    ["masculine", "consonant, -й, -ь", "стол, музей, словарь"],
    ["feminine", "-а, -я, -ь", "книга, неделя, тетрадь"],
    ["neuter", "-о, -е, -мя", "окно, море, имя"]
  ]),
  H("Plural"),
  TBL(["Singular", "Plural", "Examples"], [
    ["consonant, -а", "-ы", "стол<b>ы</b>, школ<b>ы</b>"],
    ["-й, -ь, -я; after г, к, х, ж, ш, щ, ч", "-и", "музе<b>и</b>, тетрад<b>и</b>, книг<b>и</b>, врач<b>и</b>"],
    ["-о / -е", "-а / -я", "окн<b>а</b>, мор<b>я</b>"],
    ["some masculine nouns (stressed)", "-а / -я", "дом<b>а</b>, город<b>а</b>, учител<b>я</b>"],
    ["irregular", "—", "друзья, братья, дети, люди, сёстры"]
  ]),
  H("Adjectives and pronouns"),
  TBL(["", "он", "она", "оно", "они"], [
    ["adjective", "нов<b>ый</b>", "нов<b>ая</b>", "нов<b>ое</b>", "нов<b>ые</b>"],
    ["my", "мой", "моя", "моё", "мои"], ["this", "этот", "эта", "это", "эти"]
  ]),
  TBL(["я", "ты", "он", "она", "оно", "мы", "вы", "они"], [["я", "ты", "он", "она", "оно", "мы", "вы", "они"]]),
  WARN("✘ У меня есть кота → ✔ У меня есть <b>кот</b>.<br>✘ Мне нравится музыку → ✔ Мне нравится <b>музыка</b>.<br>✘ Мне нужно словарь → ✔ Мне <b>нужен</b> словарь (нужен agrees with the noun).")
]);

/* ---------- 2. Genitive ---------- */
topic({ id: "case-gen", level: "CASES", section: "cases", color: "gen", icon: "🟡",
  title: { en: "Genitive — родительный", ru: "Родительный падеж" },
  ins: { en: "Put the words in the genitive case.", ru: "Поставьте слова в родительный падеж." },
  tip: { en: "Кого? Чего? The case of “of”: possession, absence (нет), quantity (много, пять), origin (из, от, с) and many prepositions (без, для, до, после, у, около).",
         ru: "Кого? Чего? Принадлежность, отсутствие (нет), количество (много, пять), откуда (из, от, с) и много предлогов." },
  items: [
    I("У меня нет ___ (старший брат).", "старшего брата"),
    I("Это машина ___ (мой отец).", "моего отца"),
    I("Я из ___ (Россия).", "России"),
    I("Чашку ___ (горячий чай), пожалуйста.", "горячего чая"),
    I("В классе нет ___ (новые студенты).", "новых студентов"),
    I("Это подарок для ___ (моя мама).", "моей мамы"),
    I("Мы гуляли после ___ (урок).", "урока"),
    I("Я пью кофе без ___ (сахар).", "сахара"),
    I("У ___ (моя сестра) есть собака.", "моей сестры"),
    I("Здесь много ___ (люди).", "людей"),
    I("У меня пять ___ (книга).", "книг", "Feminine -а: zero ending in the genitive plural."),
    I("В городе много ___ (парк).", "парков"),
    I("Сколько у тебя ___ (подруга)?", "подруг"),
    I("Мой день рождения — пятого ___ (май).", "мая"),
    I("Вчера не было ___ (дождь).", "дождя", "Не было + genitive."),
    M("Я боюсь ___.", ["темноты", "темнота", "темноту"], "Бояться + genitive."),
    M("Около ___ есть аптека.", ["нашего дома", "наш дом", "нашем доме"]),
    M("У нас нет ___.", ["денег", "деньги", "деньгам"]),
    M("два ___", ["брата", "братьев", "брат"], "2, 3, 4 → genitive singular."),
    M("Я живу недалеко от ___.", ["университета", "университет", "университете"])
  ]});

theory("case-gen", [
  '<div class="case-hero gen"><div class="ch-ru">Родительный падеж</div><div class="ch-q">кого? чего? (откуда?)</div><div class="ch-en">the “of” case: whose, none, how many, from where</div></div>',
  H("When do we use it?"),
  TBL(["Use", "Example", "Translation"], [
    ["Possession, “of”", "книга <b>брата</b>, дом <b>моих родителей</b>", "my brother’s book, my parents’ house"],
    ["Having: у + genitive", "У <b>меня</b> есть сестра.", "I have a sister."],
    ["Absence: нет / не было / не будет", "У меня нет <b>времени</b>. Вчера не было <b>дождя</b>.", "I have no time. There was no rain yesterday."],
    ["Quantity: много, мало, сколько, несколько", "много <b>книг</b>, мало <b>времени</b>", "many books, little time"],
    ["Containers and parts", "бутылка <b>воды</b>, кусок <b>хлеба</b>", "a bottle of water, a piece of bread"],
    ["After numbers (2 and more)", "два <b>брата</b>, пять <b>братьев</b>", "two brothers, five brothers"],
    ["From: из, с, от", "Я из <b>России</b>. Подарок от <b>друга</b>.", "I’m from Russia. A gift from a friend."],
    ["Dates", "пятого <b>мая</b>", "on the 5th of May"],
    ["Comparison", "Москва больше <b>Казани</b>.", "Moscow is bigger than Kazan."],
    ["Verbs", "бояться <b>темноты</b>, желать <b>удачи</b>, ждать <b>ответа</b>", "be afraid of the dark, wish luck, wait for an answer"]
  ]),
  H("Prepositions with the genitive"),
  CHIPS(["без — without", "для — for", "до — until, as far as", "из — from (inside)", "из-за — because of", "от — from (a person)", "после — after", "у — at, by, have", "около — near", "вокруг — around", "кроме — except", "против — against", "с — from (surface)"]),
  H("Singular endings"),
  TBL(["Nominative", "Genitive", "Rule"], [
    ["стол, окно", "стол<b>а</b>, окн<b>а</b>", "masc. / neut. hard → -а"],
    ["музей, словарь, море", "музе<b>я</b>, словар<b>я</b>, мор<b>я</b>", "masc. / neut. soft → -я"],
    ["мама, школа", "мам<b>ы</b>, школ<b>ы</b>", "feminine -а → -ы"],
    ["неделя, тетрадь, книга", "недел<b>и</b>, тетрад<b>и</b>, книг<b>и</b>", "-я, -ь, and after г, к, х, ж, ш, щ, ч → -и"],
    ["Россия, здание", "Росси<b>и</b>, здани<b>я</b>", "-ия → -ии, -ие → -ия"],
    ["имя, время", "имен<b>и</b>, времен<b>и</b>", "-мя → -мени"]
  ]),
  H("Plural endings — the hardest form"),
  TBL(["Noun type", "Ending", "Examples"], [
    ["masculine hard", "-ов", "стол → стол<b>ов</b>, студент → студент<b>ов</b>"],
    ["masculine in -й", "-ев", "музей → музе<b>ев</b>"],
    ["masc. soft -ь; ending in ж, ч, ш, щ", "-ей", "учитель → учител<b>ей</b>, нож → нож<b>ей</b>"],
    ["feminine -ь", "-ей", "тетрадь → тетрад<b>ей</b>"],
    ["feminine -а, neuter -о", "zero ending", "школа → школ, окно → окон"],
    ["feminine -я", "-ь or zero", "неделя → недел<b>ь</b>"],
    ["-ия, -ие", "-ий", "станция → станц<b>ий</b>, здание → здан<b>ий</b>"]
  ]),
  NOTE("<b>Fleeting vowel:</b> with a zero ending a vowel often appears to make it easy to say: окно → ок<b>о</b>н, письмо → пис<b>е</b>м, девушка → девуш<b>е</b>к, сестра → сест<b>ё</b>р."),
  H("Adjectives and pronouns"),
  TBL(["", "он / оно", "она", "они"], [
    ["adjective", "нов<b>ого</b> / син<b>его</b>", "нов<b>ой</b> / син<b>ей</b>", "нов<b>ых</b> / син<b>их</b>"],
    ["my", "моего", "моей", "моих"], ["this", "этого", "этой", "этих"]
  ]),
  TBL(["я", "ты", "он", "она", "мы", "вы", "они"], [["меня", "тебя", "его (у него)", "её (у неё)", "нас", "вас", "их (у них)"]]),
  NOTE("<b>Pronunciation hint:</b> in -ого / -его the г sounds like <b>в</b>: нового [NOvava], его [yiVO]."),
  H("Numbers"),
  FLOW(["1 → nominative<br>один рубль", "2, 3, 4 → gen. singular<br>два рубл<b>я</b>", "5–20 → gen. plural<br>пять рубл<b>ей</b>"]),
  WARN("✘ У меня нет брат → ✔ нет <b>брата</b>.<br>✘ Я из Москва → ✔ из <b>Москвы</b>.<br>✘ пять книги → ✔ пять <b>книг</b>.<br>✘ Вчера не был дождь → ✔ Вчера не было <b>дождя</b>.")
]);

/* ---------- 3. Dative ---------- */
topic({ id: "case-dat", level: "CASES", section: "cases", color: "dat", icon: "🟢",
  title: { en: "Dative — дательный", ru: "Дательный падеж" },
  ins: { en: "Put the words in the dative case.", ru: "Поставьте слова в дательный падеж." },
  tip: { en: "Кому? Чему? To / for someone: giving, calling, helping. Also age (мне 20 лет), feelings and needs (мне холодно, мне надо), к + person, по + dative.",
         ru: "Кому? Чему? Адресат: дать, позвонить, помочь. Возраст, состояние (мне холодно, мне надо), к + человек, по + Д.п." },
  items: [
    I("Я звоню ___ (моя мама).", "моей маме"),
    I("Мы идём к ___ (хороший друг).", "хорошему другу"),
    I("Я пишу письмо ___ (мой старший брат).", "моему старшему брату"),
    I("___ (мой брат) пять лет.", "моему брату"),
    I("Я помогаю ___ (новая студентка).", "новой студентке"),
    I("Подари цветы ___ (бабушка).", "бабушке"),
    I("Учитель объясняет правило ___ (студенты).", "студентам"),
    I("Мы гуляем по ___ (старый город).", "старому городу"),
    I("Я скучаю по ___ (родители).", "родителям"),
    I("___ (Мария) нравится музыка.", "Марии", "-ия → -ии."),
    I("Я иду к ___ (врач).", "врачу"),
    I("Позвони ___ (твои друзья)!", "твоим друзьям"),
    I("Мы рады ___ (гости).", "гостям"),
    M("___ холодно.", ["Детям", "Дети", "Детей"]),
    M("Я дал книгу ___.", ["ему", "его", "он"]),
    M("Сколько лет ___?", ["вашей дочери", "ваша дочь", "вашу дочь"]),
    M("Мы благодарны ___.", ["вам", "вас", "вами"]),
    M("Я верю ___.", ["этому человеку", "этот человек", "этого человека"]),
    M("Приходи к ___!", ["нам", "нас", "мы"]),
    M("Мне нужно позвонить ___.", ["директору", "директора", "директор"])
  ]});

theory("case-dat", [
  '<div class="case-hero dat"><div class="ch-ru">Дательный падеж</div><div class="ch-q">кому? чему?</div><div class="ch-en">the “to / for” case: the person who receives or feels</div></div>',
  H("When do we use it?"),
  TBL(["Use", "Example", "Translation"], [
    ["Receiver: give, write, call, show, tell", "Я даю книгу <b>брату</b>. Я звоню <b>маме</b>.", "I give the book to my brother. I call my mum."],
    ["Age", "<b>Мне</b> двадцать лет. <b>Брату</b> пять лет.", "I am 20. My brother is 5."],
    ["Feelings and states", "<b>Мне</b> холодно. <b>Ему</b> скучно.", "I’m cold. He is bored."],
    ["Need, must, may", "<b>Тебе</b> надо отдохнуть. <b>Мне</b> нужна помощь.", "You need to rest. I need help."],
    ["Liking (the person who likes)", "<b>Маме</b> нравятся цветы.", "Mum likes flowers."],
    ["к + person (towards)", "Я иду <b>к врачу</b>.", "I’m going to the doctor’s."],
    ["по: along, by phone, subject, regularly", "по <b>улице</b>, по <b>телефону</b>, экзамен по <b>истории</b>, по <b>субботам</b>", "along the street, by phone, history exam, on Saturdays"]
  ]),
  H("Verbs that need the dative"),
  CHIPS(["помогать", "звонить", "отвечать", "советовать", "верить", "дарить", "давать", "показывать", "обещать", "мешать", "нравиться", "учиться (чему)", "радоваться", "удивляться"]),
  NOTE("<b>Hint:</b> if you can say “<b>to</b> someone” or “<b>for</b> someone” in English, think dative. Звонить is a trap: in English you “call <u>Mum</u>”, in Russian you “call <b>to Mum</b>” — звоню маме."),
  H("Singular endings"),
  TBL(["Nominative", "Dative", "Rule"], [
    ["брат, окно", "брат<b>у</b>, окн<b>у</b>", "masc. / neut. hard → -у"],
    ["учитель, музей, море", "учител<b>ю</b>, музе<b>ю</b>, мор<b>ю</b>", "masc. / neut. soft → -ю"],
    ["мама, неделя", "мам<b>е</b>, недел<b>е</b>", "feminine -а / -я → -е"],
    ["тетрадь, дочь", "тетрад<b>и</b>, дочер<b>и</b>", "feminine -ь → -и"],
    ["Мария, здание", "Мари<b>и</b>, здани<b>ю</b>", "-ия → -ии, -ие → -ию"],
    ["папа, дедушка", "пап<b>е</b>, дедушк<b>е</b>", "men in -а decline like feminine"]
  ]),
  H("Plural — always the same"),
  FLOW(["-ам after hard stems<br>студент<b>ам</b>, книг<b>ам</b>", "-ям after soft stems<br>учител<b>ям</b>, друзь<b>ям</b>"]),
  H("Adjectives and pronouns"),
  TBL(["", "он / оно", "она", "они"], [
    ["adjective", "нов<b>ому</b> / син<b>ему</b>", "нов<b>ой</b> / син<b>ей</b>", "нов<b>ым</b> / син<b>им</b>"],
    ["my", "моему", "моей", "моим"], ["this", "этому", "этой", "этим"]
  ]),
  TBL(["я", "ты", "он", "она", "мы", "вы", "они"], [["мне", "тебе", "ему (к нему)", "ей (к ней)", "нам", "вам", "им (к ним)"]]),
  WARN("✘ Я звоню маму → ✔ звоню <b>маме</b>.<br>✘ Я 20 лет → ✔ <b>Мне</b> 20 лет.<br>✘ Я холодно → ✔ <b>Мне</b> холодно.<br>✘ Я иду к врач → ✔ к <b>врачу</b>.")
]);

/* ---------- 4. Accusative ---------- */
topic({ id: "case-acc", level: "CASES", section: "cases", color: "acc", icon: "🔴",
  title: { en: "Accusative — винительный", ru: "Винительный падеж" },
  ins: { en: "Put the words in the accusative case.", ru: "Поставьте слова в винительный падеж." },
  tip: { en: "Кого? Что? The thing or person acted on (direct object), and direction with в / на (куда?). Animate masculine and all animate plurals look like the genitive.",
         ru: "Кого? Что? Прямой объект и направление (в / на + куда?). Одушевлённые м.р. и мн.ч. — как родительный." },
  items: [
    I("Я вижу ___ (новая книга).", "новую книгу"),
    I("Я люблю ___ (моя сестра).", "мою сестру"),
    I("Мы ждём ___ (наш учитель).", "нашего учителя", "Animate masculine → like the genitive."),
    I("Я купил ___ (новый телефон).", "новый телефон", "Inanimate masculine → no change."),
    I("Ты знаешь ___ (этот человек)?", "этого человека"),
    I("Мы идём в ___ (большой парк).", "большой парк"),
    I("Она смотрит ___ (интересный фильм).", "интересный фильм"),
    I("Я вижу ___ (мои друзья).", "моих друзей", "Animate plural → like the genitive."),
    I("Мы любим ___ (наша учительница).", "нашу учительницу"),
    I("Он читает ___ (русские книги).", "русские книги"),
    I("Я еду на ___ (работа).", "работу"),
    I("Мы встречаем ___ (гости).", "гостей"),
    I("Я знаю ___ (твоя мама).", "твою маму"),
    I("Я помню ___ (этот день).", "этот день"),
    M("Встретимся в ___.", ["субботу", "субботе", "суббота"], "Days of the week: в + accusative."),
    M("Спасибо за ___!", ["помощь", "помощи", "помощью"]),
    M("Мы шли через ___.", ["парк", "парка", "парке"]),
    M("Я буду там через ___.", ["неделю", "неделя", "недели"]),
    M("Я вижу ___.", ["его", "ему", "он"]),
    M("Мы жили там целый ___.", ["год", "года", "году"], "Duration → accusative.")
  ]});

theory("case-acc", [
  '<div class="case-hero acc"><div class="ch-ru">Винительный падеж</div><div class="ch-q">кого? что? (куда?)</div><div class="ch-en">the “target” case: what the action is aimed at</div></div>',
  H("When do we use it?"),
  TBL(["Use", "Example", "Translation"], [
    ["Direct object", "Я читаю <b>книгу</b>. Я вижу <b>брата</b>.", "I read a book. I see my brother."],
    ["Direction: в / на + куда?", "Я иду <b>в школу</b>. Мы едем <b>на работу</b>.", "I go to school. We drive to work."],
    ["Days of the week", "<b>в субботу</b>", "on Saturday"],
    ["Time: через (in), за (in, within)", "через <b>час</b>, за <b>неделю</b>", "in an hour, within a week"],
    ["Duration without a preposition", "Мы жили там <b>год</b>.", "We lived there for a year."],
    ["за = for (thanks, payment)", "Спасибо за <b>помощь</b>. Я плачу за <b>билет</b>.", "Thanks for the help. I pay for the ticket."],
    ["про = about (informal)", "книга про <b>собак</b>", "a book about dogs"],
    ["через = through, across", "идти через <b>парк</b>", "to walk through the park"]
  ]),
  H("The animacy rule — the key to the accusative"),
  '<div class="anim"><div class="ab"><h4>🪑 Inanimate (things)</h4><p>masculine & plural = <b>nominative</b></p><p class="exs">Я вижу стол. Я вижу столы.</p></div>' +
  '<div class="ab live"><h4>🧑 Animate (people, animals)</h4><p>masculine & plural = <b>genitive</b></p><p class="exs">Я вижу брата. Я вижу братьев, сестёр.</p></div></div>',
  TBL(["Type", "Example"], [
    ["masculine, inanimate", "Я вижу <b>стол</b>, <b>новый дом</b>."],
    ["masculine, animate", "Я вижу <b>брата</b>, <b>нового учителя</b>."],
    ["feminine -а / -я (always changes)", "Я вижу <b>сестру</b>, <b>новую книгу</b>, <b>неделю</b>."],
    ["feminine -ь (no change)", "Я вижу <b>тетрадь</b>, <b>дочь</b>."],
    ["neuter (no change)", "Я вижу <b>окно</b>, <b>новое здание</b>."],
    ["plural, inanimate", "Я вижу <b>столы</b>, <b>новые книги</b>."],
    ["plural, animate", "Я вижу <b>братьев</b>, <b>новых студентов</b>."]
  ]),
  NOTE("<b>Hint:</b> only feminine words in -а / -я have their own accusative ending: <b>-у / -ю</b> (+ adjectives <b>-ую / -юю</b>). Everything else copies the nominative (things) or the genitive (living beings)."),
  H("Adjectives and pronouns"),
  TBL(["", "он (thing / person)", "оно", "она", "они (things / people)"], [
    ["adjective", "нов<b>ый</b> / нов<b>ого</b>", "нов<b>ое</b>", "нов<b>ую</b> / син<b>юю</b>", "нов<b>ые</b> / нов<b>ых</b>"],
    ["my", "мой / моего", "моё", "мою", "мои / моих"], ["this", "этот / этого", "это", "эту", "эти / этих"]
  ]),
  TBL(["я", "ты", "он", "она", "мы", "вы", "они"], [["меня", "тебя", "его (на него)", "её (на неё)", "нас", "вас", "их (на них)"]]),
  H("в / на: two cases"),
  CARDS([["Где? → " + PRE, "Я <b>в парке</b>. Книга <b>на столе</b>."], ["Куда? → " + ACC, "Я иду <b>в парк</b>. Положи книгу <b>на стол</b>."]]),
  WARN("✘ Я вижу брат → ✔ вижу <b>брата</b>.<br>✘ Я иду в школе → ✔ иду <b>в школу</b>.<br>✘ Я люблю моя мама → ✔ люблю <b>мою маму</b>.")
]);

/* ---------- 5. Instrumental ---------- */
topic({ id: "case-ins", level: "CASES", section: "cases", color: "ins", icon: "🟣",
  title: { en: "Instrumental — творительный", ru: "Творительный падеж" },
  ins: { en: "Put the words in the instrumental case.", ru: "Поставьте слова в творительный падеж." },
  tip: { en: "Кем? Чем? Tool or means (писать ручкой), с = with (с другом), job and role (работать врачом), position (под, над, перед, за, между) and many verbs (заниматься, интересоваться).",
         ru: "Кем? Чем? Инструмент, с = вместе с, профессия (работать врачом), положение (под, над, за, между), глаголы заниматься, интересоваться." },
  items: [
    I("Я пишу ___ (синяя ручка).", "синей ручкой"),
    I("Он работает ___ (хороший врач).", "хорошим врачом"),
    I("Я гуляю с ___ (младший брат).", "младшим братом"),
    I("Кофе с ___ (молоко), пожалуйста.", "молоком"),
    I("Она стала ___ (известная певица).", "известной певицей"),
    I("Мы говорили с ___ (наши соседи).", "нашими соседями"),
    I("Кошка спит под ___ (стол).", "столом"),
    I("Парк находится за ___ (наш дом).", "нашим домом"),
    I("Он занимается ___ (русский язык).", "русским языком"),
    I("Я интересуюсь ___ (история).", "историей"),
    I("Мама гордится ___ (дети).", "детьми", "Irregular: детьми."),
    I("Аптека между ___ (банк) и магазином.", "банком"),
    I("Мы ездили туда с ___ (друзья).", "друзьями"),
    I("Режь хлеб ___ (нож).", "ножом", "After ж with stress → -ом."),
    M("Пойдём со ___!", ["мной", "меня", "мне"]),
    M("Я поговорю с ___.", ["ним", "его", "ему"]),
    M("Мы встретимся ___.", ["вечером", "вечер", "вечеру"], "Times of day: утром, днём, вечером, ночью."),
    M("___ здесь очень холодно.", ["Зимой", "Зима", "Зиму"], "Seasons: зимой, весной, летом, осенью."),
    M("Он был ___.", ["студентом", "студента", "студенту"]),
    M("Письмо написано ___.", ["братом", "брату", "брата"], "The doer in a passive sentence → instrumental.")
  ]});

theory("case-ins", [
  '<div class="case-hero ins"><div class="ch-ru">Творительный падеж</div><div class="ch-q">кем? чем?</div><div class="ch-en">the “with / by means of” case: tool, company, role</div></div>',
  H("When do we use it?"),
  TBL(["Use", "Example", "Translation"], [
    ["Tool or means", "Я пишу <b>ручкой</b>. Он режет хлеб <b>ножом</b>.", "I write with a pen. He cuts bread with a knife."],
    ["с = together with", "Я иду в кино <b>с другом</b>. Чай <b>с лимоном</b>.", "I go to the cinema with a friend. Tea with lemon."],
    ["Profession, role: работать, быть, стать", "Он работает <b>врачом</b>. Она стала <b>учительницей</b>.", "He works as a doctor. She became a teacher."],
    ["Position: над, под, перед, за, между, рядом с", "Лампа <b>над столом</b>. Аптека <b>между банком и магазином</b>.", "The lamp is above the table. The pharmacy is between the bank and the shop."],
    ["Time of day and season", "<b>утром</b>, <b>вечером</b>, <b>зимой</b>, <b>летом</b>", "in the morning, in the evening, in winter, in summer"],
    ["Doer in a passive sentence", "Письмо написано <b>братом</b>.", "The letter was written by my brother."],
    ["Verbs", "заниматься <b>спортом</b>, интересоваться <b>музыкой</b>, гордиться <b>сыном</b>", "do sport, be interested in music, be proud of one’s son"]
  ]),
  H("Verbs that need the instrumental"),
  CHIPS(["заниматься", "интересоваться", "увлекаться", "гордиться", "пользоваться", "руководить", "быть (past / future)", "стать", "работать", "казаться", "называться"]),
  NOTE("<b>Hint:</b> the instrumental endings are easy to hear — almost always <b>-ом / -ем</b> (m, n), <b>-ой / -ей</b> (f), <b>-ами / -ями</b> (plural). The letter <b>м</b> is the sign of the instrumental: ручко<b>й</b>… but adjectives: нов<b>ым</b>, plural: нов<b>ыми</b> книга<b>ми</b>."),
  H("Singular endings"),
  TBL(["Nominative", "Instrumental", "Rule"], [
    ["брат, окно", "брат<b>ом</b>, окн<b>ом</b>", "masc. / neut. hard → -ом"],
    ["учитель, музей, море", "учител<b>ем</b>, музе<b>ем</b>, мор<b>ем</b>", "soft → -ем (stressed: словар<b>ём</b>)"],
    ["мама", "мам<b>ой</b>", "feminine -а → -ой"],
    ["неделя", "недел<b>ей</b>", "feminine -я → -ей"],
    ["тетрадь, дочь", "тетрад<b>ью</b>, дочер<b>ью</b>", "feminine -ь → -ью"],
    ["имя, время", "имен<b>ем</b>, времен<b>ем</b>", "-мя → -менем"]
  ]),
  NOTE("Spelling: after ж, ш, ч, щ, ц an <b>unstressed</b> о becomes е: месяц<b>ем</b>, товарищ<b>ем</b>; stressed о stays: нож<b>ом</b>, отц<b>ом</b>."),
  H("Plural"),
  FLOW(["-ами after hard stems<br>студент<b>ами</b>", "-ями after soft stems<br>учител<b>ями</b>", "irregular<br>детьми, людьми"]),
  H("Adjectives and pronouns"),
  TBL(["", "он / оно", "она", "они"], [
    ["adjective", "нов<b>ым</b> / син<b>им</b>", "нов<b>ой</b> / син<b>ей</b>", "нов<b>ыми</b> / син<b>ими</b>"],
    ["my", "моим", "моей", "моими"], ["this", "этим", "этой", "этими"]
  ]),
  TBL(["я", "ты", "он", "она", "мы", "вы", "они"], [["мной", "тобой", "им (с ним)", "ей (с ней)", "нами", "вами", "ими (с ними)"]]),
  NOTE("с → <b>со</b> before мной and some consonant clusters: со мной, со словарём."),
  H("за, под: two cases"),
  CARDS([["Где? → " + INS, "Он сидит <b>за столом</b>. Кошка <b>под столом</b>."], ["Куда? → " + ACC, "Он сел <b>за стол</b>. Кошка залезла <b>под стол</b>."]]),
  WARN("✘ Я пишу с ручкой → ✔ пишу <b>ручкой</b> (no с for a tool!).<br>✘ Он работает врач → ✔ работает <b>врачом</b>.<br>✘ Я занимаюсь спорт → ✔ занимаюсь <b>спортом</b>.")
]);

/* ---------- 6. Prepositional ---------- */
topic({ id: "case-pre", level: "CASES", section: "cases", color: "pre", icon: "🟠",
  title: { en: "Prepositional — предложный", ru: "Предложный падеж" },
  ins: { en: "Put the words in the prepositional case.", ru: "Поставьте слова в предложный падеж." },
  tip: { en: "О ком? О чём? Где? Always after a preposition: в / на (location), о / об / обо (about), при. Also months, years and transport (в мае, на автобусе).",
         ru: "О ком? О чём? Где? Только с предлогом: в / на (где?), о / об / обо, при. Месяцы, годы, транспорт." },
  items: [
    I("Я живу в ___ (маленькая квартира).", "маленькой квартире"),
    I("Мы говорим о ___ (большой город).", "большом городе"),
    I("Я часто думаю о ___ (мой старый друг).", "моём старом друге"),
    I("Книга лежит на ___ (письменный стол).", "письменном столе"),
    I("Мы были на ___ (интересный концерт).", "интересном концерте"),
    I("Она работает в ___ (новая школа).", "новой школе"),
    I("Мы отдыхали в ___ (горы).", "горах"),
    I("Я родилась в ___ (Казахстан).", "Казахстане"),
    I("Он учится в ___ (университет).", "университете"),
    I("Мы гуляли в ___ (лес).", "лесу", "Special ending: в лесу."),
    I("Я поеду туда в ___ (январь).", "январе"),
    I("Мы приехали на ___ (поезд).", "поезде"),
    I("Я живу в этом ___ (здание).", "здании", "-ие → -ии."),
    I("Расскажи о ___ (твои родители).", "твоих родителях"),
    M("Мы говорили ___ тебе.", ["о", "об", "обо"]),
    M("Она рассказала ___ этом.", ["об", "о", "обо"], "Before a vowel: об."),
    M("Он думает ___ мне.", ["обо", "о", "об"], "Обо мне."),
    M("Я был ___ почте.", ["на", "в", "о"]),
    M("Ключи в ___.", ["шкафу", "шкафе", "шкаф"], "Special ending: в шкафу."),
    M("Это было в 2020 ___.", ["году", "годе", "год"], "в … году.")
  ]});

theory("case-pre", [
  '<div class="case-hero pre"><div class="ch-ru">Предложный падеж</div><div class="ch-q">о ком? о чём? где?</div><div class="ch-en">the “where / about” case — never without a preposition</div></div>',
  H("When do we use it?"),
  TBL(["Use", "Example", "Translation"], [
    ["Location inside: в", "Я живу <b>в Москве</b>. Книга <b>в сумке</b>.", "I live in Moscow. The book is in the bag."],
    ["Location on a surface, at an event: на", "Книга <b>на столе</b>. Мы <b>на концерте</b>.", "The book is on the table. We’re at a concert."],
    ["About: о / об / обо", "Я думаю <b>о брате</b>. <b>Об этом</b>. <b>Обо мне</b>.", "I think about my brother. About this. About me."],
    ["Month, year, week", "<b>в январе</b>, <b>в 2025 году</b>, <b>на этой неделе</b>", "in January, in 2025, this week"],
    ["Transport: на", "<b>на автобусе</b>, <b>на поезде</b>, <b>на машине</b>", "by bus, by train, by car"],
    ["Clothes: в (wearing)", "Она <b>в красном платье</b>.", "She is in a red dress."]
  ]),
  H("в or на?"),
  CARDS([
    ["в — enclosed spaces", "cities, countries, buildings, institutions: в Москве, в России, в школе, в банке, в магазине, в университете"],
    ["на — surfaces, open spaces, events", "на столе, на улице, на площади, на работе, на уроке, на концерте, на вокзале, на почте, на кухне, на море"]
  ]),
  NOTE("<b>Hint:</b> на is used with events and activities: на <b>уроке</b>, на <b>лекции</b>, на <b>экскурсии</b>. Some words just need to be learned with their preposition: на почте, на вокзале, на кухне."),
  H("Singular endings"),
  TBL(["Nominative", "Prepositional", "Rule"], [
    ["стол, окно, мама, море", "стол<b>е</b>, окн<b>е</b>, мам<b>е</b>, мор<b>е</b>", "most nouns → -е"],
    ["Россия, здание, санаторий", "Росси<b>и</b>, здани<b>и</b>, санатори<b>и</b>", "-ия, -ие, -ий → -ии"],
    ["тетрадь, площадь", "тетрад<b>и</b>, площад<b>и</b>", "feminine -ь → -и"],
    ["имя, время", "имен<b>и</b>, времен<b>и</b>", "-мя → -мени"],
    ["кафе, метро, кино", "в кафе, в метро", "indeclinable — no change"]
  ]),
  H("The special ending -у / -ю"),
  P("A small group of masculine nouns take stressed <b>-у</b> after в / на (but not after о):"),
  CHIPS(["в лес<b>у</b>", "в сад<b>у</b>", "в шкаф<b>у</b>", "в угл<b>у</b>", "на пол<b>у</b>", "на мост<b>у</b>", "на берег<b>у</b>", "в аэропорт<b>у</b>", "в этом год<b>у</b>"]),
  EX([["Я гуляю в лесу. — Я думаю о лесе.", "I walk in the forest. — I think about the forest."]]),
  H("Plural — always the same"),
  FLOW(["-ах after hard stems<br>в город<b>ах</b>", "-ях after soft stems<br>о друзь<b>ях</b>"]),
  H("Adjectives and pronouns"),
  TBL(["", "он / оно", "она", "они"], [
    ["adjective", "нов<b>ом</b> / син<b>ем</b>", "нов<b>ой</b> / син<b>ей</b>", "нов<b>ых</b> / син<b>их</b>"],
    ["my", "моём", "моей", "моих"], ["this", "этом", "этой", "этих"]
  ]),
  TBL(["я", "ты", "он", "она", "мы", "вы", "они"], [["обо мне", "о тебе", "о нём", "о ней", "о нас", "о вас", "о них"]]),
  CARDS([["о", "before consonants: о маме, о городе"], ["об", "before vowels: об отце, об этом, об Анне"], ["обо", "only обо мне, обо всём"]]),
  WARN("✘ Я живу в Москва → ✔ в <b>Москве</b>.<br>✘ Я думаю о ты → ✔ о <b>тебе</b>.<br>✘ в России (Россие) → ✔ в <b>России</b>.<br>✘ в лесе → ✔ в <b>лесу</b>.")
]);

/* ---------- 7. Plural in all cases ---------- */
topic({ id: "case-plural", level: "CASES", section: "cases", color: "all", icon: "👥",
  title: { en: "Plural nouns in all cases", ru: "Множественное число во всех падежах" },
  ins: { en: "Write the correct plural form.", ru: "Напишите правильную форму множественного числа." },
  tip: { en: "The plural is easier than it looks: dative -ам / -ям, instrumental -ами / -ями, prepositional -ах / -ях for every noun. Only the genitive plural needs real attention.",
         ru: "Д.п. -ам/-ям, Т.п. -ами/-ями, П.п. -ах/-ях — у всех слов. Сложный только родительный падеж мн. числа." },
  items: [
    I("много ___ (стол)", "столов"), I("много ___ (музей)", "музеев"), I("много ___ (учитель)", "учителей"),
    I("много ___ (школа)", "школ"), I("много ___ (окно)", "окон"), I("много ___ (неделя)", "недель"),
    I("много ___ (тетрадь)", "тетрадей"), I("много ___ (здание)", "зданий"), I("много ___ (сестра)", "сестёр"),
    I("много ___ (девушка)", "девушек"), I("много ___ (человек)", "людей"), I("много ___ (ребёнок)", "детей"),
    I("много ___ (друг)", "друзей"), I("много ___ (брат)", "братьев"), I("много ___ (письмо)", "писем"),
    I("много ___ (нож)", "ножей"),
    I("Я дарю подарки ___ (друзья).", "друзьям"), I("Мы говорим о ___ (дети).", "детях"),
    I("Я гуляю с ___ (дети).", "детьми"), I("Я вижу ___ (сёстры).", "сестёр", "Animate plural accusative = genitive.")
  ]});

theory("case-plural", [
  H("Plural endings in all cases"),
  TBL(["Case", "столы", "студенты (anim.)", "учителя", "школы", "окна", "здания"], [
    [NOM, "столы", "студенты", "учителя", "школы", "окна", "здания"],
    [GEN, "стол<b>ов</b>", "студент<b>ов</b>", "учител<b>ей</b>", "школ", "окон", "здан<b>ий</b>"],
    [DAT, "стол<b>ам</b>", "студент<b>ам</b>", "учител<b>ям</b>", "школ<b>ам</b>", "окн<b>ам</b>", "здани<b>ям</b>"],
    [ACC, "столы", "студент<b>ов</b>", "учител<b>ей</b>", "школы", "окна", "здания"],
    [INS, "стол<b>ами</b>", "студент<b>ами</b>", "учител<b>ями</b>", "школ<b>ами</b>", "окн<b>ами</b>", "здани<b>ями</b>"],
    [PRE, "стол<b>ах</b>", "студент<b>ах</b>", "учител<b>ях</b>", "школ<b>ах</b>", "окн<b>ах</b>", "здани<b>ях</b>"]
  ]),
  NOTE("<b>Good news:</b> " + DAT + " -ам / -ям, " + INS + " -ами / -ями, " + PRE + " -ах / -ях — the same for every gender. " + ACC + " = nominative for things, = genitive for living beings."),
  H("Genitive plural: the decision tree"),
  TBL(["If the noun…", "ending", "examples"], [
    ["is masculine and ends in a hard consonant", "-ов", "стол<b>ов</b>, студент<b>ов</b>, город<b>ов</b>"],
    ["ends in -й", "-ев", "музе<b>ев</b>, геро<b>ев</b>"],
    ["ends in -ь, -ж, -ч, -ш, -щ", "-ей", "учител<b>ей</b>, тетрад<b>ей</b>, нож<b>ей</b>, врач<b>ей</b>"],
    ["is feminine in -а or neuter in -о", "zero", "школ, книг, окон, писем"],
    ["is feminine in -я or neuter in -е", "-ь / zero / -ей", "недел<b>ь</b>, мор<b>ей</b>"],
    ["ends in -ия / -ие", "-ий", "станц<b>ий</b>, здан<b>ий</b>"]
  ]),
  NOTE("<b>Fleeting vowel</b> with zero ending: окно → ок<b>о</b>н, письмо → пис<b>е</b>м, девушка → девуш<b>е</b>к, студентка → студент<b>о</b>к, сестра → сест<b>ё</b>р."),
  H("Irregular plurals"),
  TBL(["Singular", "Nom. plural", "Gen. plural", "Dat. / Instr. / Prep."], [
    ["человек", "люди", "людей", "людям, людьми, людях"], ["ребёнок", "дети", "детей", "детям, детьми, детях"],
    ["друг", "друзья", "друзей", "друзьям, друзьями, друзьях"], ["брат", "братья", "братьев", "братьям, братьями, братьях"],
    ["сын", "сыновья", "сыновей", "сыновьям…"], ["мать / дочь", "матери / дочери", "матерей / дочерей", "матерям… / дочерям…"],
    ["год", "годы", "лет (after numbers)", "годам…"], ["имя", "имена", "имён", "именам…"]
  ])
]);

/* ---------- 8. Adjectives & pronouns in all cases ---------- */
topic({ id: "case-adjectives", level: "CASES", section: "cases", color: "all", icon: "🎨",
  title: { en: "Adjectives, мой & этот in all cases", ru: "Прилагательные, мой и этот во всех падежах" },
  ins: { en: "Put the whole phrase in the correct case.", ru: "Поставьте всё словосочетание в правильный падеж." },
  tip: { en: "Adjectives and words like мой, этот, наш copy the gender, number and case of their noun. Learn the endings as a set: -ого / -ому / -ым / -ом (m, n), -ой / -ую (f), -ых / -ым / -ыми (pl).",
         ru: "Прилагательные и мой, этот, наш согласуются с существительным в роде, числе и падеже." },
  items: [
    I("Я думаю о ___ (моя новая работа).", "моей новой работе"),
    I("Мы купили подарок для ___ (наш маленький сын).", "нашего маленького сына"),
    I("Я дал ключи ___ (этот человек).", "этому человеку"),
    I("Мы живём в ___ (этот красивый город).", "этом красивом городе"),
    I("Я знаю ___ (эта девушка).", "эту девушку"),
    I("Он гордится ___ (своя дочь).", "своей дочерью"),
    I("У ___ (мои родители) большой дом.", "моих родителей"),
    I("Я вижу ___ (старые друзья).", "старых друзей"),
    I("Мы говорили с ___ (новые соседи).", "новыми соседями"),
    I("Я пишу ___ (мой старый друг).", "моему старому другу"),
    I("Нет ___ (горячая вода).", "горячей воды"),
    I("Купи ___ (синяя рубашка).", "синюю рубашку", "Soft adjective: синюю."),
    I("Мы были в ___ (хороший ресторан).", "хорошем ресторане"),
    I("Дай мне ___ (твой синий карандаш).", "твой синий карандаш"),
    I("Я помогаю ___ (младшая сестра).", "младшей сестре"),
    I("Я горжусь ___ (наша команда).", "нашей командой"),
    M("два ___ стола", ["новых", "новые", "новый"], "After 2–4: masculine/neuter adjective → genitive plural."),
    M("две ___ книги", ["новые", "новых", "новая"], "After 2–4: feminine adjective → nominative plural."),
    M("пять ___ окон", ["больших", "большие", "большое"]),
    M("Он живёт в ___ доме.", ["нашем", "наш", "нашего"])
  ]});

theory("case-adjectives", [
  H("Adjective endings at a glance"),
  TBL(["Case", "Masculine", "Neuter", "Feminine", "Plural"], [
    [NOM, "-ый / -ий / -ой", "-ое / -ее", "-ая / -яя", "-ые / -ие"],
    [GEN, "-ого / -его", "-ого / -его", "-ой / -ей", "-ых / -их"],
    [DAT, "-ому / -ему", "-ому / -ему", "-ой / -ей", "-ым / -им"],
    [ACC, "= N (thing) or G (person)", "= N", "-ую / -юю", "= N or G"],
    [INS, "-ым / -им", "-ым / -им", "-ой / -ей", "-ыми / -ими"],
    [PRE, "-ом / -ем", "-ом / -ем", "-ой / -ей", "-ых / -их"]
  ]),
  NOTE("<b>Trick:</b> the adjective ending often “rhymes” with the question word: как<b>ого</b>? → нов<b>ого</b>; как<b>ому</b>? → нов<b>ому</b>; как<b>им</b>? → нов<b>ым</b>; о как<b>ом</b>? → о нов<b>ом</b>."),
  H("Three model adjectives"),
  TBL(["Case", "новый (hard)", "синий (soft)", "хороший (after ш)"], [
    [NOM, "новый, новое, новая, новые", "синий, синее, синяя, синие", "хороший, хорошее, хорошая, хорошие"],
    [GEN, "нового, новой, новых", "синего, синей, синих", "хорошего, хорошей, хороших"],
    [DAT, "новому, новой, новым", "синему, синей, синим", "хорошему, хорошей, хорошим"],
    [ACC, "новый / нового, новое, новую, новые / новых", "синий / синего, синее, синюю, синие / синих", "хороший / хорошего, хорошее, хорошую, хорошие / хороших"],
    [INS, "новым, новой, новыми", "синим, синей, синими", "хорошим, хорошей, хорошими"],
    [PRE, "новом, новой, новых", "синем, синей, синих", "хорошем, хорошей, хороших"]
  ]),
  NOTE("Spelling rules: after г, к, х, ж, ч, ш, щ write <b>и</b>, not ы (русских, больших); after ж, ч, ш, щ an unstressed о becomes <b>е</b> (хорошее, хорошего). Большой, молодой, другой have stressed -ой but otherwise decline like новый."),
  H("мой and этот"),
  TBL(["Case", "мой (m)", "моё (n)", "моя (f)", "мои (pl)", "этот (m)", "эта (f)", "эти (pl)"], [
    [NOM, "мой", "моё", "моя", "мои", "этот", "эта", "эти"],
    [GEN, "моего", "моего", "моей", "моих", "этого", "этой", "этих"],
    [DAT, "моему", "моему", "моей", "моим", "этому", "этой", "этим"],
    [ACC, "мой / моего", "моё", "мою", "мои / моих", "этот / этого", "эту", "эти / этих"],
    [INS, "моим", "моим", "моей", "моими", "этим", "этой", "этими"],
    [PRE, "моём", "моём", "моей", "моих", "этом", "этой", "этих"]
  ]),
  P("Твой and свой decline like мой; наш and ваш follow the same pattern (нашего, нашему, нашим, нашем). <b>Его, её, их never change.</b>"),
  H("A full phrase in all six cases"),
  TBL(["Case", "новая книга", "большой город", "старые друзья"], [
    [NOM, "новая книга", "большой город", "старые друзья"], [GEN, "новой книги", "большого города", "старых друзей"],
    [DAT, "новой книге", "большому городу", "старым друзьям"], [ACC, "новую книгу", "большой город", "старых друзей"],
    [INS, "новой книгой", "большим городом", "старыми друзьями"], [PRE, "о новой книге", "о большом городе", "о старых друзьях"]
  ]),
  H("Adjectives after numbers"),
  TBL(["Number", "masculine / neuter", "feminine"], [
    ["2, 3, 4", "два нов<b>ых</b> стола (gen. pl.)", "две нов<b>ые</b> книги (nom. pl.)"],
    ["5 and more", "пять нов<b>ых</b> столов", "пять нов<b>ых</b> книг"]
  ])
]);
