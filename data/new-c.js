/* ===== New topics — C1 & C2 (Dec 2026) ===== */

/* ---------- C1: punctuation 2 ---------- */
var PQ = "Which sentence has the correct punctuation?";
topic({ id: "c1-punctuation-2", level: "C1", icon: "✒️",
  title: { en: "Punctuation: introductory words, complex sentences, dashes", ru: "Пунктуация: вводные слова, сложные предложения, тире" },
  ins: { en: "Choose the correctly punctuated sentence.", ru: "Выберите предложение с правильной пунктуацией." },
  tip: { en: "Introductory words are separated by commas on both sides: К сожалению, … Он, наверное, придёт. A comma always goes before что, чтобы, который, потому что, если, когда… Before а and но — always a comma; before и — only when it joins two full clauses. A dash goes between two nouns (Москва — столица) and between a noun and an infinitive (Моя мечта — стать врачом).",
         ru: "Вводные слова выделяются запятыми. Запятая перед что, чтобы, который, а, но. Перед и — только между частями сложного предложения. Тире между подлежащим и сказуемым-существительным." },
  items: [
    EN(M(PQ, ["К сожалению, он не пришёл.", "К сожалению он не пришёл.", "К, сожалению он не пришёл."], "«К сожалению» is an introductory phrase → comma."), "Unfortunately, he didn't come."),
    EN(M(PQ, ["Он, наверное, уже дома.", "Он наверное, уже дома.", "Он, наверное уже дома."], "An introductory word in the middle → commas on both sides."), "He's probably at home already."),
    EN(M(PQ, ["Я знаю, что ты прав.", "Я знаю что ты прав.", "Я знаю что, ты прав."], "Comma before «что» in a complex sentence."), "I know that you're right."),
    EN(M(PQ, ["Я думаю, он прав.", "Я думаю он прав."], "Even without «что», the two clauses are separated by a comma."), "I think he's right."),
    EN(M(PQ, ["Это книга, которую я купил вчера.", "Это книга которую я купил вчера."], "Comma before «который»."), "This is the book I bought yesterday."),
    EN(M(PQ, ["Я устал, но продолжаю работать.", "Я устал но продолжаю работать."], "Always a comma before «но»."), "I'm tired, but I keep working."),
    EN(M(PQ, ["Он читал книгу и пил чай.", "Он читал книгу, и пил чай."], "One subject + two verbs joined by «и» → no comma."), "He was reading a book and drinking tea."),
    EN(M(PQ, ["Солнце светило, и птицы пели.", "Солнце светило и птицы пели."], "Two full clauses (two subjects) joined by «и» → comma."), "The sun was shining and the birds were singing."),
    EN(M(PQ, ["Во-первых, это дорого.", "Во-первых это дорого."], "«Во-первых» is introductory → comma."), "Firstly, it's expensive."),
    EN(M(PQ, ["Если будет время, я позвоню.", "Если будет время я позвоню."], "The «если» clause is separated by a comma."), "If I have time, I'll call."),
    EN(M(PQ, ["Он не пришёл, потому что заболел.", "Он не пришёл потому что заболел."], "Comma before «потому что»."), "He didn't come because he fell ill."),
    EN(M(PQ, ["Он, однако, не согласился.", "Он однако не согласился.", "Он однако, не согласился."], "«Однако» in the middle of a sentence is introductory → commas on both sides."), "He, however, did not agree."),
    EN(M(PQ, ["Анна, иди сюда!", "Анна иди сюда!"], "Addressing someone → comma."), "Anna, come here!"),
    EN(M(PQ, ["Кажется, будет дождь.", "Кажется будет дождь."], "«Кажется» is introductory here → comma."), "It looks like it's going to rain."),
    EN(M(PQ, ["Он говорит как по-русски, так и по-английски.", "Он говорит, как по-русски, так и по-английски."], "«как …, так и» — a comma only before «так и»."), "He speaks both Russian and English."),
    EN(M(PQ, ["Москва — столица России.", "Москва столица России.", "Москва, столица России."], "Noun — noun (subject and predicate) → dash."), "Moscow is the capital of Russia."),
    EN(M(PQ, ["Моя мечта — стать врачом.", "Моя мечта, стать врачом.", "Моя мечта стать врачом."], "Noun — infinitive → dash."), "My dream is to become a doctor."),
    EN(M(PQ, ["Он врач.", "Он — врач."], "When the subject is a personal pronoun, there is normally no dash."), "He is a doctor."),
    EN(M(PQ, ["По-моему, это хорошая идея.", "По-моему это хорошая идея."], "«По-моему» is introductory → comma."), "In my opinion, it's a good idea."),
    EN(M(PQ, ["Ты, конечно, прав.", "Ты конечно, прав.", "Ты конечно прав."], "«Конечно» is introductory → commas on both sides."), "You're right, of course.")
  ]
});
theory("c1-punctuation-2", [
  H("1. Introductory words → commas"),
  P("Words that show the speaker's attitude, the order of ideas or the source are set off by commas. If they stand in the middle — commas on <b>both</b> sides."),
  CHIPS(["конечно", "наверное", "кажется", "к сожалению", "к счастью", "во-первых", "во-вторых", "например", "по-моему", "однако (in the middle)", "итак", "следовательно", "кстати", "может быть", "безусловно"]),
  EX([["<b>К сожалению,</b> он не пришёл.", "Unfortunately, he didn't come."], ["Он<b>, наверное,</b> уже дома.", "He's probably home already."]]),
  WARN("Not introductory: <b>вдруг, даже, именно, только, почти, всё-таки, вряд ли</b> — no commas."),
  H("2. Complex sentences"),
  P("A comma always separates clauses with что, чтобы, который, где, когда, если, потому что, так как, хотя…"),
  EX([["Я знаю<b>,</b> что ты прав.", ""], ["Это книга<b>,</b> которую я купил.", ""], ["Если будет время<b>,</b> я позвоню.", ""]]),
  H("3. Comma before и, а, но?"),
  TBL(["Situation", "Comma?", "Example"], [
    ["а, но", "always", "Я устал<b>,</b> но работаю."],
    ["и — one subject, two verbs", "no", "Он читал и пил чай."],
    ["и — two full clauses", "yes", "Солнце светило<b>,</b> и птицы пели."],
    ["как …, так и", "only before «так и»", "как по-русски<b>,</b> так и по-английски"]
  ]),
  H("4. The dash"),
  EX([["Москва <b>—</b> столица России.", "noun — noun"], ["Моя мечта <b>—</b> стать врачом.", "noun — infinitive"], ["Он врач.", "no dash after a pronoun"]])
]);

/* ---------- C1: -н- / -нн- ---------- */
var SQ = "Which spelling is correct?";
topic({ id: "c1-spelling-n", level: "C1", icon: "🖋️",
  title: { en: "Spelling: -н- or -нн-?", ru: "Н и НН в прилагательных и причастиях" },
  ins: { en: "Choose the correct spelling.", ru: "Выберите правильное написание." },
  tip: { en: "-НН-: noun stem in н + suffix -н- (лимон → лимонный); suffixes -онн-, -енн- (традиционный, клюквенный); participles with a prefix, a dependent word or -ованн- / -ёванн- (прочитанная книга, картошка, жаренная на масле, маринованный). -Н-: suffixes -ан-, -ян-, -ин- (кожаный, серебряный, лебединый — but стеклянный, оловянный, деревянный); verbal adjectives without a prefix (жареная картошка, варёное яйцо); short participles (книга прочитана). Exception: ветреный.",
         ru: "НН: -онн-, -енн-, н+н, причастия с приставкой / зависимым словом / -ованн-. Н: -ан-, -ян-, -ин- (кроме стеклянный, оловянный, деревянный), отглагольные без приставки, краткие причастия." },
  items: [
    EN(M(SQ, ["лимонный", "лимоный"], "лимон + -н- → нн."), "lemon (adj.)"),
    EN(M(SQ, ["кожаный", "кожанный"], "Suffix -ан- → one н."), "leather (adj.)"),
    EN(M(SQ, ["деревянный", "деревяный"], "Exception: стеклянный, оловянный, деревянный."), "wooden"),
    EN(M(SQ, ["серебряный", "серебрянный"], "Suffix -ян- → one н."), "silver (adj.)"),
    EN(M(SQ, ["традиционный", "традиционый"], "Suffix -онн- → нн."), "traditional"),
    EN(M(SQ, ["стеклянный", "стекляный"], "Exception → нн."), "glass (adj.)"),
    EN(M(SQ, ["клюквенный", "клюквеный"], "Suffix -енн- → нн."), "cranberry (adj.)"),
    EN(M(SQ, ["жареная картошка", "жаренная картошка"], "No prefix, no dependent words → verbal adjective, one н."), "fried potatoes"),
    EN(M(SQ, ["картошка, жаренная на масле", "картошка, жареная на масле"], "A dependent word («на масле») → participle, нн."), "potatoes fried in oil"),
    EN(M(SQ, ["прочитанная книга", "прочитаная книга"], "Prefix (про-) → participle, нн."), "a book that has been read"),
    EN(M(SQ, ["Книга прочитана.", "Книга прочитанна."], "Short participle → one н."), "The book has been read."),
    EN(M(SQ, ["маринованные грибы", "маринованые грибы"], "-ованн- → нн."), "pickled mushrooms"),
    EN(M(SQ, ["ветреный день", "ветренный день"], "Exception: ветреный."), "a windy day"),
    EN(M(SQ, ["лебединый", "лебединный"], "Suffix -ин- → one н."), "swan (adj.)"),
    EN(M(SQ, ["утренний", "утрений"], "утро + -енн- → нн."), "morning (adj.)"),
    EN(M(SQ, ["варёное яйцо", "варённое яйцо"], "No prefix, no dependent words → one н."), "a boiled egg"),
    EN(M(SQ, ["сломанный стул", "сломаный стул"], "Prefix (с-) → нн."), "a broken chair"),
    EN(M(SQ, ["Работа сделана.", "Работа сделанна."], "Short participle → one н."), "The work is done."),
    EN(M(SQ, ["длинный", "длиный"], "Root длин- + suffix -н- → нн."), "long"),
    EN(M(SQ, ["юный", "юнный"], "The н is part of the root, no suffix -н- → one н."), "young")
  ]
});
theory("c1-spelling-n", [
  H("Adjectives from nouns"),
  TBL(["Rule", "Spelling", "Examples"], [
    ["noun stem in н + -н-", "<b>нн</b>", "лимо<b>нн</b>ый, дли<b>нн</b>ый, осе<b>нн</b>ий"],
    ["suffixes -онн-, -енн-", "<b>нн</b>", "традици<b>онн</b>ый, клюкв<b>енн</b>ый, утр<b>енн</b>ий"],
    ["suffixes -ан-, -ян-, -ин-", "<b>н</b>", "кож<b>ан</b>ый, серебр<b>ян</b>ый, лебед<b>ин</b>ый"]
  ]),
  WARN("Exceptions with нн: стекля<b>нн</b>ый, оловя<b>нн</b>ый, деревя<b>нн</b>ый. Exception with н: ветр<b>ен</b>ый."),
  H("Participles vs verbal adjectives"),
  FLOW(["Is there a prefix, a dependent word or -ованн-?", "yes → НН (participle)", "no → Н (adjective)"]),
  TBL(["One н", "Two н"], [
    ["жар<b>ен</b>ая картошка", "<b>за</b>жаре<b>нн</b>ая картошка, жаре<b>нн</b>ая <b>на масле</b>"],
    ["вар<b>ён</b>ое яйцо", "<b>с</b>варе<b>нн</b>ое яйцо"],
    ["", "марин<b>ованн</b>ые грибы (-ованн- always нн)"]
  ]),
  H("Short forms"),
  P("Short participles always have <b>one</b> н: книга прочита<b>н</b>а, работа сдела<b>н</b>а, окна закрыт<b>ы</b>."),
  NOTE("Short adjectives keep the нн of the full form: длинный → длинна, традиционный → традиционна.")
]);

/* ---------- C1: пре- / при- ---------- */
topic({ id: "c1-pre-pri", level: "C1", icon: "🔤",
  title: { en: "Spelling: пре- or при-?", ru: "Приставки пре- и при-" },
  ins: { en: "Choose the correct word.", ru: "Выберите правильное слово." },
  tip: { en: "ПРИ- = approaching (приехать), joining (пришить), being near (пригород), incompleteness (приоткрыть). ПРЕ- = «very» (прекрасный) or «пере-» (преодолеть, превратить, прервать). Some words must be memorised: президент, преследовать, привилегия, приоритет. Watch out for pairs: пребывать (stay) / прибывать (arrive), предать (betray) / придать (add), преступить (break) / приступить (start).",
         ru: "ПРИ- — приближение, присоединение, близость, неполнота. ПРЕ- = очень или пере-. Пребывать / прибывать, предать / придать, преступить / приступить." },
  items: [
    EN(M("пр…красный", ["прекрасный", "прикрасный"], "пре- = очень (very beautiful)."), "beautiful"),
    EN(M("пр…ехать", ["приехать", "преехать"], "Approaching → при-."), "to arrive"),
    EN(M("пр…одолеть", ["преодолеть", "приодолеть"], "пре- = пере- (to get over)."), "to overcome"),
    EN(M("пр…морский", ["приморский", "преморский"], "Near the sea → при-."), "seaside (adj.)"),
    EN(M("пр…открыть (open a little)", ["приоткрыть", "преоткрыть"], "Incompleteness → при-."), "to open slightly"),
    EN(M("пр…вратить", ["превратить", "привратить"], "пре- = пере- (turn into)."), "to turn into"),
    EN(M("пр…шить пуговицу", ["пришить", "прешить"], "Joining → при-."), "to sew on a button"),
    EN(M("пр…зидент", ["президент", "призидент"], "Memorise: президент."), "president"),
    EN(M("пр…вилегия", ["привилегия", "превилегия"], "Memorise: привилегия."), "privilege"),
    EN(M("Поезд ___ в 10:00.", ["прибывает", "пребывает"], "Arrives → при- (approaching)."), "The train arrives at 10:00."),
    EN(M("Он ___ в отличном настроении.", ["пребывает", "прибывает"], "Is (stays) in a state → пребывать."), "He is in an excellent mood."),
    EN(M("Он ___ друга.", ["предал", "придал"], "Betrayed → предать."), "He betrayed his friend."),
    EN(M("Это ___ ему уверенности.", ["придало", "предало"], "Gave, added → придать."), "This gave him confidence."),
    EN(M("Мы ___ к работе.", ["приступили", "преступили"], "Started → приступить."), "We started work."),
    EN(M("Он ___ закон.", ["преступил", "приступил"], "Broke (stepped over) → преступить."), "He broke the law."),
    EN(M("Она ___ лжецов.", ["презирает", "призирает"], "To despise → презирать (memorise)."), "She despises liars."),
    EN(M("пр…городный поезд", ["пригородный", "прегородный"], "Near the city → при-."), "a suburban train"),
    EN(M("пр…милый (very sweet)", ["премилый", "примилый"], "пре- = очень."), "very sweet"),
    EN(M("пр…следовать", ["преследовать", "приследовать"], "Memorise: преследовать."), "to pursue, to persecute"),
    EN(M("пр…оритет", ["приоритет", "преоритет"], "Memorise: приоритет."), "priority")
  ]
});
theory("c1-pre-pri", [
  H("ПРИ- has four meanings"),
  TBL(["Meaning", "Examples"], [
    ["approaching, arriving", "<b>при</b>ехать, <b>при</b>йти, <b>при</b>бывать"],
    ["joining, attaching", "<b>при</b>шить, <b>при</b>клеить, <b>при</b>бавить"],
    ["being near", "<b>при</b>город, <b>при</b>морский, <b>при</b>школьный"],
    ["not completely", "<b>при</b>открыть, <b>при</b>сесть, <b>при</b>остановить"]
  ]),
  H("ПРЕ- has two meanings"),
  TBL(["Meaning", "Test", "Examples"], [
    ["«very»", "replace with очень", "<b>пре</b>красный, <b>пре</b>милый, <b>пре</b>интересный"],
    ["like «пере-»", "replace with пере-", "<b>пре</b>одолеть, <b>пре</b>вратить, <b>пре</b>рвать"]
  ]),
  H("Pairs that change the meaning"),
  TBL(["ПРЕ-", "ПРИ-"], [
    ["<b>пре</b>бывать — to stay, to be", "<b>при</b>бывать — to arrive"],
    ["<b>пре</b>дать — to betray", "<b>при</b>дать — to add, to give"],
    ["<b>пре</b>ступить закон — to break", "<b>при</b>ступить к работе — to start"],
    ["<b>пре</b>зирать — to despise", "<b>при</b>зирать — to look after (rare)"],
    ["<b>пре</b>емник — successor", "<b>при</b>ёмник — receiver, radio"]
  ]),
  WARN("Memorise: <b>пре</b>зидент, <b>пре</b>следовать, <b>пре</b>парат, <b>пре</b>тензия, <b>при</b>вилегия, <b>при</b>оритет, <b>при</b>митивный, <b>при</b>мадонна.")
]);

/* ---------- C1: official style ---------- */
topic({ id: "c1-nominal-style", level: "C1", icon: "📑",
  title: { en: "Official style: verbal nouns (оказывать помощь, принимать решение)", ru: "Официально-деловой стиль: отглагольные существительные" },
  ins: { en: "Choose the correct word or form.", ru: "Выберите правильное слово или форму." },
  tip: { en: "Official and academic Russian often replaces a verb with «verb + noun»: помогать → оказывать помощь, решать → принимать решение, контролировать → осуществлять контроль, участвовать → принимать участие, изменять → вносить изменения. The noun is followed by the genitive: решение проблемы, рост цен.",
         ru: "Глагол → глагол + существительное: оказывать помощь, принимать решение, осуществлять контроль. Существительное + родительный: рост цен." },
  items: [
    EN(M("помогать → оказывать ___", ["помощь", "помогание", "помощи"], "оказывать помощь."), "to provide assistance"),
    EN(M("решать → принимать ___", ["решение", "решать", "решению"], "принимать решение."), "to make a decision"),
    EN(M("контролировать → осуществлять ___", ["контроль", "контролирование", "контроля"], "осуществлять контроль."), "to exercise control"),
    EN(M("исследовать → проводить ___", ["исследование", "исследовать"], "проводить исследование."), "to conduct research"),
    EN(M("изменять → вносить ___", ["изменения", "изменить", "изменениям"], "вносить изменения."), "to make changes"),
    EN(M("влиять → оказывать ___", ["влияние", "влиять", "влиянию"], "оказывать влияние."), "to have an influence"),
    EN(M("участвовать → принимать ___", ["участие", "участвовать", "участию"], "принимать участие."), "to take part"),
    EN(M("«Цены выросли.» — the official version:", ["Наблюдается рост цен.", "Цены росли.", "Цен рост."], "Verbal noun + genitive: рост цен."), "Prices have risen. → A rise in prices is observed."),
    EN(M("проверять документы → ___ документов", ["проверка", "проверить", "проверял"], "Noun + genitive."), "checking documents"),
    EN(M("Which is more formal?", ["В связи с ростом цен…", "Потому что цены выросли…"], "A complex preposition + noun is typical of official style."), "Due to the rise in prices…"),
    EN(M("___ года цены выросли на 5%.", ["В течение", "В течении"], "«During» (time) → в течение."), "Over the year prices rose by 5%."),
    EN(M("оплатить → произвести ___", ["оплату", "оплата", "оплаты"], "произвести (что?) оплату."), "to make a payment"),
    EN(M("обращать внимание → уделять ___ чему-либо", ["внимание", "внимания"], "уделять внимание (accusative)."), "to pay attention to something"),
    EN(M("«Просим вас ___ документы до 1 марта.»", ["предоставить", "показать нам", "закинуть"], "Official style → предоставить."), "Please submit the documents by 1 March."),
    EN(M("увеличить → ___", ["увеличение", "увеличивание", "увеличка"], "увеличить → увеличение."), "an increase"),
    EN(I("развивать экономику → развитие ___", "экономики", "Noun + genitive."), "economic development"),
    EN(I("подписать договор → подписание ___", "договора", "Noun + genitive."), "signing the contract"),
    EN(I("отказаться → ___ (noun)", "отказ", "отказаться → отказ."), "a refusal"),
    O("Компания приняла решение о расширении производства.", "The company made a decision to expand production."),
    O("Мы осуществляем контроль за качеством продукции.", "We monitor the quality of the products.")
  ]
});
theory("c1-nominal-style", [
  H("Why official Russian sounds so «heavy»"),
  P("In documents, reports and academic texts verbs are often replaced by a «verb + noun» pair. It sounds more formal and impersonal."),
  TBL(["Everyday", "Official"], [
    ["помогать", "<b>оказывать помощь</b>"],
    ["решать", "<b>принимать решение</b>"],
    ["участвовать", "<b>принимать участие</b>"],
    ["контролировать", "<b>осуществлять контроль</b>"],
    ["изменять", "<b>вносить изменения</b>"],
    ["влиять", "<b>оказывать влияние</b>"],
    ["исследовать", "<b>проводить исследование</b>"],
    ["платить", "<b>производить оплату</b>"]
  ]),
  H("The noun takes the genitive"),
  EX([["рост цен", "a rise in prices"], ["решение проблемы", "solving the problem"], ["подписание договора", "signing the contract"], ["развитие экономики", "economic development"]]),
  H("Typical formal phrases"),
  EX([["В связи с ростом цен…", "Due to the rise in prices…"], ["В течение года…", "During the year…"], ["Просим предоставить документы.", "Please submit the documents."]]),
  WARN("Don't overdo it in everyday speech — «осуществить покупку хлеба» instead of «купить хлеб» sounds funny. Use this style for letters, reports and essays.")
]);

/* ---------- C1: linking words ---------- */
topic({ id: "c1-linking", level: "C1", icon: "🧩",
  title: { en: "Linking words: тем не менее, следовательно, кроме того", ru: "Связки в тексте: тем не менее, следовательно" },
  ins: { en: "Choose the best linking word.", ru: "Выберите подходящую связку." },
  tip: { en: "Order: во-первых, во-вторых, наконец. Contrast: однако, тем не менее, с одной стороны … с другой стороны. Cause: так как, в связи с тем что, благодаря тому что. Result: поэтому, следовательно, таким образом. Adding: кроме того, более того, к тому же. Conclusion: итак, подводя итог.",
         ru: "Порядок, противопоставление, причина, следствие, добавление, вывод: во-первых, тем не менее, в связи с, следовательно, кроме того, итак." },
  items: [
    EN(M("Погода была плохая. ___ , мы решили поехать.", ["Тем не менее", "Следовательно", "Кроме того"], "Contrast (despite that) → тем не менее."), "The weather was bad. Nevertheless, we decided to go."),
    EN(M("Цены выросли. ___ , люди стали меньше покупать.", ["Следовательно", "Тем не менее", "Во-первых"], "Result → следовательно."), "Prices rose. Consequently, people started buying less."),
    EN(M("Эта работа интересная. ___ , она хорошо оплачивается.", ["Кроме того", "Однако", "Итак"], "Adding → кроме того."), "This job is interesting. Besides, it's well paid."),
    EN(M("___ , можно сделать вывод, что проект успешен.", ["Таким образом", "Однако", "Во-первых"], "Conclusion → таким образом."), "Thus, we can conclude that the project is successful."),
    EN(M("С ___ стороны, это дорого, с другой — очень удобно.", ["одной", "первой", "одна"], "Fixed phrase: с одной стороны … с другой стороны."), "On the one hand it's expensive, on the other it's very convenient."),
    EN(M("Рейс отменён ___ плохой погодой.", ["в связи с", "благодаря", "несмотря на"], "Official cause → в связи с + instrumental."), "The flight is cancelled due to bad weather."),
    EN(M("___ тому что он много работал, он добился успеха.", ["Благодаря", "Из-за", "Несмотря на"], "Good result → благодаря тому что."), "Thanks to working hard, he achieved success."),
    EN(M("___ на трудности, мы закончили проект вовремя.", ["Несмотря", "Благодаря", "Вследствие"], "Concession → несмотря на."), "Despite the difficulties, we finished the project on time."),
    EN(M("___ того чтобы спорить, давайте найдём решение.", ["Вместо", "Кроме", "Благодаря"], "Instead of → вместо того чтобы."), "Instead of arguing, let's find a solution."),
    EN(M("Он не только умный, ___ и очень добрый.", ["но", "а", "однако"], "Fixed pair: не только …, но и."), "He's not only clever but also very kind."),
    EN(M("Чем больше читаешь, ___ богаче твой язык.", ["тем", "так", "то"], "Fixed pair: чем …, тем."), "The more you read, the richer your language."),
    EN(M("По мере того ___ росла компания, росли и проблемы.", ["как", "что", "чем"], "Fixed: по мере того как (as, in proportion)."), "As the company grew, so did the problems."),
    EN(M("___ , подведём итоги.", ["Итак", "Однако", "Более того"], "Summing up → итак."), "So, let's sum up."),
    EN(M("Он опоздал. ___ , он забыл документы.", ["Более того", "Следовательно", "Тем не менее"], "Adding something even stronger → более того."), "He was late. What's more, he forgot the documents."),
    EN(M("Это решение, ___ , имеет и недостатки.", ["однако", "следовательно", "итак"], "Contrast in the middle → однако."), "This solution, however, also has drawbacks."),
    EN(I("Во-первых, это дёшево. Во-___ , это быстро.", "вторых", "во-первых, во-вторых."), "Firstly, it's cheap. Secondly, it's fast."),
    EN(I("В ___ с ремонтом магазин закрыт.", "связи", "в связи с + instrumental."), "The shop is closed due to renovation."),
    EN(I("Тем не ___ , мы продолжили работу.", "менее", "тем не менее."), "Nevertheless, we continued working."),
    O("Таким образом, проблема требует срочного решения.", "Thus, the problem requires an urgent solution."),
    O("С одной стороны, это полезно, с другой стороны, это дорого.", "On the one hand it's useful, on the other hand it's expensive.")
  ]
});
theory("c1-linking", [
  H("The words that hold an essay together"),
  TBL(["Function", "Linking words"], [
    ["order", "во-первых, во-вторых, в-третьих, наконец"],
    ["contrast", "однако, тем не менее, в то же время, с одной стороны … с другой стороны"],
    ["cause", "так как, в связи с тем что, благодаря тому что, ввиду того что"],
    ["result", "поэтому, следовательно, таким образом, в результате"],
    ["adding", "кроме того, более того, к тому же, помимо этого"],
    ["concession", "несмотря на то что, хотя, вопреки"],
    ["conclusion", "итак, в заключение, подводя итог"]
  ]),
  H("Fixed pairs"),
  EX([["не только …, но и …", "not only … but also …"], ["чем …, тем …", "the more … the more …"], ["как …, так и …", "both … and …"], ["по мере того как", "as (gradually)"], ["вместо того чтобы", "instead of"]]),
  NOTE("Most of these are introductory and need commas: <b>Тем не менее,</b> … <b>Следовательно,</b> … <b>Кроме того,</b> …"),
  WARN("«Тем не менее» = nevertheless (contrast). «Следовательно» = therefore (result). Don't mix them up!")
]);

/* ---------- C2: tricky government ---------- */
topic({ id: "c2-tricky-government", level: "C2", icon: "🎩",
  title: { en: "Tricky government: оплатить проезд, отзыв о, рецензия на", ru: "Трудные случаи управления" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "Similar words, different cases: оплатить что — платить за что; отзыв о чём — рецензия на что; уверенность в чём — вера во что; обращать внимание на что — уделять внимание чему; преимущество перед чем — превосходство над чем; беспокоиться о ком — тревожиться за кого; скучать по кому; согласно чему (dative); по приезде, по окончании (по + prepositional = after).",
         ru: "оплатить проезд / платить за проезд; отзыв о / рецензия на; согласно приказу; по приезде; скучать по." },
  items: [
    EN(M("Не забудьте оплатить ___ .", ["проезд", "за проезд"], "оплатить что (no preposition)."), "Don't forget to pay the fare."),
    EN(M("Нужно заплатить ___ .", ["за квартиру", "квартиру"], "платить / заплатить за что."), "We need to pay for the flat."),
    EN(M("Он написал рецензию ___ фильм.", ["на", "о"], "рецензия на что."), "He wrote a review of the film."),
    EN(M("Он оставил отзыв ___ книге.", ["о", "на"], "отзыв о чём."), "He left a review of the book."),
    EN(M("Я уверен ___ успехе.", ["в", "на"], "уверен в чём (prepositional)."), "I'm sure of success."),
    EN(M("Вера ___ победу помогла им.", ["в", "на"], "вера во что (accusative)."), "Faith in victory helped them."),
    EN(M("Обратите внимание ___ эту ошибку.", ["на", "к"], "обращать внимание на что."), "Pay attention to this mistake."),
    EN(M("Уделите внимание ___ .", ["этой ошибке", "на эту ошибку"], "уделять внимание чему (dative, no preposition)."), "Pay attention to this mistake."),
    EN(M("У нас есть преимущество ___ конкурентами.", ["перед", "над"], "преимущество перед кем."), "We have an advantage over our competitors."),
    EN(M("Они доказали своё превосходство ___ противником.", ["над", "перед"], "превосходство над кем."), "They proved their superiority over the opponent."),
    EN(M("Мама беспокоится ___ сыне.", ["о", "за"], "беспокоиться о ком."), "Mum is worried about her son."),
    EN(M("Мама тревожится ___ сына.", ["за", "о"], "тревожиться за кого."), "Mum is anxious about her son."),
    EN(M("Согласно ___ , офис закрыт. (приказ)", ["приказу", "приказа"], "согласно + dative."), "According to the order, the office is closed."),
    EN(M("По ___ в Москву я позвоню. (приезд)", ["приезде", "приезду"], "по + prepositional = after: по приезде."), "On arriving in Moscow I'll call."),
    EN(M("Он удивился ___ .", ["этой новости", "этой новостью"], "удивляться чему (dative)."), "He was surprised by this news."),
    EN(M("Все были поражены ___ .", ["её талантом", "её таланту"], "поражаться чем (instrumental)."), "Everyone was amazed by her talent."),
    EN(M("Такая щедрость свойственна ___ .", ["ему", "для него"], "свойственно кому (dative); but характерно для кого."), "Such generosity is typical of him."),
    EN(M("Я очень скучаю ___ .", ["по тебе", "о тебе", "за тобой"], "скучать по кому."), "I miss you very much."),
    EN(I("Отзыв ___ спектакле был очень положительным.", "о", "отзыв о чём."), "The review of the play was very positive."),
    EN(I("По ___ университета он уехал в Москву. (окончание)", "окончании", "по + prepositional = after."), "After graduating from university he left for Moscow.")
  ]
});
theory("c2-tricky-government", [
  H("Similar meaning — different construction"),
  TBL(["Word", "Construction", "Example"], [
    ["оплатить / платить", "оплатить <b>что</b> / платить <b>за что</b>", "оплатить проезд / заплатить за проезд"],
    ["отзыв / рецензия", "отзыв <b>о чём</b> / рецензия <b>на что</b>", "отзыв о книге / рецензия на книгу"],
    ["уверенность / вера", "уверенность <b>в чём</b> / вера <b>во что</b>", "уверенность в успехе / вера в победу"],
    ["обращать / уделять внимание", "<b>на что</b> / <b>чему</b>", "обратить внимание на ошибку / уделить внимание ошибке"],
    ["преимущество / превосходство", "<b>перед чем</b> / <b>над чем</b>", "преимущество перед конкурентами / превосходство над противником"],
    ["беспокоиться / тревожиться", "<b>о ком</b> / <b>за кого</b>", "беспокоиться о сыне / тревожиться за сына"],
    ["удивляться / поражаться", "<b>чему</b> / <b>чем</b>", "удивиться новости / поразиться таланту"],
    ["характерно / свойственно", "<b>для кого</b> / <b>кому</b>", "характерно для него / свойственно ему"]
  ]),
  H("Prepositions with surprising cases"),
  EX([["согласно приказ<b>у</b>, вопреки правил<b>ам</b>, благодаря друг<b>у</b>", "+ dative"], ["по приезд<b>е</b>, по окончани<b>и</b>, по возвращени<b>и</b>", "по + prepositional = after"], ["скучать по теб<b>е</b>, по дом<b>у</b>", "по + dative"]]),
  WARN("A very common mistake: «оплатить <s>за</s> проезд». Correct: <b>оплатить проезд</b> or <b>заплатить за проезд</b>.")
]);

/* ---------- C2: agreement ---------- */
var AQ = "Choose the correct form.";
topic({ id: "c2-agreement", level: "C2", icon: "⚖️",
  title: { en: "Tricky agreement: кофе, МГУ, большинство, кто из вас", ru: "Трудные случаи согласования" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "кофе and евро are masculine; most indeclinable nouns for things are neuter (новое кафе, такси приехало); animals are masculine (шимпанзе съел). Cities take the gender of «город» (солнечный Сочи). Abbreviations agree with the main word (МГУ основан — университет; ООН приняла — организация). Quantity and time → singular neuter: прошло пять лет. ни один, каждый, кто → singular. In the strict written norm «большинство студентов» takes a singular verb.",
         ru: "Кофе, евро — м. р. Кафе, такси — ср. р. МГУ основан, ООН приняла. Прошло пять лет. Кто из вас пришёл? Большинство сдало." },
  items: [
    EN(M("___ кофе", ["горячий", "горячее"], "кофе is masculine."), "hot coffee"),
    EN(M("___ кафе", ["новое", "новый", "новая"], "Indeclinable nouns for things are neuter."), "a new café"),
    EN(M("___ пальто", ["зимнее", "зимний"], "Neuter."), "a winter coat"),
    EN(M("Сочи ___ на берегу Чёрного моря.", ["расположен", "расположено"], "Cities take the gender of «город» (masculine)."), "Sochi is located on the Black Sea coast."),
    EN(M("Тбилиси — ___ город.", ["красивый", "красивое"], "город → masculine."), "Tbilisi is a beautiful city."),
    EN(M("Шимпанзе ___ банан.", ["съел", "съело"], "Animals are masculine by default."), "The chimpanzee ate the banana."),
    EN(M("Врач Петрова ___ к пациенту.", ["пришла", "пришёл"], "With a female name, the verb agrees with the person."), "Doctor Petrova came to the patient."),
    EN(M("С тех пор ___ пять лет.", ["прошло", "прошли"], "Time and quantity → singular neuter."), "Five years have passed since then."),
    EN(M("Мне ___ двадцать лет.", ["исполнилось", "исполнились"], "Age, quantity → singular neuter."), "I've turned twenty."),
    EN(M("Ни один из студентов не ___ .", ["пришёл", "пришли"], "ни один → singular."), "Not one of the students came."),
    EN(M("Каждый из нас ___ это.", ["знает", "знаем"], "каждый → 3rd person singular."), "Each of us knows it."),
    EN(M("Кто из вас ___ первым?", ["пришёл", "пришли"], "кто → singular masculine."), "Which of you came first?"),
    EN(M("Мама с папой ___ в театр.", ["пошли", "пошла"], "Both act together as equals → plural."), "Mum and Dad went to the theatre."),
    EN(M("Мама с ребёнком ___ к врачу.", ["пошла", "пошли"], "The child just accompanies → singular."), "The mother went to the doctor with her child."),
    EN(M("Часы ___ .", ["остановились", "остановился"], "Plural-only noun → plural verb."), "The clock has stopped."),
    EN(M("МГУ ___ в 1755 году.", ["основан", "основано", "основана"], "Main word: университет (masculine)."), "Moscow State University was founded in 1755."),
    EN(M("ООН ___ резолюцию.", ["приняла", "принял", "приняло"], "Main word: организация (feminine)."), "The UN adopted a resolution."),
    EN(M("Евро ___ .", ["подорожал", "подорожало"], "евро is masculine."), "The euro has gone up."),
    EN(M("Такси уже ___ .", ["приехало", "приехал"], "Indeclinable noun for a thing → neuter."), "The taxi has already arrived."),
    EN(M("Большинство студентов ___ экзамен. (strict written norm)", ["сдало", "сдали"], "In the strict norm, «большинство» takes a singular verb; the plural is common in speech."), "Most students passed the exam.")
  ]
});
theory("c2-agreement", [
  H("Indeclinable nouns: what gender?"),
  TBL(["Type", "Gender", "Example"], [
    ["things", "neuter", "нов<b>ое</b> кафе, зимн<b>ее</b> пальто, такси приехал<b>о</b>"],
    ["кофе, евро", "masculine", "горяч<b>ий</b> кофе, евро подорожал"],
    ["animals", "masculine", "шимпанзе съел, смешн<b>ой</b> кенгуру"],
    ["cities, rivers", "gender of город / река", "солнечн<b>ый</b> Сочи, полноводн<b>ая</b> Миссисипи"]
  ]),
  H("Abbreviations agree with the main word"),
  EX([["МГУ (университет) основан", "masculine"], ["ООН (организация) приняла", "feminine"], ["РФ (федерация) подписала", "feminine"]]),
  H("Singular or plural verb?"),
  TBL(["Subject", "Verb", "Example"], [
    ["time, quantity", "singular neuter", "Прошл<b>о</b> пять лет. Мне исполнил<b>ось</b> 20."],
    ["ни один, каждый, кто", "singular", "Кто из вас пришёл? Каждый знает."],
    ["X с Y (equals)", "plural", "Мама с папой пошли."],
    ["X с Y (Y accompanies)", "singular", "Мама с ребёнком пошла к врачу."],
    ["большинство, ряд, часть", "singular (strict norm)", "Большинство студентов сдало экзамен."]
  ]),
  NOTE("With «большинство» the plural is also widely used, especially with people acting separately: Большинство студентов, сдавших экзамен, уехали домой.")
]);

/* ---------- C2: together or apart ---------- */
topic({ id: "c2-together-apart", level: "C2", icon: "🧱",
  title: { en: "Together or apart: тоже / то же, чтобы / что бы, зато / за то", ru: "Слитно или раздельно: тоже / то же, чтобы / что бы" },
  ins: { en: "Choose the correct spelling.", ru: "Выберите правильное написание." },
  tip: { en: "тоже, также = also (you can replace them with «и»). то же, так же = the same, in the same way (often followed by «что» or «как»). чтобы = in order to; что бы = whatever (with «ни»). зато = but on the other hand; за то = for that (Спасибо за то, что…). причём = and besides; при чём = what does it have to do with. вследствие, в течение, несмотря на — together.",
         ru: "тоже = и; то же = то же самое. чтобы — цель; что бы ни. зато = но; за то, что. причём / при чём. Вследствие, в течение, несмотря на." },
  items: [
    EN(M("Я ___ люблю джаз. (also)", ["тоже", "то же"], "Replace with «и» → тоже."), "I like jazz too."),
    EN(M("Мы заказали ___ , что и вчера.", ["то же", "тоже"], "«The same as» → то же, что."), "We ordered the same as yesterday."),
    EN(M("Он ___ говорит по-французски. (also)", ["также", "так же"], "«Also» → также."), "He also speaks French."),
    EN(M("Она танцует ___ красиво, как её мама.", ["так же", "также"], "«In the same way as» → так же, как."), "She dances as beautifully as her mother."),
    EN(M("Я пришёл, ___ помочь.", ["чтобы", "что бы"], "Purpose → чтобы."), "I came to help."),
    EN(M("___ ты ни говорил, я не изменю решение.", ["Что бы", "Чтобы"], "«Whatever» → что бы ни."), "Whatever you say, I won't change my decision."),
    EN(M("Дом старый, ___ недорогой.", ["зато", "за то"], "«But on the other hand» → зато."), "The house is old, but it's cheap."),
    EN(M("Спасибо ___ , что ты пришёл.", ["за то", "зато"], "«For the fact that» → за то, что."), "Thank you for coming."),
    EN(M("___ тут я? Это не моя вина!", ["При чём", "Причём"], "«What does it have to do with me?» → при чём."), "What have I got to do with it? It's not my fault!"),
    EN(M("Он пришёл вовремя, ___ первым.", ["причём", "при чём"], "«And besides» → причём."), "He came on time, and he was the first."),
    EN(M("___ дождя матч отменили.", ["Вследствие", "В следствии"], "«Because of» → вследствие (one word)."), "The match was cancelled due to rain."),
    EN(M("___ года цены росли.", ["В течение", "В течении"], "«During» → в течение (ends in -е)."), "Prices rose throughout the year."),
    EN(M("___ на дождь, мы пошли гулять.", ["Несмотря", "Не смотря"], "«Despite» → несмотря на."), "Despite the rain, we went for a walk."),
    EN(M("Он шёл, ___ по сторонам.", ["не смотря", "несмотря"], "«Not looking» (a verb form) → не смотря."), "He walked without looking around."),
    EN(M("Я ___ согласен.", ["тоже", "то же"], "«Also» → тоже."), "I agree too."),
    EN(M("Сделай ___ самое.", ["то же", "тоже"], "«The same» → то же самое."), "Do the same."),
    EN(M("___ ты ни выбрал, я буду рад.", ["Что бы", "Чтобы"], "«Whatever» → что бы ни."), "Whatever you choose, I'll be happy."),
    EN(M("Я сказал это, ___ ты знал правду.", ["чтобы", "что бы"], "Purpose → чтобы."), "I said it so that you'd know the truth."),
    EN(M("Наша команда ___ участвовала в турнире. (also)", ["также", "так же"], "«Also» → также."), "Our team also took part in the tournament."),
    EN(M("Всё было ___ , как в прошлом году.", ["так же", "также"], "«The same as» → так же, как."), "Everything was the same as last year.")
  ]
});
theory("c2-together-apart", [
  H("The test: can you replace it with «и»?"),
  TBL(["Together", "Apart"], [
    ["<b>тоже, также</b> = also<br>Я тоже иду. = И я иду.", "<b>то же, так же</b> = the same<br>Я хочу то же, что и ты. Он поёт так же, как брат."],
    ["<b>чтобы</b> = in order to<br>Я пришёл, чтобы помочь.", "<b>что бы</b> = whatever<br>Что бы ни случилось…"],
    ["<b>зато</b> = but on the other hand<br>Дорого, зато удобно.", "<b>за то</b> = for that<br>Спасибо за то, что пришёл."],
    ["<b>причём</b> = and besides<br>Он пришёл, причём первым.", "<b>при чём</b> = to do with<br>При чём тут я?"]
  ]),
  NOTE("Tip: if you can add «самое» after то / так — write apart: <b>то же самое</b>, <b>так же, как</b>."),
  H("Prepositions written together"),
  EX([["вследствие дождя", "because of the rain"], ["в течение года", "during the year (-е at the end!)"], ["несмотря на дождь", "despite the rain"], ["ввиду, вроде, наподобие", "in view of, like, similar to"]]),
  WARN("<b>Не смотря</b> by tradition stays apart when it's a verb form: Он шёл, <b>не смотря</b> по сторонам (not looking).")
]);

/* ---------- C2: complex numerals ---------- */
topic({ id: "c2-complex-numerals", level: "C2", icon: "📊",
  title: { en: "Declension of numerals: сорока, двумястами, полутора", ru: "Склонение числительных: сорока, двумястами, полутора" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "In compound numbers every word changes: с двадцатью пятью рублями. Сорок, девяносто, сто have just one oblique form: сорока, девяноста, ста. Двести → двухсот, двумстам, двумястами, о двухстах (the same model for 300–900). Полтора / полторы → полутора in all oblique cases. Тысяча declines like a noun: с тысячей.",
         ru: "Склоняется каждое слово. Сорок → сорока, сто → ста, двести → двухсот, двумястами. Полтора → полутора." },
  items: [
    EN(M("около ___ человек (100)", ["ста", "сто", "сотни"], "сто → ста in all oblique cases."), "about a hundred people"),
    EN(M("более ___ лет (40)", ["сорока", "сорок", "сороки"], "сорок → сорока."), "more than forty years"),
    EN(M("около ___ процентов (90)", ["девяноста", "девяносто", "девятиста"], "девяносто → девяноста."), "about ninety per cent"),
    EN(M("с ___ рублями (200)", ["двумястами", "двухстами", "двумстами"], "Instrumental of двести → двумястами."), "with two hundred roubles"),
    EN(M("около ___ рублей (300)", ["трёхсот", "трёхста", "трёхстах"], "Genitive of триста → трёхсот."), "about three hundred roubles"),
    EN(M("о ___ студентах (500)", ["пятистах", "пятиста", "пятьсот"], "Prepositional of пятьсот → пятистах."), "about five hundred students"),
    EN(M("около ___ часов (1.5)", ["полутора", "полторы", "полтора"], "полтора → полутора."), "about an hour and a half"),
    EN(M("в ___ километрах от города (1.5)", ["полутора", "полуторах", "полтора"], "Always полутора in the oblique cases."), "a kilometre and a half from the city"),
    EN(M("___ недели (1.5)", ["полторы", "полтора", "полутора"], "Nominative, feminine noun → полторы."), "a week and a half"),
    EN(M("к ___ годам (25)", ["двадцати пяти", "двадцать пять", "двадцати пять"], "Every word changes: двадцати пяти."), "by the age of twenty-five"),
    EN(M("с ___ участниками (35)", ["тридцатью пятью", "тридцать пятью", "тридцатью пять"], "Every word changes."), "with thirty-five participants"),
    EN(M("около ___ рублей (1000)", ["тысячи", "тысяча", "тысячу"], "тысяча declines like a noun: около тысячи."), "about a thousand roubles"),
    EN(M("с ___ долларов до двух тысяч (1000)", ["тысячи", "тысячей", "тысячу"], "с + genitive (from)."), "from one to two thousand dollars"),
    EN(M("к ___ часам (2)", ["двум", "двух", "двумя"], "Dative of два → двум."), "by two o'clock"),
    EN(M("с ___ детьми (4)", ["четырьмя", "четырёх", "четырём"], "Instrumental → четырьмя."), "with four children"),
    EN(M("из ___ вариантов (8)", ["восьми", "восьмью", "восемь"], "Genitive → восьми."), "out of eight options"),
    EN(M("о ___ километрах (700)", ["семистах", "семиста", "семьсот"], "Prepositional → семистах."), "about seven hundred kilometres"),
    EN(I("около ___ метров (100)", "ста", "сто → ста."), "about a hundred metres"),
    EN(I("более ___ минут (40)", "сорока", "сорок → сорока."), "more than forty minutes"),
    EN(I("в течение ___ месяцев (1.5)", "полутора", "полтора → полутора."), "for a month and a half")
  ]
});
theory("c2-complex-numerals", [
  H("Rule 1: every word changes"),
  EX([["с двадцат<b>ью</b> пят<b>ью</b> рублями", "with 25 roubles"], ["о трёхст<b>ах</b> сорок<b>а</b> дв<b>ух</b> студентах", "about 342 students"]]),
  H("Rule 2: сорок, девяносто, сто — only two forms"),
  TBL(["Nominative / Accusative", "All other cases"], [["сорок", "сорок<b>а</b>"], ["девяносто", "девяност<b>а</b>"], ["сто", "ст<b>а</b>"]]),
  H("Rule 3: hundreds"),
  TBL(["Case", "200", "500"], [
    ["Nominative", "двести", "пятьсот"],
    ["Genitive", "двухсот", "пятисот"],
    ["Dative", "двумстам", "пятистам"],
    ["Instrumental", "двумястами", "пятьюстами"],
    ["Prepositional", "о двухстах", "о пятистах"]
  ]),
  H("Rule 4: полтора, полторы"),
  P("Nominative: <b>полтора</b> часа (m., n.), <b>полторы</b> недели (f.). All other cases: <b>полутора</b> — около полутора часов, в полутора километрах."),
  NOTE("Тысяча declines like a feminine noun: тысячи, тысяче, тысяч<b>ей</b> (also тысячью in older texts). Миллион — like a masculine noun."),
  WARN("In speech even Russians often make mistakes here — that's why it's a C2 topic. In writing, check every word of the number.")
]);

/* ---------- C2: idioms in context ---------- */
topic({ id: "c2-idioms", level: "C2", icon: "🎭",
  title: { en: "Idioms in context: which one fits?", ru: "Фразеологизмы в контексте" },
  ins: { en: "Choose the idiom that fits.", ru: "Выберите подходящий фразеологизм." },
  tip: { en: "Idioms can't be translated word by word — learn what they mean and when they fit. бить баклуши = to idle; водить за нос = to fool; вешать нос = to lose heart; спустя рукава = carelessly; не покладая рук = tirelessly; медвежья услуга = a disservice; когда рак на горе свистнет = never; рукой подать = very close; у чёрта на куличках = very far.",
         ru: "Фразеологизмы нельзя переводить дословно: бить баклуши, водить за нос, спустя рукава, медвежья услуга, рукой подать." },
  items: [
    EN(M("Весь день он ничего не делал, только ___ .", ["бил баклуши", "водил за нос", "вешал нос"], "бить баклуши = to do nothing."), "He did nothing all day but idle about."),
    EN(M("Не верь ему, он тебя ___ !", ["водит за нос", "бьёт баклуши", "держит в ежовых рукавицах"], "водить за нос = to fool, to deceive."), "Don't believe him, he's leading you up the garden path!"),
    EN(M("Не ___ — всё будет хорошо!", ["вешай нос", "води за нос", "бей баклуши"], "вешать нос = to lose heart."), "Chin up — everything will be fine!"),
    EN(M("Его ругают, а ему ___ .", ["как с гуся вода", "яблоку негде упасть", "рукой подать"], "как с гуся вода = it doesn't affect him at all."), "They scold him, but it's like water off a duck's back."),
    EN(M("Он работает ___ , поэтому столько ошибок.", ["спустя рукава", "засучив рукава", "не покладая рук"], "спустя рукава = carelessly."), "He works carelessly, that's why there are so many mistakes."),
    EN(M("Она сдала экзамен и была ___ .", ["на седьмом небе", "не в своей тарелке", "на ножах"], "на седьмом небе = overjoyed."), "She passed the exam and was on cloud nine."),
    EN(M("Он хотел помочь, но оказал мне ___ .", ["медвежью услугу", "бабье лето", "филькину грамоту"], "медвежья услуга = help that does harm."), "He wanted to help, but did me a disservice."),
    EN(M("Давай поговорим ___ .", ["с глазу на глаз", "на скорую руку", "в час по чайной ложке"], "с глазу на глаз = in private."), "Let's talk in private."),
    EN(M("Он вернёт долг, ___ .", ["когда рак на горе свистнет", "с минуты на минуту", "как по маслу"], "= never."), "He'll pay back the debt when pigs fly."),
    EN(M("Этот фильм ни то ни сё — ___ .", ["ни рыба ни мясо", "ни пуха ни пера", "ни свет ни заря"], "ни рыба ни мясо = nothing special."), "This film is neither here nor there."),
    EN(M("Метро отсюда — ___ .", ["рукой подать", "у чёрта на куличках", "за тридевять земель"], "рукой подать = very close."), "The metro is a stone's throw from here."),
    EN(M("Он живёт ___ — два часа на электричке.", ["у чёрта на куличках", "рукой подать", "в двух шагах"], "у чёрта на куличках = very far away."), "He lives in the middle of nowhere — two hours by train."),
    EN(M("Всё прошло ___ .", ["как по маслу", "через пень-колоду", "из рук вон плохо"], "как по маслу = very smoothly."), "Everything went like clockwork."),
    EN(M("Мы работаем ___ — с утра до ночи.", ["не покладая рук", "спустя рукава", "сложа руки"], "не покладая рук = tirelessly."), "We work tirelessly — from morning till night."),
    EN(M("На концерте ___ — так много людей!", ["яблоку негде упасть", "хоть шаром покати", "ни души"], "= very crowded."), "The concert is packed — so many people!"),
    EN(M("В холодильнике ___ — ничего нет.", ["хоть шаром покати", "яблоку негде упасть", "дым коромыслом"], "= completely empty."), "The fridge is completely bare."),
    EN(M("Они давно ___ — постоянно ссорятся.", ["на ножах", "душа в душу", "не разлей вода"], "на ножах = at daggers drawn."), "They've been at daggers drawn for ages — always quarrelling."),
    EN(M("Они друзья ___ — всегда вместе.", ["не разлей вода", "на ножах", "как кошка с собакой"], "не разлей вода = inseparable."), "They're inseparable friends — always together."),
    EN(M("Перед экзаменом: «___ !» — «К чёрту!»", ["Ни пуха ни пера", "Ни рыба ни мясо", "Ни свет ни заря"], "The traditional good-luck wish before an exam."), "Good luck! — Thanks!"),
    EN(M("Он встал ___ — в пять утра.", ["ни свет ни заря", "на ночь глядя", "к шапочному разбору"], "ни свет ни заря = at the crack of dawn."), "He got up at the crack of dawn — at five in the morning.")
  ]
});
theory("c2-idioms", [
  H("Learn the picture, not the words"),
  P("A Russian idiom (фразеологизм) means something different from its words. Learn each one with its situation — and notice its tone: friendly, ironic, rude?"),
  TBL(["Idiom", "Meaning", "Tone"], [
    ["бить баклуши", "to do nothing, idle", "ironic"],
    ["водить за нос", "to fool, deceive", "neutral"],
    ["вешать нос", "to lose heart", "friendly"],
    ["спустя рукава / не покладая рук", "carelessly / tirelessly", "neutral"],
    ["медвежья услуга", "help that does harm", "ironic"],
    ["когда рак на горе свистнет", "never", "humorous"],
    ["рукой подать / у чёрта на куличках", "very close / very far", "colloquial"],
    ["яблоку негде упасть / хоть шаром покати", "packed / completely empty", "colloquial"],
    ["на ножах / не разлей вода", "enemies / inseparable", "colloquial"],
    ["ни свет ни заря", "at the crack of dawn", "colloquial"]
  ]),
  NOTE("«Ни пуха ни пера!» — the answer is «К чёрту!». Never answer «Спасибо» — it's a tradition!"),
  WARN("Idioms are colloquial. In an essay or a business letter, use neutral words instead: «очень близко», not «рукой подать».")
]);

/* teaching order inside C1 and C2 */
["c1-register", "c1-word-formation", "c1-collocations", "c1-punctuation", "c1-ne-ni", "c1-complex-prepositions",
 "c2-paronyms", "c2-synonyms", "c2-particles", "c2-word-order", "c2-orthoepy"
].forEach(function (id) { if (RWA.order.indexOf(id) < 0) RWA.order.push(id); });
ORDER_AFTER("c1-nominal-style", "c1-register");
ORDER_AFTER("c1-punctuation-2", "c1-punctuation");
ORDER_AFTER("c1-spelling-n", "c1-ne-ni");
ORDER_AFTER("c1-pre-pri", "c1-spelling-n");
ORDER_AFTER("c1-linking", "c1-complex-prepositions");
ORDER_AFTER("c2-tricky-government", "c2-paronyms");
ORDER_AFTER("c2-idioms", "c2-synonyms");
ORDER_AFTER("c2-together-apart", "c2-particles");
ORDER_AFTER("c2-agreement", "c2-word-order");
ORDER_AFTER("c2-complex-numerals", "c2-agreement");
