/* ===== New topics — A1 (Dec 2026) =====
   EN(item, "translation") adds the English translation shown after the answer. */
function EN(x, en) { x.en = en; return x; }
/* put a new topic into the teaching order right after another one */
function ORDER_AFTER(id, after) {
  var o = RWA.order, k = o.indexOf(id); if (k > -1) o.splice(k, 1);
  var j = o.indexOf(after); if (j < 0) o.push(id); else o.splice(j + 1, 0, id);
}

/* ---------- Reading rules ---------- */
topic({ id: "a1-reading-rules", level: "A1", icon: "🔊",
  title: { en: "Reading rules: how Russian really sounds", ru: "Правила чтения" },
  ins: { en: "Choose how the word is pronounced.", ru: "Выберите, как произносится слово." },
  tip: { en: "Unstressed О sounds like [а]: молоко → [малако]. Unstressed Е and Я sound close to [и]: сестра → [систра]. Voiced consonants at the end of a word become voiceless: хлеб → [хлеп]. Ё is always stressed.",
         ru: "Безударное О звучит как [а]: молоко → [малако]. Безударные Е и Я — близко к [и]. Звонкие согласные в конце слова оглушаются: хлеб → [хлеп]. Ё всегда ударная." },
  items: [
    EN(M("«молоко́» →", ["[малако́]", "[молоко́]", "[мулуко́]"], "Unstressed О sounds like [а]. Only the stressed О (ко́) is a clear [о]."), "milk"),
    EN(M("«хлеб» →", ["[хлеп]", "[хлеб]"], "Б at the end of a word becomes [п]."), "bread"),
    EN(M("«го́род» →", ["[го́рат]", "[го́род]", "[гу́рат]"], "Unstressed О → [а], and Д at the end → [т]."), "city"),
    EN(M("«сестра́» →", ["[систра́]", "[сестра́]", "[састра́]"], "Unstressed Е sounds close to [и]."), "sister"),
    EN(M("«друг» →", ["[друк]", "[друг]"], "Г at the end of a word becomes [к]."), "friend"),
    EN(M("«ло́дка» →", ["[ло́тка]", "[ло́дка]"], "Д before the voiceless К becomes [т]."), "boat"),
    EN(M("«вокза́л» →", ["[вагза́л]", "[вокза́л]", "[вагса́л]"], "К before the voiced З becomes [г]; unstressed О → [а]."), "railway station"),
    EN(M("«Москва́» →", ["[масква́]", "[москва́]"], "Unstressed О → [а]."), "Moscow"),
    EN(M("«язы́к» →", ["[йизы́к]", "[йазы́к]"], "Unstressed Я sounds like [йи]."), "language"),
    EN(M("«ёлка» — where is the stress?", ["on Ё: ё́лка", "on А: ёлка́"], "Ё is always stressed."), "fir tree"),
    EN(M("«нож» →", ["[нош]", "[нож]"], "Ж at the end of a word becomes [ш]."), "knife"),
    EN(M("«глаз» →", ["[глас]", "[глаз]"], "З at the end of a word becomes [с]."), "eye"),
    EN(M("«что» →", ["[што]", "[что]", "[чта]"], "In «что» and «чтобы» the letters ЧТ are read [шт]."), "what"),
    EN(M("«его́» →", ["[йиво́]", "[йиго́]", "[его́]"], "In -его / -ого the letter Г is read [в]: его → [йиво́], нового → [но́ваво]."), "his / him"),
    EN(M("«сего́дня» →", ["[сиво́дня]", "[сего́дня]"], "Г → [в] in «сегодня»; unstressed Е → [и]."), "today"),
    EN(M("«часы́» →", ["[чисы́]", "[часы́]"], "After Ч and Щ an unstressed А sounds like [и]."), "watch, clock"),
    EN(M("In «мяч» the М is soft because of…", ["Я", "Ч", "М"], "Я, Ё, Ю, Е, И and Ь make the consonant before them soft."), "ball"),
    EN(M("In «мать» the letter Ь…", ["has no sound and makes Т soft", "is read like [ы]", "is read like [й]"], "Ь (soft sign) has no sound of its own — it softens the consonant before it."), "mother"),
    EN(M("In «съел» the letter Ъ…", ["separates С and Е: you hear [сйэл]", "makes С soft", "is read like [ы]"], "Ъ (hard sign) separates the consonant from the vowel, so you hear [й]."), "(he) ate"),
    EN(M("«хорошо́» →", ["[харашо́]", "[хорошо́]", "[хурушо́]"], "Both unstressed О → [а]; only the last, stressed О is [о]."), "good, well")
  ]
});
theory("a1-reading-rules", [
  H("Russian is not read exactly letter by letter"),
  P("Most letters sound the way they are written. But four simple rules change the sound — learn them and native speakers will become much easier to understand."),
  H("Rule 1. Unstressed О sounds like [а]"),
  TBL(["Written", "Said", "Meaning"], [
    ["мол<b>о</b>к<b>о́</b>", "[м<b>а</b>л<b>а</b>ко́]", "milk"],
    ["х<b>о</b>р<b>о</b>шо́", "[х<b>а</b>р<b>а</b>шо́]", "good"],
    ["М<b>о</b>сква́", "[М<b>а</b>сква́]", "Moscow"]
  ]),
  NOTE("Only the <b>stressed</b> О is a clear [о]. That is why the stress mark (´) is so important when you learn a new word."),
  H("Rule 2. Unstressed Е and Я sound close to [и]"),
  EX([["сестра́ → [с<b>и</b>стра́]", "sister"], ["язы́к → [й<b>и</b>зы́к]", "language"], ["сего́дня → [с<b>и</b>во́дня]", "today"]]),
  H("Rule 3. Voiced consonants become voiceless at the end of a word"),
  TBL(["Voiced", "becomes", "Example"], [
    ["б", "п", "хле<b>б</b> → [хле<b>п</b>]"],
    ["в", "ф", "Ивано<b>в</b> → [Ивано<b>ф</b>]"],
    ["г", "к", "дру<b>г</b> → [дру<b>к</b>]"],
    ["д", "т", "горо<b>д</b> → [гора<b>т</b>]"],
    ["ж", "ш", "но<b>ж</b> → [но<b>ш</b>]"],
    ["з", "с", "гла<b>з</b> → [гла<b>с</b>]"]
  ]),
  P("The same happens inside a word before a voiceless consonant: ло<b>д</b>ка → [ло<b>т</b>ка]. And the other way round — before a voiced consonant a voiceless one becomes voiced: во<b>к</b>зал → [ва<b>г</b>зал]."),
  H("Rule 4. Soft and hard"),
  CARDS([
    ["Я Ё Ю Е И", "make the consonant before them soft: мат → мять"],
    ["Ь — soft sign", "no sound, softens the consonant: мат<b>ь</b>"],
    ["Ъ — hard sign", "no sound, separates: с<b>ъ</b>ел → [сйэл]"],
    ["Ё", "always stressed: ёлка, идёт"]
  ]),
  H("Words to remember"),
  EX([["что, чтобы → [што], [штобы]", "what, in order to"], ["его, нового → [йиво́], [но́ваво]", "Г in -его / -ого sounds like [в]"], ["часы́ → [чисы́]", "after Ч, Щ an unstressed А → [и]"]]),
  WARN("These rules are only about <b>pronunciation</b>. We still write «молоко», not «малако»!")
]);

/* ---------- Intonation ---------- */
var IK1 = "ИК-1 · statement ↘", IK2 = "ИК-2 · question word", IK3 = "ИК-3 · yes / no ↗";
topic({ id: "a1-intonation", level: "A1", icon: "🗣️",
  title: { en: "Intonation: statements and questions", ru: "Интонация: утверждение и вопрос" },
  ins: { en: "Choose the correct intonation or answer.", ru: "Выберите правильную интонацию или ответ." },
  tip: { en: "ИК-1 — statement: the voice goes down at the end. ИК-2 — question with a question word (кто, что, где, как…): the question word is stressed. ИК-3 — yes/no question without a question word: the voice jumps UP on the word you are asking about.",
         ru: "ИК-1 — утверждение, голос понижается в конце. ИК-2 — вопрос с вопросительным словом, ударение на вопросительном слове. ИК-3 — вопрос без вопросительного слова: голос резко поднимается на главном слове." },
  items: [
    EN(M("«Это Анна.»", [IK1, IK2, IK3], "A statement: the voice goes down at the end."), "This is Anna."),
    EN(M("«Кто это?»", [IK2, IK1, IK3], "There is a question word (кто) → ИК-2."), "Who is this?"),
    EN(M("«Это Анна?»", [IK3, IK1, IK2], "No question word, the answer is yes or no → ИК-3."), "Is this Anna?"),
    EN(M("«Где метро?»", [IK2, IK3, IK1], "Question word «где» → ИК-2."), "Where is the metro?"),
    EN(M("«Вы студент?»", [IK3, IK2, IK1], "Yes/no question → ИК-3."), "Are you a student?"),
    EN(M("«Я живу в Москве.»", [IK1, IK3, IK2], "A statement → ИК-1."), "I live in Moscow."),
    EN(M("«Как вас зовут?»", [IK2, IK3, IK1], "Question word «как» → ИК-2."), "What is your name?"),
    EN(M("«Ты говоришь по-русски?»", [IK3, IK2, IK1], "Yes/no question → ИК-3."), "Do you speak Russian?"),
    EN(M("«Сколько это стоит?»", [IK2, IK1, IK3], "Question word «сколько» → ИК-2."), "How much does it cost?"),
    EN(M("«Это ваша книга?» — you want to know if the book is YOURS. The voice goes up on…", ["ваша", "книга", "это"], "In ИК-3 the voice rises on the word you are asking about."), "Is this YOUR book?"),
    EN(M("«Ты идёшь в кино завтра?» — you ask if it is tomorrow (not today). The voice goes up on…", ["завтра", "кино", "идёшь"], "The rise falls on the word in question: завтра?"), "Are you going to the cinema TOMORROW?"),
    EN(M("«Анна — врач?» — you ask about her job. The voice goes up on…", ["врач", "Анна"], "You are asking about the profession → rise on «врач»."), "Is Anna a doctor?"),
    EN(M("How do Russians make a yes/no question?", ["only with intonation: Это метро? ↗", "by changing the word order", "by adding a helping verb like «do»"], "Russian has no «do / does»: the words stay the same, only the voice changes."), "Is this the metro?"),
    EN(M("«Это метро.» → «Это метро?» What changes?", ["only the intonation", "the word order", "the ending of «метро»"], "Same words — the voice goes up instead of down."), "This is the metro. → Is this the metro?"),
    EN(M("«А вы?» (And you?) — which intonation?", ["ИК-4: rising, softer and longer", "ИК-1: falling", "ИК-2: stressed question word"], "Short questions with «а» (А вы? А завтра?) use ИК-4."), "And you?"),
    EN(M("«Какой красивый город!»", ["ИК-5: exclamation with какой / как", "ИК-3: question", "ИК-1: neutral statement"], "Exclamations with «какой» and «как» use ИК-5."), "What a beautiful city!"),
    EN(M("In ИК-1 the voice at the end of the sentence…", ["goes down", "goes up", "stays the same"], "ИК-1 = a calm statement, falling at the end."), "Это Анна. ↘"),
    EN(M("In ИК-3 the voice…", ["jumps up on one word, then falls", "falls on the first word", "rises on every word"], "ИК-3: a sharp rise on the key word."), "Это Анна? ↗"),
    EN(M("«Почему ты не пришёл?»", [IK2, IK3, IK1], "Question word «почему» → ИК-2."), "Why didn't you come?"),
    EN(M("«Вы уже были в Петербурге?»", [IK3, IK2, IK1], "No question word, yes/no answer → ИК-3."), "Have you already been to St Petersburg?")
  ]
});
theory("a1-intonation", [
  H("Your voice changes the meaning"),
  P("In Russian the same words can be a statement or a question — only your voice decides. «Это метро.» means <i>This is the metro.</i> «Это метро?» means <i>Is this the metro?</i>"),
  CARDS([
    ["ИК-1 ↘ statement", "The voice goes down at the end.<br>Это Анна. Я студент."],
    ["ИК-2 question word", "Stress the question word: <b>Кто</b> это? <b>Где</b> метро? <b>Как</b> вас зовут?"],
    ["ИК-3 ↗ yes / no", "No question word. The voice jumps up on the key word: Это <b>Анна</b>? Вы <b>студент</b>?"]
  ]),
  H("ИК-3: rise on the word you are asking about"),
  EX([["Это <b>ваша</b> книга? ↗", "Is this YOUR book? (not someone else's)"], ["Это ваша <b>книга</b>? ↗", "Is this your BOOK? (not your notebook)"], ["Ты идёшь в кино <b>завтра</b>? ↗", "…TOMORROW? (not today)"]]),
  NOTE("There is no «do / does» in Russian. To ask a question, keep the words and change the voice."),
  H("Bonus: two more intonations"),
  TBL(["Type", "When", "Example"], [
    ["ИК-4", "short questions with «а»", "А вы? А завтра?"],
    ["ИК-5", "exclamations with какой / как", "Какой красивый город! Как интересно!"]
  ])
]);

/* ---------- У меня есть ---------- */
topic({ id: "a1-u-menya-est", level: "A1", icon: "🔑",
  title: { en: "I have: у меня есть", ru: "У меня есть" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "Russians say «у меня есть» (literally: at me there is) for «I have». The thing you have stays in the nominative: У меня есть брат. «I don't have» = у меня нет + genitive: У меня нет брата.",
         ru: "«У меня есть» + именительный: У меня есть брат. «У меня нет» + родительный: У меня нет брата." },
  items: [
    EN(M("___ есть брат.", ["У меня", "Я", "Мне"], "«I have» = у меня есть."), "I have a brother."),
    EN(M("У ___ есть машина? (ты)", ["тебя", "ты", "тебе"], "у + тебя."), "Do you have a car?"),
    EN(M("У ___ есть собака. (он)", ["него", "его", "он"], "After a preposition он → него (with Н)."), "He has a dog."),
    EN(M("У ___ есть сестра. (она)", ["неё", "её", "она"], "After a preposition она → неё (with Н)."), "She has a sister."),
    EN(M("У ___ есть дети. (мы)", ["нас", "мы", "нам"], "у + нас."), "We have children."),
    EN(M("У ___ есть вопрос? (вы)", ["вас", "вы", "вам"], "у + вас."), "Do you have a question?"),
    EN(M("У ___ есть квартира. (они)", ["них", "их", "они"], "After a preposition они → них."), "They have a flat."),
    EN(M("У Анны есть ___ .", ["кошка", "кошку", "кошки"], "The thing you have is in the nominative."), "Anna has a cat."),
    EN(M("У меня есть ___ . (time)", ["время", "времени"], "With «есть» → nominative: время."), "I have time."),
    EN(M("У меня нет ___ . (time)", ["времени", "время"], "With «нет» → genitive: времени."), "I don't have time."),
    EN(M("У меня нет ___ . (брат)", ["брата", "брат", "брату"], "нет + genitive: брат → брата."), "I don't have a brother."),
    EN(M("У тебя нет ___ ? (машина)", ["машины", "машина", "машину"], "нет + genitive: машина → машины."), "Don't you have a car?"),
    EN(I("У ___ есть телефон? (вы)", "вас", "у + вас."), "Do you have a phone?"),
    EN(I("У ___ есть билет. (я)", "меня", "у + меня."), "I have a ticket."),
    EN(I("У меня нет ___ . (сестра)", "сестры", "нет + genitive: сестра → сестры."), "I don't have a sister."),
    EN(M("У ___ есть дом. (брат)", ["брата", "брат", "брату"], "у + genitive: брат → брата."), "My brother has a house."),
    EN(M("У ___ есть подруга. (Маша)", ["Маши", "Маша", "Машу"], "у + genitive: Маша → Маши (after Ш we write И)."), "Masha has a girlfriend."),
    EN(M("Which sounds more natural when you DESCRIBE your family?", ["У меня большая семья.", "У меня есть большая семья."], "When the focus is on a description (big, new, red…), «есть» is usually left out."), "I have a big family."),
    O("У меня есть старший брат.", "I have an older brother."),
    O("У нас нет времени.", "We don't have time.")
  ]
});
theory("a1-u-menya-est", [
  H("How to say «I have»"),
  FLOW(["у", "+ person", "+ есть", "+ thing (nominative)"]),
  EX([["У меня есть брат.", "I have a brother."], ["У тебя есть машина?", "Do you have a car?"], ["У Анны есть кошка.", "Anna has a cat."]]),
  TBL(["Person", "у + …", "Example"], [
    ["я", "у <b>меня</b>", "У меня есть брат."],
    ["ты", "у <b>тебя</b>", "У тебя есть время?"],
    ["он", "у <b>него</b>", "У него есть собака."],
    ["она", "у <b>неё</b>", "У неё есть сестра."],
    ["мы", "у <b>нас</b>", "У нас есть дети."],
    ["вы", "у <b>вас</b>", "У вас есть вопрос?"],
    ["они", "у <b>них</b>", "У них есть квартира."]
  ]),
  WARN("After «у» the pronouns он, она, они get an <b>н</b>: у <b>н</b>его, у <b>н</b>её, у <b>н</b>их."),
  H("With a name or a noun"),
  P("After «у» a noun goes into the genitive: брат → у брат<b>а</b>, Анна → у Анн<b>ы</b>, мама → у мам<b>ы</b>."),
  H("«I don't have» = у меня нет + genitive"),
  TBL(["Have", "Don't have"], [
    ["У меня есть брат.", "У меня нет брат<b>а</b>."],
    ["У меня есть машина.", "У меня нет машин<b>ы</b>."],
    ["У меня есть время.", "У меня нет времен<b>и</b>."]
  ]),
  NOTE("When you describe the thing, «есть» is usually dropped: У меня <b>большая</b> семья. У него <b>новая</b> машина.")
]);

/* ---------- Numbers with nouns ---------- */
topic({ id: "a1-num-nouns", level: "A1", icon: "🔢",
  title: { en: "Numbers with nouns: 1 стол, 2 стола, 5 столов", ru: "Числа и существительные" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "Look at the LAST digit. 1 → nominative singular (один стол). 2, 3, 4 → genitive singular (два стола). 5–9, 0 and 11–14 → genitive plural (пять столов). So: 21 стол, 22 стола, 25 столов, but 11 столов.",
         ru: "Смотрите на последнюю цифру. 1 → один стол; 2, 3, 4 → два стола; 5–20 → пять столов. 11–14 — как 5." },
  items: [
    EN(M("один ___ (стол)", ["стол", "стола", "столов"], "1 → nominative singular."), "one table"),
    EN(M("два ___ (стол)", ["стола", "стол", "столов"], "2 → genitive singular."), "two tables"),
    EN(M("пять ___ (стол)", ["столов", "стола", "стол"], "5 → genitive plural."), "five tables"),
    EN(M("___ книга", ["одна", "один", "одно"], "книга is feminine → одна."), "one book"),
    EN(M("___ окно", ["одно", "один", "одна"], "окно is neuter → одно."), "one window"),
    EN(M("___ книги (2)", ["две", "два"], "With feminine nouns: две."), "two books"),
    EN(M("три ___ (книга)", ["книги", "книга", "книг"], "3 → genitive singular: книги."), "three books"),
    EN(M("десять ___ (книга)", ["книг", "книги", "книга"], "10 → genitive plural: книг."), "ten books"),
    EN(M("двадцать один ___ (студент)", ["студент", "студента", "студентов"], "The last digit is 1 → nominative singular."), "twenty-one students"),
    EN(M("двадцать два ___ (студент)", ["студента", "студент", "студентов"], "The last digit is 2 → genitive singular."), "twenty-two students"),
    EN(M("одиннадцать ___ (студент)", ["студентов", "студент", "студента"], "11–14 always work like 5."), "eleven students"),
    EN(M("четыре ___ (брат)", ["брата", "братьев", "брат"], "4 → genitive singular."), "four brothers"),
    EN(M("семь ___ (брат)", ["братьев", "брата", "брат"], "7 → genitive plural: братья → братьев."), "seven brothers"),
    EN(M("две ___ (сестра)", ["сестры", "сестра", "сестёр"], "2 → genitive singular."), "two sisters"),
    EN(M("пять ___ (сестра)", ["сестёр", "сестры", "сестра"], "5 → genitive plural: сестёр."), "five sisters"),
    EN(M("Это стоит сто ___ . (рубль)", ["рублей", "рубля", "рубль"], "100 ends in 0 → works like 5."), "It costs a hundred roubles."),
    EN(M("Это стоит три ___ . (рубль)", ["рубля", "рублей", "рубль"], "3 → genitive singular."), "It costs three roubles."),
    EN(I("два ___ (час)", "часа", "2 → genitive singular: час → часа."), "two hours"),
    EN(I("пять ___ (час)", "часов", "5 → genitive plural: часов."), "five hours"),
    EN(I("тридцать один ___ (день)", "день", "The last digit is 1 → nominative singular."), "thirty-one days")
  ]
});
theory("a1-num-nouns", [
  H("Look at the last digit"),
  FLOW(["1", "2 · 3 · 4", "5 – 20 and 0"]),
  TBL(["Number", "Form", "стол", "книга", "окно"], [
    ["1", "nominative singular", "один стол", "одна книга", "одно окно"],
    ["2, 3, 4", "genitive singular", "два стол<b>а</b>", "две книг<b>и</b>", "два окн<b>а</b>"],
    ["5 – 20", "genitive plural", "пять стол<b>ов</b>", "пять книг", "пять ок<b>он</b>"]
  ]),
  EX([["21 → двадцать один стол", "last digit 1"], ["22 → двадцать два стола", "last digit 2"], ["25 → двадцать пять столов", "last digit 5"], ["100 → сто столов", "last digit 0"]]),
  WARN("<b>11, 12, 13, 14</b> look like 1–4 at the end, but they always work like 5: одиннадцать стол<b>ов</b>, двенадцать книг."),
  H("One and two change with the gender"),
  TBL(["", "masculine", "feminine", "neuter"], [
    ["1", "<b>один</b> стол", "<b>одна</b> книга", "<b>одно</b> окно"],
    ["2", "<b>два</b> стола", "<b>две</b> книги", "<b>два</b> окна"]
  ]),
  NOTE("Useful words that follow the same rule: рубль — рубля — рублей, год — года — лет, час — часа — часов, человек — человека — человек.")
]);

/* ---------- Age ---------- */
topic({ id: "a1-age", level: "A1", icon: "🎂",
  title: { en: "How old are you? Мне 20 лет", ru: "Возраст: мне 20 лет" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "Age = person in the dative + number + год / года / лет. Мне двадцать лет. Ему двадцать один год. Ей двадцать два года. Question: Сколько тебе лет?",
         ru: "Возраст: дательный падеж + число + год / года / лет. Мне двадцать лет. Сколько тебе лет?" },
  items: [
    EN(M("___ двадцать лет. (я)", ["Мне", "Я", "Меня"], "The person is in the dative: я → мне."), "I am twenty."),
    EN(M("Сколько ___ лет? (ты)", ["тебе", "ты", "тебя"], "ты → тебе."), "How old are you?"),
    EN(M("___ тридцать лет. (он)", ["Ему", "Он", "Его"], "он → ему."), "He is thirty."),
    EN(M("___ восемнадцать лет. (она)", ["Ей", "Она", "Её"], "она → ей."), "She is eighteen."),
    EN(M("Сколько ___ лет? (вы)", ["вам", "вы", "вас"], "вы → вам."), "How old are you?"),
    EN(M("Мне двадцать один ___ .", ["год", "года", "лет"], "Last digit 1 → год."), "I am twenty-one."),
    EN(M("Мне двадцать два ___ .", ["года", "год", "лет"], "Last digit 2 → года."), "I am twenty-two."),
    EN(M("Мне двадцать пять ___ .", ["лет", "года", "год"], "Last digit 5 → лет."), "I am twenty-five."),
    EN(M("Брату три ___ .", ["года", "лет", "год"], "3 → года."), "My brother is three."),
    EN(M("Маме сорок пять ___ .", ["лет", "года", "год"], "5 → лет."), "Mum is forty-five."),
    EN(M("Дедушке восемьдесят один ___ .", ["год", "года", "лет"], "Last digit 1 → год."), "Grandpa is eighty-one."),
    EN(M("___ десять лет. (сестра)", ["Сестре", "Сестра", "Сестры"], "The person is in the dative: сестра → сестре."), "My sister is ten."),
    EN(M("___ пять лет. (сын)", ["Сыну", "Сын", "Сына"], "Dative: сын → сыну."), "My son is five."),
    EN(M("Сколько лет ___ ? (твой папа)", ["твоему папе", "твой папа", "твоего папу"], "Dative: твой папа → твоему папе."), "How old is your dad?"),
    EN(M("Нашей бабушке девяносто ___ .", ["лет", "года"], "90 ends in 0 → лет."), "Our grandma is ninety."),
    EN(I("Мне сорок три ___ .", "года", "Last digit 3 → года."), "I am forty-three."),
    EN(I("Ей одиннадцать ___ .", "лет", "11–14 → лет."), "She is eleven."),
    EN(I("___ пятнадцать лет. (они)", "Им", "они → им."), "They are fifteen."),
    O("Сколько тебе лет?", "How old are you?"),
    O("Моему брату двадцать четыре года.", "My brother is twenty-four.")
  ]
});
theory("a1-age", [
  H("Russians say «to me — 20 years»"),
  FLOW(["person in the dative", "number", "год / года / лет"]),
  EX([["Мне двадцать лет.", "I am twenty."], ["Сколько тебе лет?", "How old are you?"], ["Ему двадцать один год.", "He is twenty-one."]]),
  TBL(["Person", "Dative"], [["я", "<b>мне</b>"], ["ты", "<b>тебе</b>"], ["он", "<b>ему</b>"], ["она", "<b>ей</b>"], ["мы", "<b>нам</b>"], ["вы", "<b>вам</b>"], ["они", "<b>им</b>"]]),
  H("Год, года or лет?"),
  TBL(["Last digit", "Word", "Examples"], [
    ["1", "<b>год</b>", "1 год, 21 год, 31 год"],
    ["2, 3, 4", "<b>года</b>", "2 года, 23 года, 44 года"],
    ["5–9, 0, 11–14", "<b>лет</b>", "5 лет, 11 лет, 20 лет, 30 лет"]
  ]),
  NOTE("With a name or a noun use the dative too: Анне двадцать лет. Брат<b>у</b> пять лет. Мам<b>е</b> сорок лет.")
]);

/* ---------- Time ---------- */
topic({ id: "a1-time", level: "A1", icon: "⏰",
  title: { en: "What time is it? Который час?", ru: "Который час?" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "Который час? — Сейчас три часа. At what time? — Во сколько? / В котором часу? — В три часа. час: 1 час, 2–4 часа, 5–12 часов. Add утра / дня / вечера / ночи to say which part of the day.",
         ru: "Который час? — Сейчас три часа. Во сколько? — В три часа. 1 час, 2–4 часа, 5–12 часов." },
  items: [
    EN(M("1:00 — Сейчас ___ .", ["час", "один часа", "одни часы"], "For 1:00 Russians usually say just «час»."), "It's one o'clock."),
    EN(M("Сейчас два ___ .", ["часа", "час", "часов"], "2 → часа."), "It's two o'clock."),
    EN(M("Сейчас пять ___ .", ["часов", "часа", "час"], "5 → часов."), "It's five o'clock."),
    EN(M("Сейчас десять ___ утра.", ["часов", "часа"], "10 → часов."), "It's ten in the morning."),
    EN(M("Урок начинается ___ девять часов.", ["в", "на", "через"], "At what time → в + time."), "The lesson starts at nine."),
    EN(M("___ ты встаёшь? — В семь.", ["Во сколько", "Сколько", "Который"], "«At what time?» = Во сколько?"), "What time do you get up? — At seven."),
    EN(M("Сейчас три часа двадцать ___ .", ["минут", "минуты", "минута"], "20 → минут."), "It's twenty past three."),
    EN(M("Сейчас два часа две ___ .", ["минуты", "минут", "минута"], "2 → минуты."), "It's two minutes past two."),
    EN(M("8:00 (morning) — восемь часов ___ .", ["утра", "вечера", "ночи"], "Morning → утра."), "eight in the morning"),
    EN(M("15:00 — три часа ___ .", ["дня", "утра", "ночи"], "Afternoon (12:00–17:00) → дня."), "three in the afternoon"),
    EN(M("21:00 — девять часов ___ .", ["вечера", "дня", "утра"], "Evening → вечера."), "nine in the evening"),
    EN(M("2:00 (at night) — два часа ___ .", ["ночи", "утра", "вечера"], "Night → ночи."), "two at night"),
    EN(M("Который ___ ?", ["час", "часов", "часа"], "The fixed question: Который час?"), "What time is it?"),
    EN(M("Магазин работает ___ девяти до девяти.", ["с", "от", "в"], "From … till … (time) = с … до …"), "The shop is open from nine till nine."),
    EN(M("«Половина третьего» = ?", ["2:30", "3:30", "3:00"], "Half of the third hour = 2:30."), "half past two"),
    EN(I("Сейчас четыре ___ .", "часа", "4 → часа."), "It's four o'clock."),
    EN(I("Фильм начинается в семь ___ .", "часов", "7 → часов."), "The film starts at seven."),
    EN(I("В ___ часу встреча? — В два.", "котором", "В котором часу? = At what time?"), "What time is the meeting? — At two."),
    O("Сейчас шесть часов вечера.", "It's six in the evening."),
    O("Я обедаю в час.", "I have lunch at one.")
  ]
});
theory("a1-time", [
  H("Two questions"),
  CARDS([
    ["Который час?", "What time is it now?<br>— Сейчас <b>три часа</b>."],
    ["Во сколько? / В котором часу?", "At what time?<br>— <b>В</b> три часа."]
  ]),
  H("Час, часа or часов?"),
  TBL(["Number", "Word", "Example"], [
    ["1", "час", "Сейчас <b>час</b>. (just «час», no «один»)"],
    ["2, 3, 4", "час<b>а</b>", "два часа, четыре часа"],
    ["5 – 12", "час<b>ов</b>", "пять часов, двенадцать часов"]
  ]),
  P("Minutes follow the same rule: одна минута, две минуты, пять минут."),
  H("Part of the day"),
  TBL(["Time", "Word", "Example"], [
    ["4:00 – 12:00", "утра", "восемь часов утра"],
    ["12:00 – 17:00", "дня", "три часа дня"],
    ["17:00 – 24:00", "вечера", "девять часов вечера"],
    ["0:00 – 4:00", "ночи", "два часа ночи"]
  ]),
  NOTE("The easiest way: just say the numbers. 7:30 → <b>семь тридцать</b>. 18:15 → <b>восемнадцать пятнадцать</b>. Everybody understands it."),
  H("Bonus: «half past»"),
  EX([["половина третьего", "2:30 — half of the THIRD hour"], ["с девяти до шести", "from nine till six"]])
]);

/* ---------- Days & months ---------- */
topic({ id: "a1-days-dates", level: "A1", icon: "📅",
  title: { en: "Days and months: в понедельник, в мае", ru: "Дни недели и месяцы" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "On a day: в + accusative — в понедельник, в среду, в пятницу (-а → -у), во вторник. In a month: в + prepositional — в январе, в мае, в декабре. Days and months are written with a small letter.",
         ru: "В какой день? В + винительный: в среду, во вторник. В каком месяце? В + предложный: в мае. Пишем с маленькой буквы." },
  items: [
    EN(M("Я работаю ___ понедельник.", ["в", "на", "по"], "On a day → в + day."), "I work on Monday."),
    EN(M("Мы встречаемся ___ вторник.", ["во", "в", "на"], "Before «вт…» we say «во»: во вторник."), "We meet on Tuesday."),
    EN(M("Урок в ___ . (среда)", ["среду", "среда", "среде"], "в + accusative: среда → среду."), "The lesson is on Wednesday."),
    EN(M("Концерт в ___ . (пятница)", ["пятницу", "пятница", "пятнице"], "-а → -у."), "The concert is on Friday."),
    EN(M("В ___ я отдыхаю. (суббота)", ["субботу", "субботе", "суббота"], "-а → -у: в субботу."), "On Saturday I rest."),
    EN(M("В ___ мы обедаем у бабушки. (воскресенье)", ["воскресенье", "воскресенья", "воскресенью"], "Neuter noun: the accusative is the same as the nominative."), "On Sunday we have lunch at Grandma's."),
    EN(M("В ___ у меня экзамен. (четверг)", ["четверг", "четверга", "четверге"], "Masculine (thing): accusative = nominative."), "On Thursday I have an exam."),
    EN(M("Мой день рождения в ___ . (май)", ["мае", "май", "мая"], "Month → в + prepositional: в мае."), "My birthday is in May."),
    EN(M("В ___ холодно. (январь)", ["январе", "январь", "января"], "в январе."), "It's cold in January."),
    EN(M("В ___ мы едем на море. (август)", ["августе", "август", "августа"], "в августе."), "In August we are going to the seaside."),
    EN(M("Какой сегодня день? — Сегодня ___ .", ["пятница", "пятницу", "в пятницу"], "Just naming the day → nominative."), "What day is it today? — It's Friday."),
    EN(M("If today is Monday, tomorrow is…", ["вторник", "среда", "воскресенье"], "понедельник → вторник."), "Tuesday"),
    EN(M("Which is written correctly?", ["в понедельник", "в Понедельник"], "Days and months take a small letter in Russian."), "on Monday"),
    EN(M("В ___ начинается учёба. (сентябрь)", ["сентябре", "сентябрь", "сентября"], "в сентябре."), "Studies start in September."),
    EN(M("The first month of summer is…", ["июнь", "июль", "май"], "Summer: июнь, июль, август."), "June"),
    EN(I("Я позвоню тебе в ___ . (среда)", "среду", "в + accusative: среду."), "I'll call you on Wednesday."),
    EN(I("Мы были в Москве в ___ . (март)", "марте", "в + prepositional: марте."), "We were in Moscow in March."),
    EN(I("Магазин не работает в ___ . (воскресенье)", "воскресенье", "Neuter: no change."), "The shop is closed on Sunday."),
    O("В субботу я иду в кино.", "On Saturday I'm going to the cinema."),
    O("Летом, в июле, мы отдыхаем.", "In summer, in July, we are on holiday.")
  ]
});
theory("a1-days-dates", [
  H("Days of the week: в + accusative"),
  TBL(["Day", "On that day"], [
    ["понедельник", "в понедельник"],
    ["вторник", "<b>во</b> вторник"],
    ["среда", "в сред<b>у</b>"],
    ["четверг", "в четверг"],
    ["пятница", "в пятниц<b>у</b>"],
    ["суббота", "в суббот<b>у</b>"],
    ["воскресенье", "в воскресенье"]
  ]),
  NOTE("Only the feminine days change: -а → -у (среда → в среду). «Во вторник» — just easier to say."),
  H("Months: в + prepositional (-е)"),
  CHIPS(["январь → в январ<b>е</b>", "февраль → в феврал<b>е</b>", "март → в март<b>е</b>", "апрель → в апрел<b>е</b>", "май → в ма<b>е</b>", "июнь → в июн<b>е</b>", "июль → в июл<b>е</b>", "август → в август<b>е</b>", "сентябрь → в сентябр<b>е</b>", "октябрь → в октябр<b>е</b>", "ноябрь → в ноябр<b>е</b>", "декабрь → в декабр<b>е</b>"]),
  H("Naming the day"),
  EX([["Какой сегодня день? — Сегодня пятница.", "What day is it today? — Friday. (nominative)"], ["Что ты делаешь в пятницу?", "What are you doing on Friday? (в + accusative)"]]),
  WARN("Days and months start with a <b>small</b> letter: в понедельник, в мае.")
]);

/* ---------- Можно, нельзя, надо ---------- */
topic({ id: "a1-mozhno-nado", level: "A1", icon: "🚫",
  title: { en: "Можно, нельзя, надо, нужно", ru: "Можно, нельзя, надо, нужно" },
  ins: { en: "Choose the correct word.", ru: "Выберите правильное слово." },
  tip: { en: "можно = it's allowed, you may. нельзя = not allowed / impossible. надо, нужно = it's necessary, you need to. The person goes into the dative and the verb stays in the infinitive: Мне надо работать. Можно войти?",
         ru: "Можно, нельзя, надо, нужно + инфинитив. Кому? — дательный: Мне надо работать." },
  items: [
    EN(M("Здесь ___ курить.", ["нельзя", "можно", "надо"], "A sign that forbids → нельзя."), "You can't smoke here."),
    EN(M("___ войти? (asking permission)", ["Можно", "Нельзя", "Надо"], "To ask permission: Можно…?"), "May I come in?"),
    EN(M("___ надо работать. (я)", ["Мне", "Я", "Меня"], "Person in the dative: я → мне."), "I need to work."),
    EN(M("Ты устал. Тебе ___ отдыхать.", ["надо", "нельзя"], "You are tired → you need to rest."), "You're tired. You need to rest."),
    EN(M("В библиотеке ___ громко говорить.", ["нельзя", "можно"], "It's not allowed."), "You can't talk loudly in the library."),
    EN(M("___ нужно купить хлеб. (мы)", ["Нам", "Мы", "Нас"], "мы → нам."), "We need to buy bread."),
    EN(M("Он болен. Ему ___ идти к врачу.", ["нужно", "нельзя"], "He is ill → he needs to see a doctor."), "He is ill. He needs to go to the doctor."),
    EN(M("Здесь можно ___ ?", ["сесть", "сидит", "сел"], "After можно, нельзя, надо → infinitive."), "Can I sit here?"),
    EN(M("Мне надо ___ письмо.", ["написать", "пишу", "написал"], "Infinitive after надо."), "I need to write a letter."),
    EN(M("___ нельзя пить кофе вечером. (она)", ["Ей", "Она", "Её"], "она → ей."), "She mustn't drink coffee in the evening."),
    EN(M("Вам ___ здесь парковаться: это не ваше место.", ["нельзя", "можно"], "It's not your place → not allowed."), "You can't park here: it's not your space."),
    EN(M("«Мне ___ работать.»", ["нужно", "нужен"], "With an infinitive it's always «нужно»."), "I need to work."),
    EN(M("Это фильм для взрослых. Детям ___ его смотреть.", ["нельзя", "нужно"], "Not allowed for children."), "It's a film for adults. Children mustn't watch it."),
    EN(M("___ надо в банк. (брат)", ["Брату", "Брат", "Брата"], "Dative: брат → брату."), "My brother needs to go to the bank."),
    EN(M("Можно мне ___ ?", ["спросить", "спрашиваю"], "Infinitive after можно."), "May I ask?"),
    EN(I("___ надо учить слова. (ты)", "Тебе", "ты → тебе."), "You need to learn the words."),
    EN(I("Здесь ___ фотографировать. (forbidden)", "нельзя", "Forbidden → нельзя."), "You can't take photos here."),
    EN(I("___ войти? (asking permission)", "Можно", "Можно…? asks for permission."), "May I come in?"),
    O("Мне нужно купить билет.", "I need to buy a ticket."),
    O("Здесь нельзя парковаться.", "You can't park here.")
  ]
});
theory("a1-mozhno-nado", [
  H("Four very useful words"),
  CARDS([
    ["можно ✅", "it's allowed, you may<br>Можно войти? — May I come in?"],
    ["нельзя ⛔", "not allowed / impossible<br>Здесь нельзя курить."],
    ["надо = нужно ❗", "it's necessary, you need to<br>Мне надо работать."]
  ]),
  H("The formula"),
  FLOW(["who? (dative)", "можно / нельзя / надо / нужно", "infinitive"]),
  EX([["Мне надо работать.", "I need to work."], ["Тебе можно отдыхать.", "You can rest."], ["Ей нельзя пить кофе.", "She mustn't drink coffee."], ["Брату нужно купить хлеб.", "My brother needs to buy bread."]]),
  TBL(["я", "ты", "он", "она", "мы", "вы", "они"], [["мне", "тебе", "ему", "ей", "нам", "вам", "им"]]),
  H("Asking permission"),
  EX([["Можно войти?", "May I come in?"], ["Можно вопрос?", "May I ask a question?"], ["Можно мне кофе?", "Could I have a coffee?"]]),
  WARN("«Нужно» stays the same with a verb: Мне <b>нужно</b> работать. (The forms нужен, нужна are used with nouns — you will learn them later.)")
]);

/* teaching order inside A1 */
ORDER_AFTER("a1-reading-rules", "a1-alphabet");
ORDER_AFTER("a1-intonation", "a1-kto-chto");
ORDER_AFTER("a1-u-menya-est", "a1-possessive");
ORDER_AFTER("a1-num-nouns", "a1-present");
ORDER_AFTER("a1-age", "a1-num-nouns");
ORDER_AFTER("a1-time", "a1-age");
ORDER_AFTER("a1-days-dates", "a1-time");
ORDER_AFTER("a1-mozhno-nado", "a1-prepositional");
