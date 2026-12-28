/* ===== Clearer theory for the older topics (Dec 2026) =====
   PLUS(id, before, after): adds plain-English explanations around the existing tables. */
function PLUS(id, before, after) {
  var orig = RWA.theory[id] || "", hasFlow = orig.indexOf('class="flow"') > -1, hasTable = orig.indexOf("<table") > -1;
  var out = [];
  (after || []).forEach(function (b) {
    if (hasFlow && b.indexOf('<div class="flow">') === 0) return;          // the original already has a diagram
    if (hasTable && b.indexOf("<table") > -1 && b.indexOf("<table") < 40 && out.length && /Step by step/.test(out[out.length - 1])) return; // same table again
    out.push(b);
  });
  // headings left with nothing under them go; a lone "Step by step" over examples becomes "In real sentences"
  out = out.filter(function (b, i) { return !(b.indexOf("<h3>") === 0 && (i === out.length - 1 || out[i + 1].indexOf("<h3>") === 0)); })
           .map(function (b, i, a) { return (b === "<h3>Step by step</h3>" && a[i + 1] && a[i + 1].indexOf('<ul class="ex">') === 0) ? "<h3>In real sentences</h3>" : b; });
  RWA.theory[id] = (before || []).join("") + orig + out.join("");
}
function INTRO(t) { return '<div class="box short intro"><span>💬</span><div><b>In plain English:</b> ' + t + "</div></div>"; }

/* ---------------- A1 ---------------- */
PLUS("a1-kto-chto", [
  INTRO("Russian asks <b>кто?</b> (who?) about people and animals and <b>что?</b> (what?) about everything else. The answer usually starts with <b>это</b> — «this is». There is no «a / the» and no «am / is / are» in the present tense.")
], [
  H("Step by step"),
  FLOW(["Is it a person or an animal?", "yes → Кто это?", "no → Что это?"]),
  EX([["Кто это? — Это мой брат.", "Who is this? — This is my brother."], ["Что это? — Это мой телефон.", "What is this? — This is my phone."], ["Это Иван? — Нет, это не Иван, это Олег.", "Is this Ivan? — No, it isn't Ivan, it's Oleg."]]),
  WARN("Animals are «кто» in Russian: <b>Кто</b> это? — Это кошка. (Not «что»!)")
]);

PLUS("a1-gender", [
  INTRO("Every Russian noun is masculine, feminine or neuter. You need the gender to choose the right form of adjectives (новый / новая / новое), possessives (мой / моя / моё) and past tense verbs. Good news: in most cases you can see the gender from the <b>last letter</b>.")
], [
  H("How to check the gender in 2 seconds"),
  FLOW(["Look at the last letter", "consonant / -й → он", "-а / -я → она", "-о / -е → оно", "-ь → learn it"]),
  EX([["Это <b>мой</b> стол.", "This is my table. (masculine)"], ["Это <b>моя</b> книга.", "This is my book. (feminine)"], ["Это <b>моё</b> окно.", "This is my window. (neuter)"]]),
  H("Words that trick students"),
  TBL(["Word", "Gender", "Why"], [
    ["папа, дедушка, мужчина", "masculine", "they are men"],
    ["кофе", "masculine", "an exception"],
    ["имя, время", "neuter", "words in -мя"],
    ["день, словарь / ночь, тетрадь", "m. / f.", "-ь words — learn with мой / моя"]
  ])
]);

PLUS("a1-plural", [
  INTRO("To make a plural, change the ending. Masculine and feminine nouns usually get <b>-ы</b> or <b>-и</b>; neuter nouns get <b>-а</b> or <b>-я</b>. The only tricky part is a spelling rule: after к, г, х, ж, ш, щ, ч you write и, never ы.")
], [
  H("Step by step"),
  FLOW(["What is the last letter?", "remove -а / -о / -ь / -й / -я", "add the plural ending", "check: к, г, х, ж, ш, щ, ч → и"]),
  EX([["Это мои брат<b>ья</b> и друз<b>ья</b>.", "These are my brothers and friends. (irregular: братья, друзья)"], ["Это мои книг<b>и</b>.", "These are my books. (г → и)"], ["Окн<b>а</b> большие.", "The windows are big."]]),
  WARN("Don't write «книгы» or «ручкы»: after г and к it's always <b>и</b> — книги, ручки.")
]);

PLUS("a1-possessive", [
  INTRO("«My, your, our» change their ending to match the <b>thing</b> you own, not the owner. A man and a woman both say «<b>моя</b> книга», because книга is feminine. But «his, her, their» (его, её, их) never change at all.")
], [
  H("Step by step"),
  FLOW(["What is the gender of the thing?", "он → мой / наш", "она → моя / наша", "оно → моё / наше", "они → мои / наши"]),
  EX([["Это мой брат и моя сестра.", "This is my brother and my sister."], ["Это его машина и его дом.", "This is his car and his house. (его doesn't change)"], ["Где ваши ключи?", "Where are your keys?"]]),
  WARN("A woman says «<b>мой</b> муж», not «моя муж»: муж is masculine. The owner's gender doesn't matter!")
]);

PLUS("a1-demonstratives", [
  INTRO("<b>Этот</b> means «this», <b>тот</b> means «that» (further away). Both change like adjectives: этот / эта / это / эти. But be careful: <b>это</b> alone also means «this is…» and then it never changes.")
], [
  H("Two different «это»"),
  TBL(["Sentence", "Meaning", "What «это» does"], [
    ["<b>Это</b> моя книга.", "This is my book.", "«this is» — never changes"],
    ["<b>Эта</b> книга интересная.", "This book is interesting.", "«this» + noun — agrees with книга"]
  ]),
  EX([["Этот дом большой, а тот — маленький.", "This house is big, and that one is small."], ["Эти студенты из Китая.", "These students are from China."]]),
  WARN("«Эта книга моя» = This book is mine. «Это моя книга» = This is my book. One letter — different sentence!")
]);

PLUS("a1-present", [
  INTRO("Russian verbs change their ending for every person (я, ты, он…). There are two main patterns. <b>Type 1</b> (most verbs in -ать, -ять) has the vowel <b>е</b> in the endings; <b>Type 2</b> (most verbs in -ить) has the vowel <b>и</b>. The я-form and the они-form are the ones to learn by heart.")
], [
  H("How to conjugate a new verb"),
  FLOW(["Take the infinitive: читать", "remove -ть: чита-", "add the endings: -ю, -ешь, -ет, -ем, -ете, -ют"]),
  EX([["Я читаю, а ты что делаешь?", "I'm reading, and what are you doing?"], ["Мы говорим по-русски.", "We speak Russian."], ["Они живут в Москве.", "They live in Moscow."]]),
  NOTE("Russian has just ONE present tense: «я читаю» = I read / I am reading / I have been reading.")
]);

PLUS("a1-languages", [
  INTRO("There are three ways to talk about a language, and the verb decides which one you need. With <b>говорить, понимать, читать, писать</b> use <b>по-русски</b> («in Russian»). With <b>знать, изучать, учить</b> use <b>русский язык</b>. When something is «in a language» — a book, a film — use <b>на русском языке</b>.")
], [
  H("Step by step"),
  FLOW(["Which verb?", "говорить / понимать / читать / писать → по-русски", "знать / изучать / учить → русский язык"]),
  EX([["Я говорю по-русски, но плохо пишу.", "I speak Russian, but I write badly."], ["Я изучаю русский язык два года.", "I've been studying Russian for two years."], ["Это фильм на русском языке.", "This film is in Russian."]]),
  WARN("Don't say «я говорю русский» — it must be «я говорю <b>по-русски</b>». Language names have a small letter: русский, английский.")
]);

PLUS("a1-prepositional", [
  INTRO("The prepositional case answers two questions: <b>Где?</b> (where?) after в / на, and <b>О ком? О чём?</b> (about whom / what?) after о. For most nouns you simply add <b>-е</b>: Москва → в Москв<b>е</b>, парк → в парк<b>е</b>.")
], [
  H("Step by step"),
  FLOW(["Where? or About what?", "в / на / о + noun", "most nouns → -е", "-ия, -ие, -ь (f.) → -и"]),
  EX([["Я живу в Москве, а работаю в офисе.", "I live in Moscow and work in an office."], ["Мы говорим о книге.", "We are talking about the book."], ["Она на работе.", "She is at work."]]),
  NOTE("Use «на» for open places and events: на улице, на работе, на концерте, на уроке. Use «в» for closed spaces: в школе, в магазине.")
]);

/* ---------------- A2 ---------------- */
PLUS("a2-adjectives", [
  INTRO("An adjective always copies the gender and number of its noun: нов<b>ый</b> дом, нов<b>ая</b> машина, нов<b>ое</b> окно, нов<b>ые</b> книги. So first find the noun's gender, then choose the ending.")
], [
  H("Step by step"),
  FLOW(["Find the noun", "Gender / plural?", "он → -ый / -ой / -ий", "она → -ая / -яя", "оно → -ое / -ее", "они → -ые / -ие"]),
  EX([["У меня новая квартира и большой балкон.", "I have a new flat and a big balcony."], ["Это интересное место.", "This is an interesting place."], ["Мне нравятся русские песни.", "I like Russian songs."]]),
  WARN("After к, г, х, ж, ш, щ, ч write <b>и</b>: русск<b>ие</b>, хорош<b>ие</b>, маленьк<b>ий</b> — never «русскые».")
]);

PLUS("a2-adverbs", [
  INTRO("An <b>adjective</b> describes a thing (a good film = хороший фильм). An <b>adverb</b> describes an action or a state — how you do something (he speaks well = он хорошо говорит). Most adverbs end in <b>-о</b>.")
], [
  H("Ask a question"),
  FLOW(["Какой? (which?) → adjective", "Как? (how?) → adverb"]),
  EX([["Это хороший фильм. — Он хорошо снят.", "It's a good film. — It's well made."], ["Она быстро бегает.", "She runs fast."], ["Сегодня холодно.", "It's cold today. (a state → -о)"]]),
  WARN("«Я говорю по-русски <b>хорошо</b>», not «хороший». Verbs go with adverbs!")
]);

PLUS("a2-prep-adjectives", [
  INTRO("When a noun is in the prepositional case (в, на, о + noun), the adjective or possessive in front of it changes too. Masculine and neuter get <b>-ом / -ем</b>, feminine gets <b>-ой / -ей</b>, plural gets <b>-ых / -их</b>.")
], [
  H("Step by step"),
  FLOW(["Noun in the prepositional: в доме", "Gender: masculine", "Adjective: -ом → в новом доме"]),
  EX([["Я живу в большом городе.", "I live in a big city."], ["Мы были в новой библиотеке.", "We were in the new library."], ["Он рассказал о своих друзьях.", "He told us about his friends."]]),
  NOTE("Soft adjectives (синий, последний) take -ем, -ей, -их: в син<b>ем</b> море, на последн<b>ей</b> странице.")
]);

PLUS("a2-ova-verbs", [
  INTRO("Verbs that end in <b>-овать</b> or <b>-евать</b> look scary but follow one simple rule: in the present tense the <b>-ова- / -ева-</b> part turns into <b>-у-</b>, and then you add the normal Type 1 endings.")
], [
  H("In real sentences"),
  EX([["Я хорошо танцую.", "I dance well."], ["Что ты рисуешь?", "What are you drawing?"], ["Я советую тебе этот фильм.", "I recommend this film to you."], ["Мы путешествуем каждое лето.", "We travel every summer."]]),
  WARN("The past tense keeps -ова- / -ева-: я рис<b>овал</b>, она танц<b>евала</b>.")
]);

PLUS("a2-want-can", [
  INTRO("<b>Хотеть</b> (to want) and <b>мочь</b> (to be able to) are irregular — learn their forms by heart. Russian has three words for «can»: <b>мочь</b> (it's possible for me), <b>уметь</b> (I have the skill) and <b>можно</b> (it's allowed).")
], [
  H("Which «can»?"),
  TBL(["Word", "Meaning", "Example"], [
    ["мочь", "be able to (circumstances)", "Я не <b>могу</b> прийти, я занят."],
    ["уметь", "know how to (a skill)", "Я <b>умею</b> плавать."],
    ["можно", "it's allowed", "Здесь <b>можно</b> курить?"]
  ]),
  EX([["Я хочу пить.", "I'm thirsty. (I want to drink)"], ["Ты можешь мне помочь?", "Can you help me?"], ["Они хотят в кино.", "They want to go to the cinema."]]),
  WARN("Хотеть is half Type 1, half Type 2: хоч<b>у</b>, хоч<b>ешь</b>, хоч<b>ет</b>, but хот<b>им</b>, хот<b>ите</b>, хот<b>ят</b>.")
]);

PLUS("a2-study-verbs", [
  INTRO("English has «study» and «learn». Russian has five different verbs, and each one is used in a specific way. The key question: are you talking about <b>where</b> you study, <b>what</b> you memorise, or a <b>subject</b>?")
], [
  H("Choose in 3 questions"),
  FLOW(["Where / how do you study? → учиться", "What do you memorise? → учить + что", "Which subject (in depth)? → изучать + что"]),
  EX([["Я учусь в университете.", "I'm a student at university."], ["Я учу новые слова каждый день.", "I learn new words every day."], ["Он изучает историю России.", "He studies Russian history."], ["Вечером я занимаюсь в библиотеке.", "In the evening I study in the library."]]),
  WARN("«Учиться» never takes a direct object: say «я <b>учу</b> русский» or «я <b>изучаю</b> русский», not «я учусь русский».")
]);

PLUS("a2-accusative", [
  INTRO("The accusative case marks the <b>object</b> — the person or thing that an action is done to: I read <b>a book</b>, I love <b>Mum</b>. It's also used for direction after в / на: I'm going <b>to school</b>. Only feminine nouns and «living» masculine nouns change.")
], [
  H("Step by step"),
  FLOW(["Is it the object (what? whom?) or a direction (where to?)", "feminine -а → -у, -я → -ю", "masculine: thing — no change; person / animal — -а / -я", "neuter — no change"]),
  EX([["Я читаю книгу и слушаю музыку.", "I'm reading a book and listening to music."], ["Я вижу брата и его собаку.", "I see my brother and his dog."], ["Мы идём в школу.", "We are going to school."]]),
  WARN("Masculine things don't change (Я вижу стол), but masculine people do: Я вижу брат<b>а</b>.")
]);

PLUS("a2-past", [
  INTRO("The past tense is easy: there are only four forms, and they show the <b>gender and number</b> of the subject, not the person. Take the infinitive, remove <b>-ть</b>, and add <b>-л</b> (he), <b>-ла</b> (she), <b>-ло</b> (it), <b>-ли</b> (they / you / we).")
], [
  H("Step by step"),
  FLOW(["читать", "remove -ть: чита-", "он читал · она читала · оно читало · они читали"]),
  EX([["Вчера я смотрел фильм. (a man)", "Yesterday I watched a film."], ["Вчера я смотрела фильм. (a woman)", "Yesterday I watched a film."], ["Мы были в Москве.", "We were in Moscow."]]),
  NOTE("«Я» and «ты» use he- or she-forms depending on who is speaking: Анна: «Я устал<b>а</b>». Антон: «Я устал»."),
  WARN("«Вы» (polite, one person) always takes the plural: Вы был<b>и</b> в Москве?")
]);

PLUS("a2-whose", [
  INTRO("To ask «whose?» use <b>чей</b> — it changes to match the thing: чей дом, чья машина, чьё окно, чьи ключи. To answer with a person, put the owner in the <b>genitive</b> after the thing: книга Анн<b>ы</b> = Anna's book.")
], [
  H("Step by step"),
  FLOW(["The thing → nominative", "The owner → genitive", "книга + Анна → книга Анны"]),
  EX([["Чья это машина? — Это машина папы.", "Whose car is this? — It's Dad's car."], ["Это дом моего брата.", "This is my brother's house."], ["Чьи это ключи? — Мои.", "Whose keys are these? — Mine."]]),
  WARN("Russian has no «'s»: the owner comes <b>after</b> the thing — машина папы, not «папы машина».")
]);

PLUS("a2-genitive", [
  INTRO("The genitive case has many jobs: «of» (a cup of tea), «don't have» (у меня нет…), «from» (из, с, от), after у, около, после, без, для, and after numbers. Endings: masculine and neuter <b>-а / -я</b>, feminine <b>-ы / -и</b>.")
], [
  H("Step by step"),
  FLOW(["Is there нет, из, у, без, для, после, около, a number, or «of»?", "masculine / neuter → -а / -я", "feminine → -ы / -и"]),
  EX([["У меня нет машины.", "I don't have a car."], ["Я из Казахстана.", "I'm from Kazakhstan."], ["Чашка чая, пожалуйста.", "A cup of tea, please."], ["После урока я иду домой.", "After the lesson I go home."]]),
  WARN("After к, г, х, ж, ш, щ, ч write <b>и</b>: нет книг<b>и</b>, нет Маш<b>и</b>.")
]);

PLUS("a2-gde-kuda", [
  INTRO("English uses «where» for everything. Russian has three different questions: <b>Где?</b> — where something IS (no movement), <b>Куда?</b> — where you GO (direction), <b>Откуда?</b> — where you COME FROM. Each one needs its own case.")
], [
  H("Step by step"),
  TBL(["Question", "Preposition + case", "Example"], [
    ["Где? (be)", "в / на + prepositional", "Я в школ<b>е</b>. Я дома."],
    ["Куда? (go)", "в / на + accusative", "Я иду в школ<b>у</b>. Я иду домой."],
    ["Откуда? (from)", "из / с + genitive", "Я иду из школ<b>ы</b>. Я из дома."]
  ]),
  EX([["Где ты? — Я на работе.", "Where are you? — I'm at work."], ["Куда ты идёшь? — На работу.", "Where are you going? — To work."], ["Откуда ты? — С работы.", "Where are you coming from? — From work."]]),
  WARN("Verbs of motion (идти, ехать, бежать) ask «Куда?», not «Где?»: Куда ты идёшь?")
]);

PLUS("a2-dative", [
  INTRO("The dative case answers <b>Кому?</b> — «to whom?». You use it for the person who receives something (give, call, help), after <b>к</b> (towards) and <b>по</b> (along, by), and in phrases about age and feelings: мне 20 лет, мне холодно, мне нравится.")
], [
  H("Step by step"),
  FLOW(["To whom? / к / по / age / feelings", "masculine → -у / -ю", "feminine → -е / -и", "plural → -ам / -ям"]),
  EX([["Я звоню маме каждый день.", "I call Mum every day."], ["Подари брату книгу.", "Give your brother a book."], ["Мы идём к врачу.", "We're going to the doctor."], ["Мне нравится этот город.", "I like this city."]]),
  WARN("Feminine nouns in -ия and -ь take <b>-и</b>: Мари<b>и</b>, дочер<b>и</b> — not «Марие».")
]);

PLUS("a2-dative-verbs", [
  INTRO("Some verbs that take a direct object in English take the <b>dative</b> in Russian, because in Russian you help, call or answer <b>to</b> someone. Learn them as a group.")
], [
  H("The most useful ones"),
  EX([["помогать кому — Я помогаю маме.", "I help Mum."], ["звонить кому — Позвони брату!", "Call your brother!"], ["мешать кому — Не мешай папе!", "Don't disturb Dad!"], ["советовать кому — Я советую тебе отдохнуть.", "I advise you to rest."]]),
  WARN("Don't use the accusative: «помогать <s>маму</s>» is wrong — it's <b>помогать маме</b>.")
]);

PLUS("a2-like-love", [
  INTRO("English «I like» becomes «it is pleasing to me» in Russian: <b>Мне нравится</b> музыка. The person goes in the dative, the thing you like is the subject, so the verb agrees with the <b>thing</b>. <b>Любить</b> works like English: Я люблю музыку.")
], [
  H("Step by step"),
  FLOW(["Who likes? → dative: мне, тебе, Анне", "What? → nominative", "verb: нравится (one) / нравятся (many)"]),
  EX([["Мне нравится этот фильм.", "I like this film."], ["Мне нравятся эти фильмы.", "I like these films."], ["Анне понравилась Москва.", "Anna liked Moscow."]]),
  NOTE("«Нравиться» is for things you like (often for the first time). «Любить» is stronger — people, hobbies and food you love: Я люблю маму. Я люблю шоколад."),
  WARN("Not «я нравлюсь музыка»! The thing is the subject: <b>Мне нравится музыка</b>.")
]);

PLUS("a2-short-forms", [
  INTRO("A few very common words — <b>занят</b> (busy), <b>свободен</b> (free), <b>должен</b> (must), <b>рад</b> (glad), <b>готов</b> (ready) — are used as short adjectives. They change for the subject: он занят, она занят<b>а</b>, они занят<b>ы</b>.")
], [
  H("Step by step"),
  FLOW(["Who? он / она / оно / они", "→ занят / занята / занято / заняты"]),
  EX([["Извините, я сейчас занят.", "Sorry, I'm busy right now. (a man)"], ["Я очень рада тебя видеть!", "I'm very glad to see you! (a woman)"], ["Мы должны идти.", "We must go."], ["Вы готовы?", "Are you ready?"]]),
  WARN("«Вы» (polite) always takes the plural form: Вы свободн<b>ы</b> завтра? Вы должн<b>ы</b>…")
]);

PLUS("a2-instrumental", [
  INTRO("The instrumental case answers <b>Чем? Кем?</b> — «with what? as whom?». You need it for the tool you use (write <b>with a pen</b>), for company after <b>с</b> (with a friend), for jobs after <b>работать, быть, стать</b>, and after над, под, перед, за, между.")
], [
  H("Step by step"),
  FLOW(["Tool / с / job / над, под, за…?", "masculine & neuter → -ом / -ем", "feminine → -ой / -ей", "plural → -ами / -ями"]),
  EX([["Я пишу ручкой.", "I'm writing with a pen."], ["Я гуляю с другом.", "I'm walking with a friend."], ["Она работает врачом.", "She works as a doctor."], ["Я интересуюсь музыкой.", "I'm interested in music."]]),
  WARN("A tool takes NO preposition: пишу ручк<b>ой</b>, not «с ручкой». «С» means together with: кофе <b>с</b> молоком.")
]);

PLUS("a2-motion", [
  INTRO("Russian has two verbs for «go» on foot (<b>идти / ходить</b>) and two for «go» by transport (<b>ехать / ездить</b>). The first one in each pair is for ONE trip in one direction, happening now. The second is for regular trips, round trips (there and back) or the ability to walk.")
], [
  H("Step by step"),
  FLOW(["On foot or by transport?", "one trip now → идти / ехать", "regularly or there-and-back → ходить / ездить"]),
  EX([["Сейчас я иду в магазин.", "I'm going to the shop now."], ["Я хожу в спортзал три раза в неделю.", "I go to the gym three times a week."], ["Вчера мы ездили в Казань.", "Yesterday we went to Kazan (and came back)."], ["Куда ты едешь?", "Where are you going (by transport)?"]]),
  WARN("If you go to another city, it's almost always <b>ехать / ездить</b> — even if you mean «go».")
]);

PLUS("a2-future", [
  INTRO("Russian has two future tenses, depending on the verb's aspect. For a process or a repeated action use <b>буду + infinitive</b> (I will be reading). For one finished action, just conjugate the <b>perfective</b> verb like a present tense — its present form already means the future (прочитаю = I will read it through).")
], [
  H("Step by step"),
  FLOW(["Process / repeated? → буду + imperfective infinitive", "One result? → perfective verb, conjugated"]),
  EX([["Завтра я буду работать весь день.", "Tomorrow I'll be working all day."], ["Я прочитаю эту книгу на выходных.", "I'll read this book (to the end) at the weekend."], ["Мы позвоним тебе вечером.", "We'll call you in the evening."]]),
  WARN("Never use «буду» with a perfective verb: «<s>буду прочитать</s>» is wrong. Either «буду читать» or «прочитаю».")
]);

/* ---------------- B1 ---------------- */
PLUS("b1-aspect", [
  INTRO("Almost every Russian verb comes in a pair. The <b>imperfective</b> (НСВ) talks about the action itself — a process, a habit, a fact. The <b>perfective</b> (СВ) talks about the result — one complete action that was finished. Ask yourself: am I describing the <b>process</b> or the <b>result</b>?")
], [
  H("Step by step"),
  FLOW(["Process, repetition, «how long»? → НСВ", "One action, result, «done»? → СВ"]),
  EX([["Я читал книгу весь вечер.", "I was reading the book all evening. (process)"], ["Я прочитал книгу и лёг спать.", "I finished the book and went to bed. (result)"], ["Каждое утро я пью кофе.", "Every morning I drink coffee. (habit)"]]),
  NOTE("Words that point to НСВ: всегда, обычно, часто, каждый день, долго, весь день. Words that point to СВ: уже, наконец, вдруг, за час, сразу."),
  WARN("The perfective has no present tense: «прочитаю» means «I will read», not «I read».")
]);

PLUS("b1-imperative", [
  INTRO("The imperative is how you tell someone to do something: Read! Speak! Sit down! You build it from the <b>они-form</b> of the present tense. Add <b>-те</b> to talk to «вы» — one person politely or several people.")
], [
  H("Step by step"),
  FLOW(["они-form: чита-ют, говор-ят", "remove the ending", "vowel → -й (читай), consonant → -и (говори)", "+ -те for вы"]),
  EX([["Скажите, пожалуйста, где метро?", "Could you tell me where the metro is?"], ["Давай поговорим.", "Let's talk."], ["Не волнуйся!", "Don't worry!"]]),
  NOTE("Russians soften commands with <b>пожалуйста</b> and often use the imperfective for invitations: Садитесь! Проходите!")
]);

PLUS("b1-comparative", [
  INTRO("To compare two things, add <b>-ее</b> to the adjective stem: быстрый → быстр<b>ее</b> (faster). Some very common adjectives have short irregular forms: больше, меньше, лучше, хуже. To say «than», use <b>чем</b> or put the second thing in the genitive.")
], [
  H("Two ways to say «than»"),
  EX([["Москва больше, чем Казань.", "Moscow is bigger than Kazan. (чем + nominative)"], ["Москва больше Казани.", "Moscow is bigger than Kazan. (genitive, no чем)"]]),
  H("The superlative"),
  EX([["Это самый интересный фильм.", "This is the most interesting film."], ["Байкал — самое глубокое озеро в мире.", "Baikal is the deepest lake in the world."]]),
  WARN("The comparative never changes: «Эта машина быстр<b>ее</b>», «Этот поезд быстр<b>ее</b>». But «самый» changes like an adjective: самый, самая, самое, самые.")
]);

PLUS("b1-kotoryj", [
  INTRO("<b>Который</b> means «who / which / that» and joins two sentences. It takes its <b>gender and number</b> from the noun before it, but its <b>case</b> from its own job in the second part of the sentence.")
], [
  H("Step by step"),
  FLOW(["1. Find the noun: девушка (f.)", "2. Gender → которая", "3. Its role in the second clause: я люблю КОГО? → accusative", "4. → которую"]),
  EX([["Это друг, который живёт в Москве.", "This is a friend who lives in Moscow."], ["Это девушка, которую я люблю.", "This is the girl (whom) I love."], ["Вот дом, в котором я живу.", "Here's the house I live in."], ["Это люди, с которыми я работаю.", "These are the people I work with."]]),
  WARN("The preposition goes BEFORE который: дом, <b>в котором</b> я живу (never at the end, as in English).")
]);

PLUS("b1-conditional", [
  INTRO("Russian has one simple way to talk about imaginary situations: add <b>бы</b> to the past tense. «Если бы я знал, я бы сказал» = If I had known, I would have told you / If I knew, I would tell you. The same form works for the present, past and future!")
], [
  H("Real or unreal?"),
  TBL(["Situation", "Form", "Example"], [
    ["real (might happen)", "если + future", "Если будет время, я позвоню."],
    ["unreal (imaginary)", "если бы + past … бы + past", "Если бы было время, я бы позвонил."]
  ]),
  EX([["Я бы выпил кофе.", "I'd like a coffee. (polite wish)"], ["Если бы я был богатым, я бы путешествовал.", "If I were rich, I would travel."]]),
  WARN("After «бы» always use the past tense — never the future: «если бы я <b>знал</b>», not «если бы я буду знать».")
]);

PLUS("b1-sya-verbs", [
  INTRO("The ending <b>-ся</b> (after a vowel <b>-сь</b>) often means the action goes back to yourself: одевать (dress someone) → одеваться (get dressed). Some verbs just always have -ся: смеяться, нравиться, бояться. A verb with -ся never takes a direct object.")
], [
  H("Step by step"),
  FLOW(["Is there an object (кого? что?)?", "yes → verb without -ся: Я одеваю ребёнка", "no → verb with -ся: Я одеваюсь"]),
  EX([["Урок начинается в девять.", "The lesson starts at nine."], ["Я начинаю урок в девять.", "I start the lesson at nine."], ["Мы часто встречаемся с друзьями.", "We often meet up with friends. (each other)"]]),
  NOTE("-ся after a consonant, -сь after a vowel: учу<b>сь</b>, учит<b>ся</b>, училась.")
]);

PLUS("b1-reported-speech", [
  INTRO("To retell what someone said, Russian uses a joining word and — good news — <b>keeps the original tense</b>. Statements use <b>что</b>, yes/no questions use <b>ли</b>, questions with a question word keep that word, and requests use <b>чтобы</b> + past tense.")
], [
  H("Step by step"),
  FLOW(["What kind of sentence?", "statement → что", "yes / no question → word + ли", "кто, где, когда… → keep it", "request → чтобы + past"]),
  EX([["Он сказал: «Я устал». → Он сказал, что устал.", "He said he was tired."], ["Она спросила: «Ты придёшь?» → Она спросила, приду ли я.", "She asked if I would come."], ["Мама сказала: «Позвони!» → Мама сказала, чтобы я позвонил.", "Mum told me to call."]]),
  WARN("Don't use «если» for «whether»: «Я не знаю, придёт <b>ли</b> он», not «<s>если он придёт</s>».")
]);

PLUS("b1-svoy", [
  INTRO("<b>Свой</b> means «one's own» and refers back to the subject of the same clause. With я, ты, мы, вы you can use either свой or мой / твой. But with он, она, они it really matters: «Он любит <b>свою</b> жену» (his own wife), but «Он любит <b>его</b> жену» means someone else's wife!")
], [
  H("Step by step"),
  FLOW(["Does the thing belong to the subject of this clause?", "yes → свой", "no → его / её / их"]),
  EX([["Анна позвонила своей маме.", "Anna called her (own) mum."], ["Анна позвонила её маме.", "Anna called her (another woman's) mum."], ["Студенты показали свои работы.", "The students showed their (own) work."]]),
  WARN("Свой can't be part of the subject itself: «<s>Своя</s> машина стоит у дома» is wrong — say «<b>Его</b> машина стоит у дома».")
]);

PLUS("b1-stress", [
  INTRO("In Russian the stress can fall on any syllable, and it can even move when the word changes. Stress changes the sound of the vowels — and sometimes the meaning: <b>за́мок</b> (castle) / <b>замо́к</b> (lock). When you learn a new word, always learn its stress.")
], [
  EX([["пла́чу — плачу́", "I cry — I pay"], ["му́ка — мука́", "torment — flour"], ["доро́га — дорога́", "road — dear (to me)"]]),
  NOTE("Dictionaries and good learning sites mark the stress with an accent: молоко́. Ё is always stressed, so it never needs a mark.")
]);

/* ---------------- B2 ---------------- */
PLUS("b2-participles", [
  INTRO("A participle is an adjective made from a verb: читающий студент = a student <b>who is reading</b>. Participles replace a «который» clause and are very common in written Russian (books, news, documents). You mostly need to <b>recognise</b> them; in speech Russians usually prefer «который».")
], [
  H("Participle = который"),
  EX([["Мальчик, гуляющий в парке, — мой брат.", "= Мальчик, который гуляет в парке… (active present)"], ["Девушка, звонившая вчера, — моя сестра.", "= Девушка, которая звонила вчера… (active past)"], ["Письмо, написанное мамой, лежит на столе.", "= Письмо, которое написала мама… (passive past)"]]),
  H("How to recognise them"),
  CHIPS(["-ущ- / -ющ- / -ащ- / -ящ- → is doing", "-вш- / -ш- → was doing", "-ем- / -им- → is being done", "-нн- / -т- → has been done"]),
  WARN("A participle agrees with its noun like an adjective: читающ<b>ий</b> мальчик, читающ<b>ая</b> девочка, о читающ<b>их</b> детях.")
]);

PLUS("b2-gerunds", [
  INTRO("A деепричастие (verbal adverb) shows a second action of the same person: «Reading a book, I drank tea». The imperfective one (<b>-я / -а</b>) means «while doing»; the perfective one (<b>-в / -вшись</b>) means «having done» — an action that happened before the main one.")
], [
  H("Step by step"),
  FLOW(["At the same time? → НСВ: чита-я", "Before the main action? → СВ: прочита-в"]),
  EX([["Читая книгу, я пил чай.", "While reading a book, I drank tea."], ["Прочитав книгу, я пошёл спать.", "Having read the book, I went to bed."], ["Вернувшись домой, он позвонил маме.", "When he got home, he called his mum."]]),
  WARN("Both actions must belong to the same person! «<s>Подъезжая к станции, у меня слетела шляпа</s>» (Chekhov's famous joke) is wrong — the hat wasn't arriving at the station.")
]);

PLUS("b2-government", [
  INTRO("«Government» (управление) means that each verb demands a particular case, sometimes with a preposition. There is no rule that tells you which one — learn each verb together with its question: благодарить <b>кого?</b>, гордиться <b>кем?</b>, зависеть <b>от чего?</b>.")
], [
  H("How to learn them"),
  P("Always learn the verb with a short example, not alone. The question word (кого? кому? чем? от чего?) tells you the case."),
  EX([["Я благодарю тебя за помощь.", "I thank you for your help. (кого? → accusative)"], ["Мы гордимся нашими детьми.", "We are proud of our children. (кем? → instrumental)"], ["Всё зависит от погоды.", "Everything depends on the weather. (от чего? → genitive)"], ["Я привык к холоду.", "I'm used to the cold. (к чему? → dative)"]]),
  WARN("Similar meaning, different case: благодар<b>ить</b> кого (acc.), but благодар<b>ен</b> кому (dat.): Я благодарю тебя. — Я благодарен тебе.")
]);

PLUS("b2-numerals", [
  INTRO("After a number the noun changes, and the <b>last digit</b> decides how. 1 → nominative singular, 2–4 → genitive singular, 5–20 and 0 → genitive plural. This works for any big number: 101 рубль, 102 рубля, 105 рублей.")
], [
  H("Step by step"),
  FLOW(["Look at the last digit", "1 → год", "2, 3, 4 → года", "5–9, 0, 11–14 → лет"]),
  EX([["Ему двадцать один год.", "He is 21."], ["Это стоит сто два рубля.", "It costs 102 roubles."], ["В группе пятнадцать студентов.", "There are 15 students in the group."]]),
  WARN("11–14 always take the genitive plural: одиннадцать <b>лет</b>, четырнадцать <b>рублей</b>.")
]);

PLUS("b2-impersonal", [
  INTRO("Many Russian sentences have no subject at all. Instead of «I am cold», Russians say «To me it is cold» — <b>Мне холодно</b>. The person goes in the dative, and the verb (if there is one) is neuter in the past: <b>было</b> холодно.")
], [
  EX([["Мне холодно. Мне было холодно.", "I'm cold. I was cold."], ["Мне не спится.", "I can't sleep."], ["На улице темнеет.", "It's getting dark outside."], ["Здесь нельзя курить.", "You can't smoke here."]]),
  NOTE("Verbs with -ся and the dative show something that happens to you by itself: мне не спится (I can't sleep), мне хочется (I feel like), мне не работается (I can't get down to work).")
]);

PLUS("b2-concession", [
  INTRO("Concession means «although / despite». Use <b>хотя</b> with a whole clause, <b>несмотря на</b> with a noun, and <b>как бы ни / что бы ни / где бы ни</b> + past tense for «however / whatever / wherever».")
], [
  EX([["Хотя шёл дождь, мы пошли гулять.", "Although it was raining, we went for a walk."], ["Несмотря на дождь, мы пошли гулять.", "Despite the rain, we went for a walk."], ["Как бы я ни старался, у меня не получается.", "However hard I try, it doesn't work out."]]),
  WARN("After «как бы ни», «что бы ни» always use the <b>past</b> tense, even about the future: Что бы ты ни <b>сказал</b>…")
]);

PLUS("b2-prefixed-verbs", [
  INTRO("A prefix changes the meaning of a verb — and usually makes it perfective. Once you know the main meanings of the prefixes, you can understand hundreds of new verbs without a dictionary.")
], [
  EX([["писать → переписать", "to write → to rewrite"], ["читать → дочитать", "to read → to read to the end"], ["плакать → заплакать", "to cry → to burst into tears"], ["варить → недоварить", "to cook → to undercook"]]),
  NOTE("пере- = again / too much / across; до- = to the end; за- = start; раз- = apart; недо- = not enough; по- = a little.")
]);

PLUS("b2-time-clauses", [
  INTRO("These conjunctions link two actions in time. The tricky one is <b>пока</b>: «пока» + imperfective = while; «пока не» + perfective = until. The «не» here doesn't mean «not»!")
], [
  EX([["Пока мама готовила, я накрывал на стол.", "While Mum was cooking, I laid the table."], ["Подожди, пока я не вернусь.", "Wait until I come back."], ["Как только он пришёл, мы сели ужинать.", "As soon as he arrived, we sat down to dinner."], ["Перед тем как есть, вымой руки.", "Wash your hands before you eat."]]),
  WARN("Same subject → «перед тем как / до того как» + infinitive: Перед тем как <b>уйти</b>, я позвонил.")
]);

/* ---------------- C1 ---------------- */
PLUS("c1-register", [
  INTRO("Russian changes a lot depending on who you're talking to. The same idea can sound neutral (купить), formal (приобрести) or colloquial (взять). At C1 you need to choose the right register for a letter, an essay or a chat with friends.")
], [
  EX([["купить → приобрести", "buy → purchase"], ["сказать → сообщить", "say → inform"], ["сейчас → в настоящее время", "now → at present"], ["из-за → в связи с", "because of → due to"]]),
  WARN("Mixing styles sounds odd: don't write «бабки» in a formal letter, and don't say «приобрести» about buying bread with friends.")
]);

PLUS("c1-word-formation", [
  INTRO("Russian builds new words like Lego: root + suffix + prefix. If you know the root (уч- = learn / teach) and a few suffixes, you can guess the meaning of many words: учитель (teacher), учение (learning), учебник (textbook), ученик (pupil).")
], [
  EX([["учить → учи<b>тель</b>", "teach → teacher (a person)"], ["добрый → добр<b>ота</b>", "kind → kindness (a quality)"], ["читать → чте<b>ние</b>", "read → reading (an action)"], ["Москва → москв<b>ич</b>", "Moscow → a Muscovite"]]),
  NOTE("Suffixes for women: -ниц(а) (учительница), -к(а) (студентка, казахстанка).")
]);

PLUS("c1-collocations", [
  INTRO("A collocation is a pair of words that «belong together» in Russian. You can't translate them word for word: in Russian you don't «make» a decision, you «take» it — <b>принять решение</b>. Learn these pairs as one unit.")
], [
  TBL(["English", "Russian"], [
    ["make a decision", "<b>принять</b> решение"],
    ["ask a question", "<b>задать</b> вопрос"],
    ["pay attention", "<b>обратить</b> внимание"],
    ["make an impression", "<b>произвести</b> впечатление"],
    ["make a mistake", "<b>допустить / сделать</b> ошибку"],
    ["play a role", "<b>играть</b> роль"]
  ]),
  WARN("Not «сделать решение» or «спросить вопрос» — these are typical mistakes of English speakers.")
]);

PLUS("c1-punctuation", [
  INTRO("A participle phrase (причастный оборот) gets commas only when it comes AFTER its noun. A verbal-adverb phrase (деепричастный оборот) gets commas always, wherever it stands.")
], [
  EX([["Книга, лежащая на столе, моя.", "The book lying on the table is mine. (after the noun → commas)"], ["Лежащая на столе книга моя.", "(before the noun → no commas)"], ["Прочитав письмо, он улыбнулся.", "Having read the letter, he smiled. (always commas)"]])
]);

PLUS("c1-ne-ni", [
  INTRO("<b>НЕ</b> makes a sentence negative. <b>НИ</b> doesn't negate by itself — it strengthens a negation that's already there (ни слова не сказал = didn't say a single word), means «neither … nor», or appears in «whatever / however» phrases (что бы ни, как бы ни).")
], [
  EX([["Он не сказал ни слова.", "He didn't say a word."], ["Ни я, ни он не знаем.", "Neither I nor he knows."], ["Что бы ты ни говорил, я не поверю.", "Whatever you say, I won't believe it."], ["Кто не знает Пушкина!", "Who doesn't know Pushkin! (= everyone knows)"]]),
  WARN("«Не могу не согласиться» = I can't help agreeing (two НЕ = yes!).")
]);

PLUS("c1-complex-prepositions", [
  INTRO("Complex prepositions are typical of formal Russian: в течение, вследствие, в связи с. The hard part is spelling — some are written as one word, some as two, and some end in -е.")
], [
  EX([["В течение года…", "During the year… (time → -е)"], ["Вследствие дождя…", "As a result of the rain… (one word)"], ["В связи с ремонтом…", "Due to renovation…"], ["Согласно приказу…", "According to the order… (+ dative)"]])
]);

/* ---------------- C2 ---------------- */
PLUS("c2-paronyms", [
  INTRO("Paronyms are words with the same root that look and sound similar but mean different things: <b>экономный</b> (thrifty), <b>экономичный</b> (economical, efficient), <b>экономический</b> (of the economy). Mixing them up is one of the most common mistakes even among native speakers.")
], [
  EX([["экономный человек", "a thrifty person"], ["экономичный автомобиль", "a fuel-efficient car"], ["экономический кризис", "an economic crisis"], ["абонемент в бассейн / абонент телефонной сети", "a pool pass / a phone subscriber"]])
]);

PLUS("c2-synonyms", [
  INTRO("Synonyms are close in meaning but not identical. Native speakers feel the difference in context: you <b>смотреть</b> (look at) something on purpose, but you <b>видеть</b> (see) it whether you want to or not.")
], [
  EX([["Я смотрел, но ничего не видел.", "I was looking but didn't see anything."], ["Мы провели неделю на море.", "We spent a week at the seaside. (time)"], ["Я потратил все деньги.", "I spent all the money. (money)"]])
]);

PLUS("c2-particles", [
  INTRO("Particles are tiny words that change the tone of a sentence: -то, -нибудь, ли, же, ни. At this level the challenge is to use them precisely — and to tell НЕ from НИ in writing.")
], [
  EX([["Не знаю, придёт ли он.", "I don't know whether he'll come."], ["Кто-то звонил тебе.", "Someone called you."], ["Если кто-нибудь позвонит, скажи, что меня нет.", "If anyone calls, say I'm out."]])
]);

PLUS("c2-word-order", [
  INTRO("Russian word order is free, but not random. The <b>new</b> information goes at the end of the sentence; what we already know comes first. So the same words in a different order answer different questions.")
], [
  EX([["Кто написал «Войну и мир»? — «Войну и мир» написал Толстой.", "Who wrote War and Peace? — Tolstoy did. (new info at the end)"], ["Что написал Толстой? — Толстой написал «Войну и мир».", "What did Tolstoy write? — War and Peace."]]),
  NOTE("In speech you can also stress the important word with your voice and keep the order neutral.")
]);

PLUS("c2-orthoepy", [
  INTRO("Orthoepy is the norm of pronunciation and stress. Some words are pronounced «wrong» by many native speakers, and exams check them. Learn the dictionary stress for the words below.")
], [
  CHIPS(["звони́т", "то́рты", "катало́г", "докуме́нт", "догово́р", "краси́вее", "ку́хонный", "опто́вый", "балова́ть", "облегчи́ть"])
]);

PLUS("c2-tricky-government", [
  INTRO("Some words have almost the same meaning but need a different case or preposition. Native speakers mix them up too — «оплатить за проезд» is one of the most famous mistakes in Russian. The table below shows the pairs side by side: learn each word together with its question (что? о чём? на что?).")
]);
