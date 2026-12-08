/* ===== Theory — C1 & C2 ===== */

theory("c1-register", [
  H("Five styles of Russian"),
  CARDS([
    ["Разговорный", "everyday speech with friends: короче, щас, классно"],
    ["Официально-деловой", "documents, business letters: в связи с, просим Вас"],
    ["Научный", "academic texts: продемонстрировать, следовательно"],
    ["Публицистический", "news, articles: по мнению экспертов"],
    ["Художественный", "literature: any words, for effect"]
  ]),
  H("Neutral → formal"),
  TBL(["Neutral / colloquial", "Formal"], [
    ["купить", "приобрести"], ["сказать", "сообщить"], ["сейчас", "в настоящее время"], ["из-за", "в связи с"],
    ["надо", "необходимо"], ["потому что", "поскольку, так как"], ["деньги", "денежные средства"], ["начать", "приступить к"]
  ]),
  H("Formal letter"),
  TBL(["Opening", "Closing"], [["Уважаемый Иван Петрович!<br>Уважаемые коллеги!", "С уважением, …<br>Заранее благодарю за ответ."]])
]);

theory("c1-word-formation", [
  H("Common suffixes"),
  TBL(["Suffix", "Meaning", "Examples"], [
    ["-тель", "person who does", "учи<b>тель</b>, писа<b>тель</b>, чита<b>тель</b>"],
    ["-ец, -ич, -анин", "inhabitant", "казахстан<b>ец</b>, москв<b>ич</b>, англич<b>анин</b>"],
    ["-ун", "person (habit)", "бег<b>ун</b>, болт<b>ун</b>"],
    ["-ость", "quality", "смел<b>ость</b>, молод<b>ость</b>"],
    ["-ота", "quality", "добр<b>ота</b>, крас<b>ота</b>"],
    ["-ние / -ение", "action, process", "чте<b>ние</b>, реш<b>ение</b>"],
    ["-ик, -ок, -чик", "small (m)", "дом<b>ик</b>, город<b>ок</b>"],
    ["-к(а), -очк(а)", "small (f)", "книж<b>ка</b>, руч<b>ка</b>"]
  ]),
  H("Verb prefixes"),
  TBL(["Prefix", "Meaning", "Example"], [
    ["пере-", "again / over", "переписать, перечитать"], ["недо-", "not enough", "недосолить, недооценить"],
    ["рас- / раз-", "apart", "разрезать, расстаться"], ["за-", "start", "заплакать, засмеяться"]
  ])
]);

theory("c1-collocations", [
  H("Fixed verb + noun pairs"),
  TBL(["Verb", "Goes with"], [
    ["принять", "решение, участие, меры"], ["сделать", "шаг, вывод, доклад, комплимент"],
    ["оказать", "помощь, влияние, услугу"], ["задать", "вопрос"], ["обратить", "внимание"],
    ["произвести", "впечатление"], ["поставить", "цель, задачу"], ["допустить", "ошибку"],
    ["играть", "роль"], ["сдать", "экзамен (= pass)"]
  ]),
  H("Adjective + noun"),
  CHIPS(["крепкий чай", "проливной дождь", "глубокая ночь", "сильный мороз", "тяжёлая болезнь", "горячая поддержка"]),
  WARN("Translating word by word gives mistakes: ✘ взять решение → ✔ принять решение.")
]);

theory("c2-paronyms", [
  H("Similar words, different meanings"),
  TBL(["Words", "Difference", "Examples"], [
    ["надеть / одеть", "on yourself / on someone", "надеть пальто; одеть ребёнка"],
    ["экономный / экономичный / экономический", "thrifty / efficient / of the economy", "экономная хозяйка; экономичный двигатель; экономический кризис"],
    ["абонемент / абонент", "pass, subscription / subscriber", "абонемент в бассейн; абонент сети"],
    ["представить / предоставить", "introduce, present / provide", "представить друга; предоставить слово"],
    ["оплатить / заплатить", "что? / за что?", "оплатить проезд; заплатить за проезд"],
    ["гуманный / гуманитарный", "humane / humanitarian", "гуманный поступок; гуманитарная помощь"],
    ["желанный / желаемый", "welcome / desired", "желанный гость; желаемый результат"],
    ["праздничный / праздный", "festive / idle", "праздничный ужин; праздный образ жизни"],
    ["дипломат / дипломант", "diplomat / prize-winner", "работает дипломатом; дипломант конкурса"]
  ]),
  NOTE("Memory trick: <b>Надеть</b> одежду, <b>одеть</b> Надежду.")
]);

theory("c2-synonyms", [
  H("Close in meaning, not the same"),
  TBL(["Words", "Nuance", "Example"], [
    ["смотреть / видеть", "look at (action) / see (notice)", "Я смотрел в окно и увидел друга."],
    ["учить / изучать / учиться", "memorise / study a subject / be a student", "учу слова; изучаю историю; учусь в вузе"],
    ["говорить / рассказывать / разговаривать", "speak / tell a story / have a conversation", "рассказывать сказку; разговаривать по телефону"],
    ["ставить / класть / вешать", "upright / flat / hang", "поставить чашку; положить ключи; повесить картину"],
    ["тратить / проводить", "spend (money, time on) / spend time doing", "трачу 2 часа на дорогу; провели отпуск на море"],
    ["дорогой / ценный", "expensive (or dear) / valuable", "дорогой ресторан; ценный опыт"],
    ["трудный / тяжёлый", "difficult / heavy (or emotionally hard)", "трудное слово; тяжёлый чемодан"]
  ])
]);

theory("c2-particles", [
  H("Small words, big meaning"),
  TBL(["Particle", "Meaning", "Example"], [
    ["-то", "specific, but unknown", "Кто-<b>то</b> звонил."],
    ["-нибудь", "any (questions, future, requests)", "Позвони кому-<b>нибудь</b>."],
    ["ли", "whether; question", "Не знаю, придёт <b>ли</b> он."],
    ["же", "emphasis, insistence", "Сделай <b>же</b> это!"],
    ["ведь", "after all, you know", "Ты <b>ведь</b> знаешь."],
    ["-ка", "softens a request", "Дай-<b>ка</b> посмотреть."]
  ]),
  H("Не or ни?"),
  TBL(["не", "ни"], [
    ["negates: Я <b>не</b> знаю.", "strengthens a negative: <b>ни</b> разу, <b>ни</b> один"],
    ["нельзя не = you must agree", "Как <b>ни</b> старался… = however hard he tried"],
    ["stressed: <b>не</b>куда, <b>не</b>когда = there is nowhere / no time to", "unstressed: никуда, никогда = (not) anywhere, never"],
    ["не кто иной, как = none other than", "Никто не пришёл. = Nobody came."]
  ])
]);
