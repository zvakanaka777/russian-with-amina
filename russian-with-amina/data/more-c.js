/* ===== New C1–C2 topics (practice + theory) ===== */

/* ---------- C1: punctuation with participle & verbal-adverb phrases ---------- */
topic({ id: "c1-punctuation", level: "C1", icon: "✒️",
  title: { en: "Commas with participle and verbal-adverb phrases", ru: "Запятые при причастных и деепричастных оборотах" },
  ins: { en: "Choose the correctly punctuated sentence.", ru: "Выберите предложение с правильной пунктуацией." },
  tip: { en: "A participle phrase AFTER its noun is separated by commas; BEFORE the noun — no commas. A verbal-adverb (деепричастный) phrase is always separated, wherever it stands.",
         ru: "Причастный оборот после определяемого слова выделяется запятыми, перед ним — нет. Деепричастный оборот выделяется всегда." },
  items: [
    M("Choose the correct sentence:", ["Книга, лежащая на столе, моя.", "Книга лежащая на столе, моя.", "Книга, лежащая на столе моя."], "Participle phrase after the noun → commas on both sides."),
    M("Choose the correct sentence:", ["Лежащая на столе книга моя.", "Лежащая на столе, книга моя.", "Лежащая, на столе книга моя."], "Participle phrase before the noun → no commas."),
    M("Choose the correct sentence:", ["Прочитав письмо, она заплакала.", "Прочитав письмо она заплакала.", "Прочитав, письмо она заплакала."], "Verbal-adverb phrase → always commas."),
    M("Choose the correct sentence:", ["Она, улыбаясь, вошла в комнату.", "Она улыбаясь вошла в комнату.", "Она улыбаясь, вошла в комнату."], "Even a single verbal adverb is usually separated."),
    M("Choose the correct sentence:", ["Студенты, сдавшие экзамен, ушли домой.", "Студенты сдавшие экзамен ушли домой.", "Студенты сдавшие экзамен, ушли домой."]),
    M("Choose the correct sentence:", ["Мы шли по дороге, ведущей к реке.", "Мы шли по дороге ведущей к реке.", "Мы шли, по дороге ведущей к реке."], "At the end of the sentence → one comma before the phrase."),
    M("Choose the correct sentence:", ["Он работал не покладая рук.", "Он работал, не покладая рук.", "Он, работал не покладая рук."], "Idioms (не покладая рук, сломя голову, спустя рукава) are NOT separated."),
    M("Choose the correct sentence:", ["Он бежал сломя голову.", "Он бежал, сломя голову.", "Он, бежал сломя голову."], "Fixed expression → no commas."),
    M("Choose the correct sentence:", ["Вернувшись домой, я сразу лёг спать.", "Вернувшись домой я сразу лёг спать.", "Вернувшись, домой я сразу лёг спать."]),
    M("Choose the correct sentence:", ["Дом, построенный в прошлом веке, отреставрировали.", "Дом построенный в прошлом веке, отреставрировали.", "Дом построенный в прошлом веке отреставрировали."]),
    M("Choose the correct sentence:", ["Мы смотрели на падающий снег.", "Мы смотрели на падающий, снег.", "Мы смотрели, на падающий снег."], "A single participle before the noun → no commas."),
    M("Choose the correct sentence:", ["Слушая музыку, он забывал обо всём.", "Слушая музыку он забывал обо всём.", "Слушая, музыку он забывал обо всём."]),
    M("Choose the correct sentence:", ["Усталые, но довольные, мы вернулись домой.", "Усталые но довольные мы вернулись домой.", "Усталые, но довольные мы вернулись домой."], "Adjectives before a pronoun are separated."),
    M("Choose the correct sentence:", ["Он сидел, задумавшись о будущем.", "Он сидел задумавшись, о будущем.", "Он сидел задумавшись о будущем."]),
    M("Choose the correct sentence:", ["Письмо, написанное от руки, тронуло её.", "Письмо написанное от руки тронуло её.", "Письмо, написанное от руки тронуло её."]),
    M("Is a comma needed? «Не зная ответа ___ я промолчал.»", ["yes", "no"], "Verbal-adverb phrase → comma after it."),
    M("Is a comma needed? «Нарисованная ребёнком ___ картина висит на стене.»", ["no", "yes"], "Participle phrase before the noun → no comma."),
    M("Is a comma needed? «Он ушёл ___ не попрощавшись.»", ["yes", "no"], "не попрощавшись is a verbal adverb → separated."),
    M("Is a comma needed? «Она работала ___ спустя рукава.»", ["no", "yes"], "Idiom → no comma."),
    M("Is a comma needed? «Озеро ___ покрытое льдом ___ блестело на солнце.»", ["yes, both", "no", "only the first"])
  ]});
theory("c1-punctuation", [
  H("Participle phrase (причастный оборот)"),
  TBL(["Position", "Commas?", "Example"], [
    ["after the noun", "yes, on both sides", "Книга<b>,</b> лежащая на столе<b>,</b> моя."],
    ["before the noun", "no", "Лежащая на столе книга моя."],
    ["at the end", "one comma before it", "Мы шли по дороге<b>,</b> ведущей к реке."],
    ["refers to a pronoun", "yes, always", "Уставшие<b>,</b> мы легли спать."]
  ]),
  H("Verbal-adverb phrase (деепричастный оборот)"),
  P("Always separated by commas, wherever it stands: <b>Прочитав письмо,</b> она заплакала. Она<b>, улыбаясь,</b> вошла. Он ушёл<b>, не попрощавшись</b>."),
  WARN("No commas with idioms: работать <b>не покладая рук</b>, бежать <b>сломя голову</b>, сидеть <b>сложа руки</b>, делать <b>спустя рукава</b>."),
  NOTE("Quick check: the participle (-ущ-, -ющ-, -ащ-, -ящ-, -вш-, -нн-, -т-) agrees with a noun; the verbal adverb (-я, -а, -в, -вшись) doesn’t change and answers «как? что делая?».")
]);

/* ---------- C1: НЕ и НИ ---------- */
topic({ id: "c1-ne-ni", level: "C1", icon: "🚫",
  title: { en: "НЕ vs НИ", ru: "НЕ и НИ" },
  ins: { en: "Choose НЕ or НИ (and the right spelling).", ru: "Выберите НЕ или НИ (и правильное написание)." },
  tip: { en: "НЕ negates. НИ strengthens a negation (ни слова не сказал), means «neither… nor», or appears in «как бы ни, что бы ни» (whatever). Stressed НЕ- in некого/нечего; unstressed НИ- in никого/ничего.",
         ru: "НЕ отрицает. НИ усиливает отрицание, значит «ни… ни…», стоит в оборотах «как бы ни, что бы ни». Под ударением — не: нЕкого; без ударения — ни: никогО." },
  items: [
    M("Он ___ сказал ___ слова.", ["не … ни", "ни … не", "не … не"], "НЕ negates the verb, НИ strengthens: ни слова."),
    M("У меня ___ копейки.", ["ни", "не"], "Strengthening particle with an implied «нет»: ни копейки."),
    M("Что бы ты ___ говорил, я не поверю.", ["ни", "не"], "что бы ни = whatever."),
    M("Кто ___ знает Пушкина!", ["не", "ни"], "Rhetorical exclamation = everybody knows → не."),
    M("Кто бы ___ пришёл, скажи, что меня нет.", ["ни", "не"]),
    M("___ могу ___ согласиться.", ["Не … не", "Ни … ни", "Не … ни"], "Double negation = I have to agree."),
    M("Мне ___ с кем поговорить.", ["не", "ни"], "нЕ с кем — stressed → НЕ."),
    M("Я ___ с кем не говорил.", ["ни", "не"], "ни с кем + не with the verb."),
    M("___ он, ___ она не пришли.", ["Ни … ни", "Не … не", "Не … ни"], "neither … nor → ни … ни."),
    M("Как ___ старался, не смог.", ["ни", "не"]),
    M("Мне ___чего делать.", ["не", "ни"], "нЕчего — stressed."),
    M("Я ___чего не боюсь.", ["ни", "не"], "ничегО — unstressed."),
    M("Нельзя ___ признать, что он прав.", ["не", "ни"], "нельзя не = one must."),
    M("Куда ___ посмотришь — везде снег.", ["ни", "не"], "куда ни = wherever."),
    M("___ раз я говорил ему об этом.", ["Не", "Ни"], "не раз = many times; ни разу = not once."),
    M("Я ___ разу не был в Сибири.", ["ни", "не"], "ни разу = not once."),
    I("Он ушёл, ___ сказав ни слова.", "не", "не + verbal adverb."),
    I("___ один человек не пришёл.", "Ни", "Ни один = not a single one."),
    I("___ один человек мне помогал. (= many people)", "Не", "не один = more than one."),
    I("Сколько ___ проси — не даст.", "ни", "сколько ни = no matter how much.")
  ]});
theory("c1-ne-ni", [
  H("НЕ"),
  P("Simple negation: Я <b>не</b> знаю. Double НЕ = positive: <b>Не</b> могу <b>не</b> согласиться (= I must agree). Rhetorical: Кто <b>не</b> знает Пушкина! (= everybody knows)."),
  H("НИ"),
  TBL(["Use", "Example"], [
    ["strengthens a negation", "<b>Ни</b> слова не сказал. У меня <b>ни</b> копейки."],
    ["neither … nor", "<b>Ни</b> он, <b>ни</b> она не пришли."],
    ["whoever / whatever / however", "Что бы <b>ни</b> случилось… Куда <b>ни</b> посмотришь… Как <b>ни</b> старался…"]
  ]),
  H("Pairs that change meaning"),
  TBL(["НЕ", "НИ"], [
    ["<b>не</b> раз = many times", "<b>ни</b> разу = not once"],
    ["<b>не</b> один = several", "<b>ни</b> один = not a single one"],
    ["<b>не</b>кого, <b>не</b>чего (stressed): Мне <b>нЕ</b>кого спросить.", "<b>ни</b>кого, <b>ни</b>чего (unstressed): Я <b>никогО</b> не видел."]
  ]),
  WARN("❌ <i>Как бы не было трудно</i> → ✅ Как бы <b>ни</b> было трудно.")
]);

/* ---------- C1: complex prepositions ---------- */
topic({ id: "c1-complex-prepositions", level: "C1", icon: "🏛️",
  title: { en: "Complex prepositions: ввиду, вследствие, в течение…", ru: "Производные предлоги: ввиду, вследствие, в течение…" },
  ins: { en: "Choose the correct spelling or case.", ru: "Выберите правильное написание или падеж." },
  tip: { en: "One word: ввиду, вследствие, вроде, насчёт, вместо. Separate: в течение, в продолжение, в заключение (all end in -е), в связи с, в отличие от. благодаря, согласно, вопреки + Dative.",
         ru: "Слитно: ввиду, вследствие, насчёт, вроде. Раздельно: в течение, в продолжение, в заключение (на -е), в связи с. Благодаря, согласно, вопреки + дат. п." },
  items: [
    M("___ болезни он не пришёл.", ["Вследствие", "В следствие", "Вследствии"], "One word, ends in -е."),
    M("___ часа шёл дождь.", ["В течение", "В течении", "Втечение"], "Time → в течение (two words, -е)."),
    M("Рыбы плывут против ___ реки.", ["течения", "течение", "течении"], "Here it is a noun (the current) in the Genitive: против течения."),
    M("___ плохой погоды рейс отменили.", ["Ввиду", "В виду", "Ввиде"], "Because of → ввиду (one word)."),
    M("Что ты имеешь ___?", ["в виду", "ввиду", "ввиде"], "иметь в виду = to mean (two words)."),
    M("___ доклада автор сделал выводы.", ["В заключение", "В заключении", "Взаключение"], "At the end → в заключение (-е)."),
    M("Он пять лет провёл в ___.", ["заключении", "заключение"], "in prison → a noun in the Prepositional: в заключении."),
    M("Согласно ___, офис закрыт.", ["приказу", "приказа", "приказом"], "согласно + Dative."),
    M("Благодаря ___, мы успели.", ["вашей помощи", "вашей помощью", "вашу помощь"], "благодаря + Dative."),
    M("___ с ремонтом магазин закрыт.", ["В связи", "Ввязи", "В связе"]),
    M("___ от брата, он любит спорт.", ["В отличие", "Вотличие", "В отличии"]),
    M("Я позвонил ___ билетов.", ["насчёт", "на счёт", "насчет-то"], "about → насчёт (one word). «на счёт в банке» — two words."),
    M("Деньги перевели ___ компании.", ["на счёт", "насчёт"], "to the account → на счёт."),
    M("По ___ в Москву позвоните мне.", ["приезде", "приезду", "приезда"], "по + Prepositional with «on arrival»: по приезде."),
    M("По ___ срока договор продлевается.", ["истечении", "истечению", "истечения"], "по истечении (-и)."),
    M("___ всего урока он молчал.", ["В продолжение", "В продолжении", "Впродолжение"], "Like в течение: two words, -е."),
    M("Вопреки ___, всё прошло хорошо.", ["прогнозам", "прогнозов", "прогнозы"], "вопреки + Dative."),
    I("Мы работали в ___ (течение/течении) недели.", "течение", "Time → в течение."),
    I("Рейс задержан ___ (ввиду / в виду) тумана.", "ввиду", "Because of → ввиду."),
    I("Он сказал это по ___ (окончание) встречи.", "окончании", "по окончании (Prepositional).")
  ]});
theory("c1-complex-prepositions", [
  H("One word or two?"),
  TBL(["Together", "Apart"], [
    ["<b>ввиду</b> тумана (because of)", "иметь <b>в виду</b> (to mean)"],
    ["<b>вследствие</b> болезни (as a result)", "в <b>следствии</b> по делу (in the investigation)"],
    ["<b>насчёт</b> билетов (about)", "деньги <b>на счёт</b> (to the account)"],
    ["<b>вроде</b>, <b>вместо</b>, <b>вслед</b>", "<b>в течение</b>, <b>в продолжение</b>, <b>в заключение</b>, <b>в связи с</b>, <b>в отличие от</b>"]
  ]),
  H("The ending -е or -и?"),
  TBL(["Preposition (-е)", "Noun (-и)"], [
    ["<b>в течение</b> часа (during)", "<b>в течении</b> реки (in the current)"],
    ["<b>в заключение</b> доклада (in conclusion)", "<b>в заключении</b> (in prison / in the report)"],
    ["<b>вследствие</b> аварии", "по <b>истечении</b>, по <b>окончании</b>, по <b>приезде</b> (по + Prep.)"]
  ]),
  H("Case after the preposition"),
  CHIPS(["благодаря + Dat.", "согласно + Dat.", "вопреки + Dat.", "навстречу + Dat.", "ввиду + Gen.", "вследствие + Gen.", "в течение + Gen.", "насчёт + Gen."]),
  WARN("❌ <i>согласно приказа</i>, <i>благодаря помощью</i> → ✅ согласно <b>приказу</b>, благодаря <b>помощи</b>.")
]);

/* ---------- C2: word order ---------- */
topic({ id: "c2-word-order", level: "C2", icon: "🔀",
  title: { en: "Word order & emphasis", ru: "Порядок слов и логическое ударение" },
  ins: { en: "Choose the sentence that answers the question naturally.", ru: "Выберите предложение, которое естественно отвечает на вопрос." },
  tip: { en: "Russian puts the NEW information at the end (the rheme). Known information (the theme) goes first. So word order shows what the sentence is about.",
         ru: "Новая информация (рема) ставится в конец, известная (тема) — в начало. Порядок слов показывает, что главное." },
  items: [
    M("Кто написал «Войну и мир»?", ["«Войну и мир» написал Толстой.", "Толстой написал «Войну и мир».", "Написал Толстой «Войну и мир»."], "New info (who?) goes last."),
    M("Что написал Толстой?", ["Толстой написал «Войну и мир».", "«Войну и мир» написал Толстой.", "Написал «Войну и мир» Толстой."]),
    M("Когда приехал брат?", ["Брат приехал вчера.", "Вчера приехал брат.", "Приехал вчера брат."]),
    M("Кто приехал вчера?", ["Вчера приехал брат.", "Брат приехал вчера.", "Брат вчера приехал."]),
    M("Где лежат ключи?", ["Ключи лежат на столе.", "На столе лежат ключи.", "Лежат на столе ключи."]),
    M("Что лежит на столе?", ["На столе лежат ключи.", "Ключи лежат на столе.", "Лежат ключи на столе."]),
    M("Neutral beginning of a story:", ["Жил-был в одной деревне старик.", "Старик жил-был в одной деревне.", "В одной деревне старик жил-был."], "Verb first — typical of fairy tales and narrative openings."),
    M("Emphatic: «Он ведь сам предложил!»", ["Сам он это предложил!", "Он это предложил сам.", "Предложил это он сам."], "Fronting the stressed word makes it emphatic."),
    M("Which sounds like a newspaper headline?", ["В Москве открылась новая выставка.", "Новая выставка в Москве открылась.", "Открылась новая выставка в Москве."], "Place → event → subject (new) at the end."),
    M("Как зовут твою сестру?", ["Сестру зовут Маша.", "Маша зовут сестру.", "Зовут Маша сестру."]),
    M("Who called you?", ["Мне звонила мама.", "Мама мне звонила.", "Звонила мама мне."]),
    M("What did mum do?", ["Мама мне позвонила.", "Мне позвонила мама.", "Позвонила мне мама."]),
    M("Which is more expressive (spoken)?", ["Хороший он человек!", "Он хороший человек.", "Человек он хороший."], "Inversion «adjective + pronoun + noun» is emotional."),
    M("«Даже» refers to what? «Даже Анна пришла.»", ["Анна", "пришла", "the whole sentence"], "даже, только, именно stand before the word they stress."),
    M("Choose the sentence where ONLY coffee was drunk:", ["Я пил только кофе.", "Только я пил кофе.", "Я только пил кофе."]),
    M("Choose: «Only I drank coffee»", ["Только я пил кофе.", "Я пил только кофе.", "Я только пил кофе."]),
    M("Answer to «Что случилось?» (all new):", ["Пришла весна.", "Весна пришла.", "Пришла-то весна."], "Everything new → verb + subject."),
    M("Answer to «А весна?»:", ["Весна уже пришла.", "Пришла весна уже.", "Уже пришла весна."]),
    O("В комнату вошла незнакомая женщина", "A woman I didn't know came into the room."),
    O("Эту книгу мне подарил отец", "It was my father who gave me this book.")
  ]});
theory("c2-word-order", [
  H("Theme → rheme"),
  P("Russian word order is free, but not random. The sentence moves from what we already know (<b>theme</b>) to what is new (<b>rheme</b>). In neutral speech, the rheme goes <b>last</b>."),
  TBL(["Question", "Natural answer", "New information"], [
    ["Кто написал «Войну и мир»?", "«Войну и мир» написал <b>Толстой</b>.", "who"],
    ["Что написал Толстой?", "Толстой написал <b>«Войну и мир»</b>.", "what"],
    ["Кто приехал вчера?", "Вчера приехал <b>брат</b>.", "who"],
    ["Когда приехал брат?", "Брат приехал <b>вчера</b>.", "when"]
  ]),
  NOTE("This is how Russian translates the English articles: <i>A woman came in</i> → В комнату вошла <b>женщина</b>. <i>The woman came in</i> → <b>Женщина</b> вошла в комнату."),
  H("Emphasis"),
  P("In speech, you can put the rheme first and stress it with your voice: <b>Толстой</b> написал «Войну и мир» (not Dostoevsky!). Particles <b>даже, только, именно</b> go right before the word they highlight."),
  EX([["Только я пил кофе.", "Only I drank coffee."], ["Я пил только кофе.", "I drank only coffee."], ["Хороший он человек!", "He's such a good person! (emotional)"]])
]);

/* ---------- C2: orthoepy (difficult stress & pronunciation) ---------- */
topic({ id: "c2-orthoepy", level: "C2", icon: "🗣️",
  title: { en: "Orthoepy: difficult stress & pronunciation", ru: "Орфоэпия: трудные ударения и произношение" },
  ins: { en: "Choose the norm (capital letter = stressed vowel).", ru: "Выберите норму (большая буква = ударная гласная)." },
  tip: { en: "These are the words that even native speakers argue about. The literary norm is the one in the dictionary — and the one examiners check.",
         ru: "Это слова, в которых ошибаются даже носители. Норма — та, что в словаре." },
  items: [
    M("ходатайство", ["ходАтайство", "ходатАйство"]),
    M("кухонный", ["кУхонный", "кухОнный"], "Norm: кУхонный (кухОнный is common but non-standard)."),
    M("оптовый", ["оптОвый", "Оптовый"]),
    M("начавший", ["начАвший", "нАчавший"]),
    M("баловать", ["баловАть", "бАловать"], "баловАть, избалОванный."),
    M("облегчить", ["облегчИть", "облЕгчить"], "Like углубИть, обострИть."),
    M("углубить", ["углубИть", "углУбить"]),
    M("кровоточащий", ["кровоточАщий", "кровотОчащий"]),
    M("диспансер", ["диспансЕр", "диспАнсер"]),
    M("мастерски", ["мастерскИ", "мАстерски"]),
    M("исстари", ["Исстари", "исстАри"]),
    M("донельзя", ["донЕльзя", "дОнельзя"]),
    M("обеспечение", ["обеспЕчение", "обеспечЕние"]),
    M("приговор", ["приговОр", "пригОвор"]),
    M("созыв", ["созЫв", "сОзыв"]),
    M("иконопись", ["Иконопись", "иконОпись"]),
    M("завидно", ["завИдно", "зАвидно"]),
    M("How is «что» pronounced?", ["[што]", "[что]"], "Same in «чтобы»: [штобы]."),
    M("How is «конечно» pronounced?", ["[канешна]", "[канечна]"], "чн → [шн] in конечно, скучно, яичница, нарочно."),
    M("How is «тест» pronounced?", ["[тэст]", "[тест]"], "Many loanwords keep a hard consonant before е: тест, кафе, модель, отель.")
  ]});
theory("c2-orthoepy", [
  H("Orthoepy = the norms of pronunciation"),
  P("At C2 level you are expected to know the dictionary stress in «tricky» words — the kind that appear in Russian school exams (ЕГЭ). Many native speakers get them wrong."),
  TBL(["Group", "Norm"], [
    ["verbs in -ить", "звонИт, включИт, облегчИт, углубИт, обострИт"],
    ["adjectives", "кУхонный, оптОвый, слИвовый (traditional), красИвее"],
    ["nouns", "ходАтайство, обеспЕчение, приговОр, созЫв, Иконопись, диспансЕр, каталОг, квартАл"],
    ["adverbs", "мастерскИ, Исстари, донЕльзя, завИдно"],
    ["participles", "кровоточАщий, избалОванный, зАгнутый, начАвший"]
  ]),
  H("Pronunciation"),
  TBL(["Spelling", "Sound", "Examples"], [
    ["чт", "[шт]", "что, чтобы (but: нечто [чт], почта [чт])"],
    ["чн", "[шн]", "конечно, скучно, яичница, нарочно, Ильинична"],
    ["е after a consonant in loanwords", "hard [э]", "тест, кафе, модель, отель, компьютер [тэ]"],
    ["-ого / -его", "[ова] / [ева]", "красного, его, сегодня"]
  ]),
  NOTE("Use the 🎵 <b>Stress</b> trainer to drill these words.")
]);
