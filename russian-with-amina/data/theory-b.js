/* ===== Theory — B1 & B2 ===== */

theory("b1-aspect", [
  H("Process or result?"),
  '<div class="aspect"><div class="arow"><span class="lbl">НСВ читал</span><span class="line"></span><span class="cap">process, duration</span></div>' +
  '<div class="arow"><span class="lbl">СВ прочитал</span><span class="track"><span class="line short"></span><span class="dot"></span></span><span class="cap">result reached ✓</span></div>' +
  '<div class="arow"><span class="lbl">НСВ читаю каждый день</span><span class="dots"><i></i><i></i><i></i><i></i><i></i></span><span class="cap">repetition</span></div></div>',
  TBL(["Imperfective (НСВ)", "Perfective (СВ)"], [
    ["process: Я <b>читал</b> весь вечер.", "result: Я <b>прочитал</b> книгу."],
    ["habit: Каждый день я <b>встаю</b> в 7.", "one time: Сегодня я <b>встал</b> в 9."],
    ["general fact: Ты <b>читал</b> «Войну и мир»?", "sequence: Он <b>открыл</b> дверь и <b>вошёл</b>."],
    ["parallel actions: Пока мама <b>готовила</b>, я <b>читал</b>.", "sudden start: Он вдруг <b>засмеялся</b>."],
    ["after начать, закончить, нельзя (forbidden)", "after успеть, забыть, нельзя (impossible)"],
    ["Не <b>открывай</b>! (don’t)", "<b>Открой</b>, пожалуйста. (do it once)"]
  ]),
  H("How pairs are formed"),
  TBL(["НСВ", "СВ", "How"], [
    ["делать, читать, писать", "сделать, прочитать, написать", "prefix"],
    ["решать, отвечать", "решить, ответить", "suffix change"],
    ["покупать, давать", "купить, дать", "different stem"],
    ["говорить, брать", "сказать, взять", "different verb"]
  ])
]);

theory("b1-imperative", [
  H("How to form the imperative"),
  FLOW(["они-form", "remove the ending", "add -й / -и / -ь", "+ -те for вы"]),
  TBL(["Infinitive", "они", "ты", "вы", "Rule"], [
    ["читать", "чита-<b>ют</b>", "читай", "читайте", "vowel stem → -й"],
    ["говорить", "говор-<b>ят</b>", "говори", "говорите", "consonant, stressed ending → -и"],
    ["писать", "пиш-<b>ут</b>", "пиши", "пишите", "consonant, stressed ending → -и"],
    ["готовить", "готов-<b>ят</b>", "готовь", "готовьте", "consonant, stress on stem → -ь"],
    ["заниматься", "занима-<b>ют</b>ся", "занимайся", "занимайтесь", "-ся after a consonant, -сь after a vowel"]
  ]),
  H("Irregular"),
  CHIPS(["дать → дай", "давать → давай", "есть → ешь", "пить → пей", "вставать → вставай", "ехать → поезжай"]),
  NOTE("“Let’s”: <b>давай(те)</b> + мы-form of a perfective verb or + infinitive: Давай пойдём! Давай читать.")
]);

theory("b1-comparative", [
  H("Comparative: -ее"),
  FLOW(["быстр<b>ый</b>", "быстр<b>ее</b>"]),
  P("Regular: интересный → интереснее, тёплый → теплее, медленный → медленнее."),
  H("Irregular forms"),
  TBL(["Adjective", "Comparative", "Adjective", "Comparative"], [
    ["хороший", "лучше", "плохой", "хуже"], ["большой", "больше", "маленький", "меньше"],
    ["дорогой", "дороже", "дешёвый", "дешевле"], ["высокий", "выше", "лёгкий", "легче"],
    ["молодой", "моложе / младше", "старый", "старше"], ["близкий", "ближе", "далёкий", "дальше"],
    ["простой", "проще", "громкий", "громче"]
  ]),
  H("How to compare"),
  EX([["Москва больше, <b>чем</b> Казань.", "with чем"], ["Москва больше <b>Казани</b>.", "or + genitive"]]),
  H("Superlative"),
  CARDS([
    ["самый + adjective", "<b>самая</b> интересная книга, <b>самый</b> высокий дом"],
    ["comparative + всех / всего", "Он выше <b>всех</b>. Это важнее <b>всего</b>."]
  ])
]);

theory("b1-prefixed-motion", [
  H("Prefixes show the direction"),
  TBL(["Prefix", "Picture", "Meaning", "With", "Example"], [
    ["в-", "→ 🏠", "into", "в + acc.", "войти в комнату"],
    ["вы-", "🏠 →", "out of", "из + gen.", "выйти из дома"],
    ["при-", "→ 📍", "arrive", "в / на + acc., к + dat.", "прийти домой"],
    ["у-", "📍 →", "leave", "из / с + gen., от + gen.", "уйти с работы"],
    ["под-", "→ ·🏠", "approach", "к + dat.", "подойти к окну"],
    ["от-", "🏠· →", "move away", "от + gen.", "отойти от двери"],
    ["пере-", "| → |", "cross; move house", "через + acc.", "перейти улицу, переехать"],
    ["про-", "→ 🏠 →", "pass by / through", "мимо + gen., через + acc.", "пройти мимо дома"],
    ["до-", "→ |", "reach", "до + gen.", "дойти до центра"],
    ["за-", "↪ 🏪", "drop in on the way", "в / на + acc., к + dat.", "зайти в магазин"],
    ["об-", "↻", "go around", "вокруг + gen. or acc.", "обойти озеро"]
  ]),
  H("Aspect pairs"),
  TBL(["НСВ (process / habit)", "СВ (one result)"], [
    ["приходить, уходить…", "прийти, уйти…"], ["приезжать, уезжать…", "приехать, уехать…"], ["прилетать, улетать…", "прилететь, улететь…"]
  ]),
  NOTE("With prefixes, идти becomes <b>-йти</b>: прийти, уйти, выйти, войти, зайти, дойти.")
]);

theory("b1-kotoryj", [
  H("Two questions"),
  FLOW(["Gender & number<br><small>from the noun before it</small>", "Case<br><small>from its job in its own clause</small>"]),
  EX([["Это девушка, <b>которую</b> я люблю.", "девушка → feminine; люблю кого? → accusative"]]),
  TBL(["Case", "он / оно", "она", "они"], [
    ["Nominative", "который / которое", "которая", "которые"],
    ["Accusative", "который / которое (animate m: которого)", "которую", "которые (animate: которых)"],
    ["Genitive", "которого", "которой", "которых"],
    ["Dative", "которому", "которой", "которым"],
    ["Instrumental", "которым", "которой", "которыми"],
    ["Prepositional", "о котором", "о которой", "о которых"]
  ]),
  NOTE("A preposition goes <b>before</b> который: дом, <b>в котором</b> я живу; друг, <b>с которым</b> я гулял.")
]);

theory("b1-conditional", [
  H("Real or unreal?"),
  CARDS([
    ["Real condition", "если + future → future<br>Если <b>будет</b> дождь, мы <b>останемся</b> дома."],
    ["Unreal condition", "если бы + past → бы + past<br>Если <b>бы</b> у меня <b>были</b> деньги, я <b>купил бы</b> машину."]
  ]),
  H("Хочу / чтобы"),
  TBL(["Same person", "Different people"], [
    ["Я хочу <b>стать</b> врачом. (infinitive)", "Мама хочет, <b>чтобы</b> я <b>стал</b> врачом. (past tense)"],
    ["Я пришёл, <b>чтобы помочь</b>.", "Я пришёл, <b>чтобы</b> ты не <b>скучал</b>."]
  ]),
  NOTE("Polite requests with бы: <b>Не могли бы</b> вы открыть окно? <b>Я бы хотел</b> заказать кофе.")
]);

theory("b2-participles", [
  H("Four participles"),
  TBL(["Type", "From", "Suffix", "Example", "= который…"], [
    ["Active present", "НСВ, они-form", "-ущ / -ющ, -ащ / -ящ", "чита<b>ющ</b>ий, говор<b>ящ</b>ий", "который читает"],
    ["Active past", "infinitive stem", "-вш / -ш", "чита<b>вш</b>ий, принёс<b>ш</b>ий", "который читал"],
    ["Passive present", "НСВ, мы-form", "-ем / -им", "чита<b>ем</b>ый, люб<b>им</b>ый", "который читают"],
    ["Passive past", "СВ stem", "-нн / -енн / -т", "прочита<b>нн</b>ый, откры<b>т</b>ый", "который прочитали"]
  ]),
  H("Short passive participles"),
  TBL(["он", "она", "оно", "они"], [["написан", "написана", "написано", "написаны"], ["открыт", "открыта", "открыто", "открыты"]]),
  EX([["Окно открыто. Магазин закрыт.", "The window is open. The shop is closed."]]),
  NOTE("Full participles decline like adjectives: в доме, <b>построенном</b> в 1900 году.")
]);

theory("b2-gerunds", [
  H("Two kinds of деепричастие"),
  TBL(["Type", "Formed from", "Meaning", "Examples"], [
    ["Imperfective", "они-stem + -я / -а (-ясь)", "at the same time", "чита<b>я</b>, говор<b>я</b>, улыба<b>ясь</b>"],
    ["Perfective", "infinitive stem + -в (-вшись)", "before the main action", "прочита<b>в</b>, сказа<b>в</b>, верну<b>вшись</b>"]
  ]),
  '<div class="aspect"><div class="arow"><span class="lbl">Читая книгу,</span><span class="line"></span><span class="cap">я пил чай (same time)</span></div>' +
  '<div class="arow"><span class="lbl">Прочитав книгу,</span><span class="track"><span class="line short"></span><span class="dot"></span></span><span class="cap">я пошёл спать (after)</span></div></div>',
  WARN("Both actions must have the <b>same subject</b>: ✘ Читая книгу, у меня заболела голова. ✔ Читая книгу, я устал.")
]);

theory("b2-government", [
  H("Verbs and their cases"),
  TBL(["Case", "Verbs"], [
    ["Genitive", "бояться, желать, достигать, избегать; зависеть <b>от</b>, отказаться <b>от</b>"],
    ["Dative", "помогать, верить, звонить, советовать, учиться, радоваться, удивляться; <b>благодарен</b>"],
    ["Accusative", "<b>благодарить</b>, любить, ждать; надеяться <b>на</b>, обижаться <b>на</b>"],
    ["Instrumental", "заниматься, интересоваться, гордиться, руководить, пользоваться; согласен <b>с</b>"],
    ["Prepositional", "думать <b>о</b>, заботиться <b>о</b>, мечтать <b>о</b>, участвовать <b>в</b>, сомневаться <b>в</b>"]
  ]),
  WARN("благодарить <b>кого</b> (acc.) — but благодарен <b>кому</b> (dat.); скучать <b>по</b> кому; поздравлять <b>с</b> чем."),
  NOTE("Learn verbs together with their question: помогать <b>кому?</b>, гордиться <b>кем?</b>")
]);

theory("b2-numerals", [
  H("Which form after a number?"),
  FLOW(["1, 21, 31…<br>один стол", "2, 3, 4 (22…)<br>два стол<b>а</b>", "5–20, 25…<br>пять стол<b>ов</b>"]),
  TBL(["Number", "год", "человек", "рубль", "книга"], [
    ["1", "год", "человек", "рубль", "книга"], ["2–4", "года", "человека", "рубля", "книги"], ["5–20", "лет", "человек", "рублей", "книг"]
  ]),
  CARDS([
    ["два / две", "<b>два</b> дня (m, n), <b>две</b> недели (f)"],
    ["полтора / полторы", "+ gen. sg.: полтора часа, полторы недели"],
    ["двое, трое…", "groups of people: нас было <b>трое</b>"],
    ["numbers decline", "с <b>двумя</b> друзьями, около <b>пяти</b> человек"]
  ])
]);

theory("b2-impersonal", [
  H("Sentences without a subject"),
  TBL(["Pattern", "Example"], [
    ["dative + adverb", "<b>Мне</b> холодно. Ему скучно."],
    ["dative + надо / нужно / можно / нельзя", "<b>Тебе</b> надо отдохнуть."],
    ["dative + verb in -ся", "<b>Мне</b> не спится. Мне хочется пить."],
    ["dative + нужен / нужна / нужно / нужны", "<b>Мне</b> нужна помощь."],
    ["nature verbs (3rd person sg.)", "Темнеет. Светает. Похолодало."],
    ["age, luck", "<b>Ей</b> 30 лет. <b>Ему</b> везёт."]
  ]),
  NOTE("Past and future use <b>было / будет</b> (neuter): Мне было холодно. Будет жарко. But with нужен and нравиться the verb agrees with the thing: Мне нужна была помощь.")
]);
