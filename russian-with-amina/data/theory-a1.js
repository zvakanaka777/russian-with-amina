/* ===== Theory — A1 ===== */

theory("a1-pronouns", [
  H("Personal pronouns"),
  TBL(["", "Singular", "Plural"], [
    ["1st person", "я — I", "мы — we"],
    ["2nd person", "ты — you (informal)", "вы — you (polite or plural)"],
    ["3rd person", "он — he / it<br>она — she / it<br>оно — it", "они — they"]
  ]),
  H("Он, она, оно also mean “it”"),
  P("For things, choose the pronoun by the <b>gender of the noun</b>:"),
  TBL(["Noun", "Pronoun", "Example"], [
    ["стол (masculine)", "он", "Это стол. <b>Он</b> новый."],
    ["книга (feminine)", "она", "Это книга. <b>Она</b> интересная."],
    ["окно (neuter)", "оно", "Это окно. <b>Оно</b> большое."],
    ["книги (plural)", "они", "Это книги. <b>Они</b> новые."]
  ]),
  H("Ты or вы?"),
  CARDS([
    ["ты 🙂", "one friend, a family member, a child, a classmate, a pet"],
    ["вы 🤝", "one person politely: a teacher, a stranger, an older person, your boss<br>or any group of people"]
  ]),
  NOTE("If you call someone by name + patronymic (<b>Иван Петрович</b>), always use <b>вы</b>. Verb endings show which one is used: ты понима<b>ешь</b>, вы понима<b>ете</b>.")
]);

theory("a1-kto-chto", [
  H("No “a / the”, no “am / is / are”"),
  P("Russian has no articles and drops the verb “to be” in the present tense."),
  EX([["Это книга.", "This is a book."], ["Он студент.", "He is a student."], ["Анна дома.", "Anna is at home."]]),
  H("Кто? or Что?"),
  TBL(["Question", "Used for", "Example"], [
    ["Кто?", "people and <b>animals</b>", "Кто это? — Это Анна. Это кошка."],
    ["Что?", "things, places, ideas", "Что это? — Это стол. Это Москва."]
  ]),
  NOTE("«Это» means “this is / these are” and never changes: Это мой брат. Это мои книги."),
  H("Saying no"),
  CARDS([["нет = no", "the answer: <b>Нет</b>, это журнал."], ["не = not", "before the word: Это <b>не</b> Иван."]])
]);

theory("a1-gender", [
  H("Three genders"),
  P("Every noun is masculine, feminine or neuter. Look at the <b>last letter</b>:"),
  TBL(["Gender", "Ending", "Examples"], [
    ["Masculine — он", "consonant, -й, -ь", "стол, музе<b>й</b>, слова<b>рь</b>"],
    ["Feminine — она", "-а, -я, -ь", "книг<b>а</b>, недел<b>я</b>, ноч<b>ь</b>"],
    ["Neuter — оно", "-о, -е, -мя", "окн<b>о</b>, мор<b>е</b>, и<b>мя</b>, вре<b>мя</b>"]
  ]),
  WARN("Nouns in <b>-ь</b> can be masculine or feminine. Learn them with a word: <i>мой</i> день, <i>моя</i> ночь. Words in <b>-ость</b> are always feminine (радость)."),
  NOTE("Men are always masculine, even with -а / -я: папа, дедушка, Миша. <b>Кофе</b> is masculine: чёрный кофе.")
]);

theory("a1-plural", [
  H("How to make the plural"),
  TBL(["Singular", "Plural ending", "Examples"], [
    ["consonant (m)", "+ ы", "стол → стол<b>ы</b>"],
    ["-а (f)", "-ы", "машин<b>а</b> → машин<b>ы</b>"],
    ["-й, -ь, -я", "-и", "музе<b>й</b> → музе<b>и</b>, тетрад<b>ь</b> → тетрад<b>и</b>, недел<b>я</b> → недел<b>и</b>"],
    ["-о (n)", "-а", "окн<b>о</b> → окн<b>а</b>"],
    ["-е (n)", "-я", "мор<b>е</b> → мор<b>я</b>"]
  ]),
  H("Spelling rule"),
  P("After <b>к, г, х, ж, ш, щ, ч</b> never write ы — write <b>и</b>:"),
  CHIPS(["книга → книг<b>и</b>", "ручка → ручк<b>и</b>", "врач → врач<b>и</b>", "нож → нож<b>и</b>"]),
  H("Irregular plurals"),
  TBL(["Singular", "Plural"], [
    ["друг", "друзья"], ["брат", "братья"], ["ребёнок", "дети"], ["человек", "люди"],
    ["город, дом", "города, дома (stressed -а)"], ["сестра", "сёстры"]
  ])
]);

theory("a1-possessive", [
  H("My, your, our"),
  P("Possessives agree with the <b>thing owned</b>, not with the owner."),
  TBL(["", "он", "она", "оно", "они"], [
    ["my", "мой", "моя", "моё", "мои"],
    ["your (ты)", "твой", "твоя", "твоё", "твои"],
    ["our", "наш", "наша", "наше", "наши"],
    ["your (вы)", "ваш", "ваша", "ваше", "ваши"]
  ]),
  H("His, her, their — never change"),
  TBL(["his", "her", "their"], [["его", "её", "их"]]),
  EX([["его мама, его папа, его книги", "his mum, his dad, his books"], ["Чей это дом? — Мой.", "Whose house is this? — Mine."]])
]);

theory("a1-demonstratives", [
  H("This and that"),
  TBL(["", "он", "она", "оно", "они"], [
    ["this / these", "этот", "эта", "это", "эти"],
    ["that / those", "тот", "та", "то", "те"]
  ]),
  H("Это or этот?"),
  CARDS([
    ["Это + noun", "= This is… / These are…<br>Never changes.<br><b>Это</b> мой брат. <b>Это</b> мои книги."],
    ["Этот / эта / эти + noun", "= this (particular)…<br>Agrees with the noun.<br><b>Этот</b> дом большой. <b>Эти</b> книги новые."]
  ]),
  EX([["Эта книга интересная, а та — нет.", "This book is interesting, but that one isn’t."]])
]);

theory("a1-present", [
  H("Two conjugations"),
  TBL(["", "Type 1: читать", "Type 2: говорить"], [
    ["я", "чита<b>ю</b>", "говор<b>ю</b>"],
    ["ты", "чита<b>ешь</b>", "говор<b>ишь</b>"],
    ["он / она", "чита<b>ет</b>", "говор<b>ит</b>"],
    ["мы", "чита<b>ем</b>", "говор<b>им</b>"],
    ["вы", "чита<b>ете</b>", "говор<b>ите</b>"],
    ["они", "чита<b>ют</b>", "говор<b>ят</b>"]
  ]),
  NOTE("Type 1 has <b>е</b> (-ешь, -ет), Type 2 has <b>и</b> (-ишь, -ит). Most verbs in -ить are Type 2."),
  H("Common irregular verbs"),
  TBL(["", "жить", "писать", "хотеть", "мочь", "пить"], [
    ["я", "живу", "пишу", "хочу", "могу", "пью"],
    ["ты", "живёшь", "пишешь", "хочешь", "можешь", "пьёшь"],
    ["они", "живут", "пишут", "хотят", "могут", "пьют"]
  ]),
  WARN("Some Type 2 verbs change the consonant <b>only in the я-form</b>: любить → люб<b>л</b>ю, ходить → хо<b>ж</b>у, видеть → ви<b>ж</b>у.")
]);

theory("a1-languages", [
  H("Three ways to talk about a language"),
  CARDS([
    ["по-русски — how?", "говорить, понимать, читать, писать <b>по-русски</b>"],
    ["русский язык — what?", "знать, изучать, учить <b>русский язык</b>"],
    ["на русском языке — in what language?", "книга, фильм, урок <b>на русском языке</b>"]
  ]),
  TBL(["Language", "How? (adverb)"], [
    ["русский", "по-русски"], ["английский", "по-английски"], ["казахский", "по-казахски"],
    ["китайский", "по-китайски"], ["немецкий", "по-немецки"], ["французский", "по-французски"], ["испанский", "по-испански"]
  ]),
  NOTE("Pattern: -ский → <b>по-</b> … <b>-ски</b>, always with a hyphen.")
]);

theory("a1-prepositional", [
  H("Where? About whom / what?"),
  P("The prepositional case answers <b>Где?</b> (after в / на) and <b>О ком? О чём?</b> (after о)."),
  TBL(["Nominative", "Prepositional", "Rule"], [
    ["Москв<b>а</b>, парк, мор<b>е</b>", "в Москв<b>е</b>, в парк<b>е</b>, в мор<b>е</b>", "most nouns → <b>-е</b>"],
    ["Росси<b>я</b>, здани<b>е</b>", "в Росси<b>и</b>, в здани<b>и</b>", "-ия, -ие → <b>-ии</b>"],
    ["тетрад<b>ь</b> (f)", "в тетрад<b>и</b>", "feminine -ь → <b>-и</b>"],
    ["кафе, метро, радио", "в кафе, в метро", "no change"]
  ]),
  H("в, на or о?"),
  CARDS([
    ["в = in", "в школе, в парке, в городе, в стране"],
    ["на = on / at", "на столе, на работе, на почте, <br>events: на концерте, на уроке"],
    ["о / об = about", "о маме, о брате, <b>об</b> отце (before a vowel)"]
  ]),
  WARN("A few masculine nouns take stressed <b>-у</b>: в лес<b>у</b>, в сад<b>у</b>, на пол<b>у</b>, в аэропорт<b>у</b>.")
]);
