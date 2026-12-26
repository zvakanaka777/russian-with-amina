/* Explanations for exercises that were written without one.
   EXPLAIN("topic-id", { itemNumber: "explanation", ... })  — items are counted from 0 in the order of the topic. */
RWA.explain = {};
function EXPLAIN(id, map) { RWA.explain[id] = Object.assign(RWA.explain[id] || {}, map); }

EXPLAIN("a1-plural", {
  0: "Masculine noun ending in a consonant → add -ы: стол → столы.",
  3: "Feminine -а → -ы: машина → машины.",
  5: "Feminine -ь → -и: тетрадь → тетради.",
  7: "Masculine, consonant → add -ы: студент → студенты.",
  18: "Neuter -о → -а: место → места.",
  19: "Neuter -о → -а: письмо → письма (stress moves to the stem: пи́сьма)."
});

EXPLAIN("a1-present", {
  0: "читать is Type 1; я-form ends in -ю: я читаю.",
  1: "Type 1, ты-form: -ешь → ты читаешь.",
  2: "Type 1, он/она-form: -ет → он знает.",
  3: "Type 1, мы-form: -ем → мы работаем.",
  4: "Type 1, вы-form: -ете → вы понимаете.",
  5: "Type 1, они-form: -ют → они слушают.",
  6: "говорить is Type 2: remove -ить, add -ю → я говорю.",
  7: "Type 2, ты-form: -ишь → ты говоришь.",
  8: "смотреть is Type 2: она смотрит (-ит).",
  9: "любить is Type 2; the extra -л- appears only in the я-form, so мы любим.",
  10: "Type 2, они-form: -ят → они звонят.",
  14: "хотеть is irregular: plural forms are Type 2 — мы хотим.",
  16: "писать changes с → ш in all forms: они пишут.",
  19: "жить: живу, живёшь… вы живёте."
});

EXPLAIN("a1-prepositional", {
  0: "Где? → в + prepositional. Feminine -а → -е: Москва → в Москве.",
  1: "Where? → в + prepositional. школа → в школе.",
  3: "Masculine consonant → add -е: парк → в парке.",
  4: "Masculine consonant → add -е: университет → в университете.",
  5: "почта takes на: на почте (-а → -е).",
  6: "Masculine -й → -е: музей → в музее.",
  10: "On a surface → на + prepositional: стол → на столе.",
  11: "Masculine consonant → -е: город → в городе.",
  12: "О ком? → о + prepositional: мама → о маме.",
  13: "О ком? → о + prepositional: брат → о брате.",
  16: "Inside a city → в: в Москве.",
  19: "A bank is a building/institution → в банке."
});

EXPLAIN("a1-possessive", {
  0: "брат is masculine → мой.", 1: "сестра is feminine → моя.", 2: "окно is neuter → моё.",
  3: "друзья is plural → мои.", 5: "словарь (-ь) is masculine → мой.", 8: "дети is plural → мои.",
  9: "машина is feminine → твоя.", 10: "дом is masculine → твой.", 11: "письмо is neuter → твоё.",
  12: "книги is plural → твои.", 13: "квартира is feminine → наша.", 14: "город is masculine → наш.",
  17: "дедушка is a man → masculine → ваш."
});

EXPLAIN("a1-pronouns", {
  0: "Антон is a man → он.", 1: "Мария is a woman → она.", 2: "окно is neuter → оно.",
  3: "Two people → они.", 4: "стол is masculine → он.", 5: "книга is feminine → она.",
  6: "“I and my brother” = we → мы.", 7: "“You and Anna” = you (plural) → вы.", 8: "машина is feminine → она.",
  10: "A friend → informal ты; у тебя.", 12: "A child → ты; сколько тебе лет (dative).", 13: "A stranger → polite вы.",
  14: "Your mum is family → ты.", 16: "Your boss → polite Вы.", 19: "Маша is a friend’s name; живёшь is the ты-form → ты."
});

EXPLAIN("a1-kto-chto", {
  0: "Анна is a person → кто.", 1: "книга is a thing → что.", 2: "брат is a person → кто.",
  4: "студент is a person → кто.", 5: "словарь is a thing → что.", 7: "A city is not a person → что.",
  8: "врач is a person → кто.", 9: "телефон is a thing → что.", 10: "We are people → кто.",
  11: "не negates a word: это не Иван.", 12: "Нет = “No” as an answer.", 14: "«Это» = “this is”; it never changes.",
  15: "Она is a woman → студентка.", 16: "Nominative after “he is”: он инженер.", 17: "Где? (location) → дома.",
  18: "After это the noun stays in the nominative: это мама.", 19: "Это + мой друг + name: “This is my friend Anton.”"
});

EXPLAIN("a1-demonstratives", {
  0: "дом is masculine → этот.", 1: "книга is feminine → эта.", 2: "окно is neuter → это.", 3: "студенты is plural → эти.",
  4: "словарь is masculine → этот.", 5: "тетрадь is feminine → эта.", 6: "море is neuter → это.", 7: "книги is plural → эти.",
  9: "ночь is feminine → эта.", 10: "имя is neuter → это.", 11: "музей is masculine → этот.", 12: "“That” + feminine → та.",
  13: "“That” + masculine → тот.", 14: "“That” + neuter → то.", 15: "“Those” + plural → те.",
  16: "“This is…” = Это (never changes).", 17: "“This girl” → эта (agrees with девушка).", 18: "This (эта) book vs that (та) one — both feminine."
});

EXPLAIN("a1-languages", {
  0: "говорить + how? → по-русски.", 1: "изучать + what? → русский язык.", 2: "понимать + how? → по-английски.",
  3: "знать + what? → китайский язык.", 4: "читать + how? → по-французски.", 5: "учить + what? → немецкий язык.",
  6: "In what language? → на русском языке.", 7: "How do you say it? → по-русски.", 9: "изучать takes «русский язык».",
  10: "говорить + how? → по-казахски.", 11: "In what language? → на английском языке.", 12: "-ский → по- … -ски: по-английски.",
  13: "-ский → по- … -ски: по-испански.", 14: "знать + adjective + язык: немецкий язык.", 15: "писать + how? → по-русски.",
  16: "понимать + how? → по-русски.", 17: "Какой язык? + изучать (study).", 18: "How do I speak? → adverb хорошо.",
  19: "Adverbs like немного usually go before the verb: Я немного говорю по-русски."
});

EXPLAIN("a1-alphabet", {
  0: "В is a false friend: it looks like B but sounds like v.", 1: "Н looks like H but sounds like n.", 2: "Р looks like P but is a rolled r.",
  3: "С looks like C and sounds like s.", 4: "У sounds like oo.", 7: "Unstressed о → [a]; final д → [t]: [GOrat].",
  9: "In что the ч sounds like [sh].", 10: "-тся / -ться are pronounced [tsa].", 11: "здравствуйте: the first в is silent → [ZDRAStvuyte].",
  12: "солнце: л is silent → [SONtse].", 13: "ь (soft sign) has no sound; it softens the consonant before it.", 14: "ё is always stressed.",
  15: "ж, ш, ц are always hard.", 16: "ч, щ, й are always soft.", 18: "Unstressed е and я sound like a short [i]: сестра [sisTRA]."
});

EXPLAIN("a2-accusative", {
  0: "Direct object; feminine -а → -у: книга → книгу.", 1: "Feminine -а → -у: мама → маму.", 4: "Feminine -а → -у: вода → воду.",
  5: "Masculine thing → no change: фильм.", 6: "Feminine -а → -у: подруга → подругу.", 7: "Feminine -а → -у: музыка → музыку.",
  9: "Masculine thing → no change: суп.", 11: "Masculine person → like the genitive: Антон → Антона.", 14: "Direction (куда?) → на + accusative: на работу.",
  16: "Accusative of ты = тебя.", 17: "Accusative of я = меня.", 18: "Accusative of он = его.", 19: "Accusative of она = её."
});

EXPLAIN("a2-genitive", {
  0: "нет + genitive; masculine → -а: брата.", 1: "нет + genitive; feminine -а → -ы: машины.", 4: "Soft masculine -ь → -я: словаря.",
  5: "After к write -и, not -ы: собаки.", 6: "“of” → genitive: книга мамы.", 8: "из + genitive; masculine → -а: Казахстана.",
  9: "из + genitive; feminine -а → -ы: Москвы.", 10: "A cup of… → genitive; -й → -я: чая.", 11: "A bottle of… → genitive: воды.",
  13: "около + genitive: парка.", 14: "после + genitive: урока.", 15: "у + genitive of я = у меня."
});

EXPLAIN("a2-past", {
  0: "он → -л: читал.", 1: "она → -ла: читала.", 2: "мы (plural) → -ли: смотрели.", 3: "это is neuter → -ло: было.",
  4: "он → был.", 5: "она → была.", 6: "они → -ли: жили.", 7: "Анна is a woman → -ла: говорила.",
  8: "Иван is a man → -л: знал.", 9: "дети is plural → -ли: играли.", 11: "Irregular: идти → шёл, шла, шли. Она → шла.",
  13: "Irregular: мочь → мог, могла. Она → могла.", 19: "Time word + я + был + где: “Yesterday I was at the theatre.”"
});

EXPLAIN("a2-future", {
  0: "Imperfective future = буду + infinitive: буду читать.", 1: "ты → будешь + infinitive: будешь работать.",
  2: "прочитать is perfective → just conjugate it: прочитаю.", 3: "сделать is perfective → сделаем.", 4: "написать (pf.) → он напишет.",
  5: "позвонить (pf.) → она позвонит.", 6: "быть: я буду.", 7: "быть: они будут.", 8: "быть: мы будем.", 9: "быть: вы будете.",
  10: "я → буду.", 11: "они → будут.", 13: "позвонить is perfective → ты позвонишь (no будешь).", 14: "купить (pf.) → мы купим.",
  15: "сказать (pf.) → я скажу (з → ж).", 16: "прийти (pf.) → он придёт.", 17: "увидеть (pf.) → мы увидим.",
  19: "Завтра + я + буду + смотреть + фильм."
});

EXPLAIN("a2-dative", {
  0: "звонить кому? → dative; feminine -а → -е: маме.", 1: "писать кому? → masculine -у: брату.", 2: "помогать кому? → другу.",
  3: "давать кому? → feminine -е: сестре.", 4: "к + dative: врачу.", 5: "Age uses the dative: мне 20 лет.",
  6: "Feelings/states use the dative: ему холодно.", 7: "нравиться: the person who likes is in the dative → ей.", 8: "нам нравится.",
  9: "надо + dative: тебе надо.", 10: "по + dative: по парку.", 11: "к + dative; -а → -е: к бабушке.",
  13: "For whom? → dative; папа declines like a feminine noun: папе.", 15: "Age → dative: сколько тебе лет.",
  16: "нравиться → dative: ей.", 17: "позвонить кому? → мне.", 18: "рассказывать кому? → soft masculine -ю: учителю."
});

EXPLAIN("a2-instrumental", {
  0: "A tool → instrumental; -а → -ой: ручкой.", 1: "с = with → instrumental; neuter -о → -ом: молоком.", 2: "с + instrumental: другом.",
  3: "работать кем? → врачом.", 4: "быть кем? (future/infinitive) → soft -ем: учителем.", 5: "интересоваться чем? → музыкой.",
  6: "с + instrumental: мамой.", 7: "с + instrumental: сахаром.", 8: "заниматься чем? → спортом.", 9: "гордиться кем? → сестрой.",
  10: "под (location) + instrumental: столом.", 11: "перед + instrumental: домом.", 12: "A tool → ложкой.",
  13: "с + ты → с тобой.", 14: "с + я → со мной.", 16: "с + она → с ней.", 17: "с + мы → с нами.", 18: "стать кем? → инженером."
});

EXPLAIN("a2-motion", {
  2: "Now + one direction + by car → ехать: едешь.", 3: "Often (habit) + on foot → ходить: хожу.", 10: "Now, one direction, on foot → идём.",
  11: "One direction by transport → они едут.", 12: "Going home now → идёшь.", 13: "Trip by transport, one direction → едете.",
  14: "Every day (habit) → ходит.", 15: "Every weekend, round trips by car → ездим.", 17: "In the process of going → шла (идти, past, feminine).",
  18: "Ability → плавать (multidirectional): плавает.", 19: "Habit → бегать: бегаем."
});

EXPLAIN("a2-adjectives", {
  0: "машина is feminine → -ая: новая.", 1: "окно is neuter → -ое: новое.", 2: "Plural → -ые: новые.", 3: "Masculine, stressed ending → большой.",
  4: "Feminine → большая.", 5: "Neuter → большое.", 6: "погода is feminine → хорошая.", 7: "день is masculine → хороший (after ш: -ий).",
  9: "язык is masculine → русский.", 10: "Plural, after к → -ие: русские.", 11: "море is neuter; soft adjective → синее.",
  12: "Feminine; soft adjective → синяя.", 13: "Masculine, stressed ending → молодой.", 14: "девушка is feminine → красивая.",
  15: "Plural → старые.", 16: "фильм is masculine → интересный.", 17: "день is masculine; soft adjective → летний.", 19: "слово is neuter; soft adjective → последнее."
});

EXPLAIN("a2-adverbs", {
  0: "Describes the verb (how?) → adverb хорошо.", 1: "Describes the noun книга (f) → хорошая.", 2: "How does she sing? → adverb красиво.",
  3: "голос is a masculine noun → красивый.", 5: "день is a masculine noun → холодный.", 6: "How does he run? → быстро.",
  7: "поезд is a masculine noun → быстрый.", 8: "How? → adverb медленно.", 9: "A state with мне → adverb интересно.",
  10: "фильм (m) → интересный.", 11: "How did we spend time? → весело.", 12: "State of the room → тепло.", 13: "идея is feminine → плохая.",
  14: "How? → громкий → громко.", 15: "How? → правильно.", 16: "How? → быстро.", 17: "A state → тихо.", 18: "задача is a feminine noun → трудная.",
  19: "мне + state → трудно."
});

EXPLAIN("a2-want-can", {
  0: "хотеть: я хочу.", 1: "ты хочешь.", 2: "он хочет.", 3: "Plural forms change: мы хотим.", 4: "вы хотите.", 5: "они хотят.",
  6: "мочь: я могу.", 7: "ты можешь (г → ж).", 8: "она может.", 9: "мы можем.", 10: "вы можете.", 11: "они могут (back to г).",
  12: "Asking permission → можно.", 13: "Not allowed → нельзя.", 15: "Not possible today (not a skill) → могу.", 16: "ты → хочешь.",
  17: "мы → хотим (never «хочем»).", 18: "Plural past of смочь → смогли.", 19: "Past: я (man) хотел."
});

EXPLAIN("a2-study-verbs", {
  0: "To be a student somewhere → учиться: учусь.", 1: "To memorise → учить: учу слова.", 2: "To study a subject → изучать историю.",
  3: "Doing homework/studying in a place → заниматься.", 4: "She teaches as a job → преподаёт.", 5: "Being a pupil → учится.",
  6: "Learn by heart → учить.", 7: "Study a subject → изучают.", 8: "Do a sport → заниматься спортом.", 9: "Where do you study (be a student)? → учитесь.",
  10: "Gets good marks = studies well → учится.", 11: "Teaches as a job → преподаёт.", 12: "Teach someone to do something → учит.",
  13: "Learning a skill → учиться + infinitive: учусь играть.", 14: "я учусь.", 15: "они учатся.", 16: "ты изучаешь.", 17: "мы занимаемся.",
  18: "преподавать: она преподаёт.", 19: "я учу."
});

EXPLAIN("a2-ova-verbs", {
  0: "-ова- → -у-: рисовать → я рисую.", 1: "ты рисуешь (-у- + -ешь).", 2: "они рисуют.", 3: "-ева- → -у-: я танцую.", 4: "мы танцуем.",
  5: "она танцует.", 6: "я фотографирую.", 7: "они фотографируют.", 8: "я советую.", 9: "ты советуешь.", 10: "мы путешествуем.",
  11: "он путешествует.", 12: "Reflexive: я интересуюсь (-ся → -сь after a vowel).", 13: "ты интересуешься.", 14: "я участвую.",
  15: "я чувствую.", 16: "мы организуем.", 17: "я рекомендую.", 18: "любить: extra -л- in the я-form → люблю.", 19: "они любят (no -л-)."
});

EXPLAIN("a2-prep-adjectives", {
  0: "город is masculine; prepositional → -ом: большом.", 1: "дом (m) → новом.", 2: "квартира (f) → -ой: красивой.",
  3: "страница (f), soft adjective → -ей: последней.", 4: "море (n), soft adjective → -ем: синем.", 5: "брат (m) → о моём.",
  6: "сестра (f) → о моей.", 7: "город (m) → в нашем.", 8: "комната (f) → в вашей.", 9: "дом (m) → в этом.", 10: "школа (f) → в этой.",
  11: "Plural → -ых: о новых.", 12: "Plural → -ых: в старых.", 13: "ты → о тебе.", 14: "он → о нём.", 15: "я → обо мне.",
  16: "она → о ней.", 17: "мы → о нас.", 18: "вы → о вас.", 19: "они → о них."
});

EXPLAIN("a2-gde-kuda", {
  0: "живёшь = location → где.", 1: "идёшь = movement → куда.", 2: "Из Казахстана = origin → откуда.", 3: "идти куда? → в + accusative: в школу.",
  4: "Location → в + prepositional: в школе.", 5: "Direction → на работу.", 6: "Location → на работе.", 7: "Direction “home” → домой.",
  8: "Location “at home” → дома.", 9: "Direction → в Москву.", 10: "Location → в Москве.", 11: "Put where to? → на стол (accusative).",
  12: "Lies where? → на столе (prepositional).", 13: "Direction “here” → сюда.", 14: "Location “here” → здесь.", 15: "Direction to an event → на концерт.",
  16: "Куда? → accusative: в парк (no change for masculine things).", 17: "Где? → prepositional: в парке.", 18: "Куда? → в Россию (-я → -ю).",
  19: "Где? → в России (-ия → -ии)."
});

EXPLAIN("a2-whose", {
  0: "книга is feminine → чья.", 1: "дом is masculine → чей.", 2: "окно is neuter → чьё.", 3: "ключи is plural → чьи.", 4: "словарь (m) → чей.",
  5: "машина (f) → чья.", 6: "письмо (n) → чьё.", 7: "дети (pl) → чьи.", 8: "Owner in the genitive: Анна → Анны.", 9: "папа → папы (-а → -ы).",
  10: "брат → брата.", 11: "сестра → сестры.", 12: "Иван → Ивана.", 13: "After к → -и: бабушки.", 14: "мама → мамы.", 15: "директор → директора.",
  16: "сумка (f) → моя.", 17: "телефон (m) → мой.", 18: "брат (m) → мой.", 19: "очки (pl) → мои."
});

EXPLAIN("a2-short-forms", {
  0: "Антон (m) → занят.", 1: "Мама (f) → занята.", 3: "Анна (f) → свободна.", 4: "мы (pl) → должны.", 5: "он → должен.", 6: "она → должна.",
  7: "Маша is a woman → рада.", 8: "мы → рады.", 9: "Иван (m) → готов.", 10: "ужин (m) → готов.", 11: "место (n) → свободно.",
  12: "стол (m) → свободен.", 13: "студенты (pl) → должны.", 14: "Антон (m) → занят.", 15: "она → занята.", 16: "вы → always plural: должны.",
  17: "Анна (f) → рада.", 18: "Past: должен + был.", 19: "Future: должны + будем."
});

EXPLAIN("a2-like-love", {
  0: "город is singular → нравится.", 1: "цветы is plural → нравятся.", 2: "Strong feeling for a person → люблю.", 3: "The person who likes → dative: ему.",
  4: "Love doing something regularly → люблю + infinitive.", 5: "фильм (m), first impression in the past → понравился.", 6: "книга (f) → понравилась.",
  7: "кофе is masculine singular → нравится.", 8: "они → любят.", 9: "Infinitive after нравится → singular: нам нравится гулять.",
  10: "Москва (singular) → нравится.", 11: "я → люблю.", 12: "я → мне.", 13: "она → ей.", 14: "мы → нам.", 15: "ты → тебе.",
  16: "она → любит.", 17: "мы → любим.", 18: "песни (pl) → нравятся.", 19: "Infinitive → singular: нравится."
});

EXPLAIN("a2-dative-verbs", {
  0: "помогать кому? → брату.", 1: "звонить кому? → маме.", 2: "советовать кому? → другу.", 3: "отвечать кому? → soft -ю: преподавателю.",
  4: "мешать кому? → папе.", 5: "показывать кому? → мне.", 6: "дарить кому? → бабушке.", 7: "обещать кому? → сестре.", 8: "отвечать кому? → ему.",
  9: "давать кому? → тебе.", 10: "по + dative: по городу.", 11: "по + dative: по телевизору.", 13: "по телефону = by phone.",
  14: "по + dative; -а → -е: по улице.", 15: "скучать по кому? → маме.", 17: "экзамен по + dative; -ия → -ии: истории.",
  18: "звонить кому? → другу.", 19: "помогать кому? → маме."
});

EXPLAIN("b1-aspect", {
  6: "«Всегда» → habit → imperfective: делаю.", 12: "«Каждое лето» → repetition → imperfective.", 15: "Two completed actions in sequence → perfective: открыл."
});

EXPLAIN("b1-imperative", {
  0: "они читают → stem чита- (vowel) + й → читай.", 1: "Add -те for вы: читайте.", 2: "говорят → stem говор- + и → говори.",
  3: "говорите (+ -те).", 4: "пишут → пиш- + и → пиши.", 5: "скажут → скаж- + и → скажи.", 6: "сидят → сид- + и → сиди.",
  7: "смотрят → смотр- + и → смотрите.", 8: "Irregular: дать → дай.", 9: "давай = “let’s”.", 10: "Irregular: есть → ешь.",
  11: "Irregular: пить → пей.", 13: "идут → ид- + и → иди.", 14: "помогут → помог- + и → помоги.", 15: "позвонят → позвон- + ите → позвоните.",
  16: "занимаются → занима- + й + ся → занимайся.", 17: "откроют → откро- + й → открой.", 18: "купят → куп- + и → купи.",
  19: "готовят: stress on the stem → -ь: готовь."
});

EXPLAIN("b1-comparative", {
  0: "Irregular: большой → больше.", 1: "Irregular: маленький → меньше.", 2: "Irregular: хороший → лучше.", 3: "Irregular: плохой → хуже.",
  4: "дорогой → дороже (г → ж).", 5: "дешёвый → дешевле.", 6: "высокий → выше.", 7: "молодой → моложе (or младше for age).",
  8: "For age: старый → старше.", 9: "Regular: быстрый → быстрее.", 10: "Regular: интересный → интереснее.", 11: "тёплый → теплее.",
  12: "лёгкий → легче (г → ч).", 13: "простой → проще.", 14: "громкий → громче.", 15: "близкий → ближе.", 16: "далёкий → дальше.",
  17: "Comparisons use чем: больше, чем…"
});

EXPLAIN("b1-prefixed-motion", {
  0: "в- = into → вошёл.", 1: "вы- = out of (из дома) → вышла.", 2: "при- = arrive (home) → придёшь.", 3: "у- = leave, he’s not here → ушёл.",
  4: "пере- = across (через улицу) → перешли.", 5: "под- + к = approach → подошёл.", 6: "от- = move away from → отойдите.",
  7: "до- + до = reach → дошли.", 11: "при- = arrive (by transport) → приехала.", 13: "вы- = out of (из гаража) → выехала.",
  14: "вы- = step out for a moment → выйду.", 15: "вы- = depart by plane (из Москвы) → вылетел.", 16: "в- = fly into → влетела.",
  17: "при- = arrive by plane → прилетели.", 18: "под- + к = come up to → подошёл.", 19: "у- = leave → не уходи."
});

EXPLAIN("b1-kotoryj", {
  0: "друг (m) is the subject of “lives” → nominative: который.", 2: "книга (f); говорить о чём? → prepositional: о которой.",
  3: "дом (m); жить в чём? → в котором.", 4: "люди (pl), subject → которые.", 6: "город (m); из чего? → genitive: из которого.",
  8: "фильм (m), inanimate object → accusative = nominative: который.", 9: "подруга (f); с кем? → instrumental: с которой.",
  10: "дети (pl); купил кому? → dative: которым.", 11: "учитель (m), animate object → которого.", 12: "письмо (n), subject → которое.",
  14: "друзья (pl); без кого? → genitive: без которых.", 15: "женщина (f); у кого? → genitive: у которой.",
  16: "проблема (f); думать о чём? → о которой.", 17: "парк (m); гулять по чему? → dative: по которому.", 18: "музей (m); быть где? → в котором.",
  19: "слова (pl), inanimate object → которые."
});

EXPLAIN("b1-conditional", {
  0: "Unreal condition → бы + past: купил бы.", 1: "Unreal: я бы + past → сказал.", 2: "бы + past = “would”: я бы выпил.",
  5: "Different subjects → чтобы + past: стал.", 7: "если бы + past: вышел.", 8: "“I wouldn’t go” → я бы не пошёл.",
  9: "Хорошо бы + infinitive: поехать.", 10: "Request to another person → чтобы + past: позвонил.", 11: "если бы + past: болела.",
  12: "бы + past: поехал.", 14: "Не могли бы вы + infinitive.", 15: "Я бы хотел + infinitive.", 16: "Reported request → чтобы + past: прочитали.",
  17: "Что бы ты + past: сделал.", 18: "Result of an unreal condition → пошли бы."
});

EXPLAIN("b2-participles", {
  0: "Active present (который гуляет) → -ющ-: гуляющий.", 1: "Active past (которая звонила) → -вш-: звонившая.",
  2: "Passive past (написали) → -нн-, neuter: написанное.", 3: "Passive past (построили) → построенный.", 4: "Passive present (решают) → -ем-: решаемая.",
  5: "Active present (живут) → -ущ-: живущие.", 7: "Short passive, feminine: сделана.", 8: "Short passive, masculine: открыт.",
  9: "Short passive, plural: проданы.", 10: "Active past (сдали) → сдавшие.", 11: "Passive present (любят) → любимый.",
  12: "Active present (преподаёт) → преподающий.", 13: "Passive past (обсудили) → обсуждённый.", 14: "основать → основанный (passive past).",
  15: "сидеть → сидящий (active present).", 16: "читать → читавшая (active past, feminine).", 17: "статья (f) → написана.", 18: "двери (pl) → закрыты."
  , 19: "знать → знающий (active present)."
});

EXPLAIN("b2-gerunds", {
  0: "At the same time → imperfective: читая.", 1: "Before the main action → perfective: прочитав.", 2: "Arrived first, then called → придя.",
  3: "Singing while walking → напевая.", 4: "Arrived first → приехав.", 5: "While walking → идя.", 6: "“Without thinking” → не думая.",
  7: "Finished first → закончив.", 8: "While watching → смотря.", 9: "Noticed first → заметив.", 10: "Same time → читая.", 11: "Before → прочитав.",
  12: "Same time → говоря.", 13: "Before → сказав.", 14: "Same time → сидя.", 15: "Before → сделав.", 16: "Same time; reflexive → улыбаясь.",
  17: "Before; reflexive perfective → вернувшись.", 18: "Same time → слушая.", 19: "Before → решив."
});

EXPLAIN("b2-government", {
  0: "благодарить кого? → accusative: вас.", 1: "благодарен кому? → dative: вам.", 2: "интересоваться чем? → instrumental.",
  3: "гордиться кем? → instrumental: тобой.", 5: "скучать по кому? → dative: по тебе.", 6: "заботиться о ком? → prepositional: о детях.",
  7: "верить кому? → dative: тебе.", 8: "объяснить кому? → dative plural: студентам.", 10: "поздравлять с чем? → instrumental: с днём рождения.",
  12: "заниматься чем? → плаванием.", 13: "согласен с кем? → instrumental: с тобой.", 14: "надеяться на что? → accusative: помощь.",
  15: "руководить чем? → instrumental: компанией.", 16: "удивлён чем? → instrumental: результатом.", 17: "зависеть от чего? → genitive: погоды.",
  18: "отказаться от чего? → genitive: предложения.", 19: "привыкнуть к чему? → dative: холоду."
});

EXPLAIN("b2-numerals", {
  0: "1 → nominative singular.", 1: "2 → genitive singular: книги.", 2: "5 → genitive plural: книг.", 3: "21 ends in 1 → год.",
  4: "22 ends in 2 → года.", 5: "25 ends in 5 → лет.", 7: "3 → genitive singular: студента.", 8: "2 → genitive singular: девушки.",
  9: "две + genitive singular: сестры.", 12: "много + genitive plural: людей.", 14: "Collective number for people: трое.",
  15: "с + instrumental: двумя.", 16: "около + genitive: пяти.", 17: "тысяча + genitive plural: рублей.", 18: "полтора + genitive singular: часа.",
  19: "без + genitive: без пяти."
});

EXPLAIN("b2-impersonal", {
  0: "State → dative: мне холодно.", 1: "надо + dative: ему.", 3: "Nature verbs → 3rd person singular: темнеет.", 4: "не спится + dative: мне.",
  5: "Forbidden → нельзя.", 6: "снег (m) → шёл.", 7: "Impersonal past → neuter: стало.", 8: "Пора = it’s time.", 9: "Age → dative: вам.",
  10: "нужна + dative: мне.", 11: "The thing needed is the subject → nominative: словарь.", 12: "нужно + infinitive or noun in nominative: время.",
  13: "Age with исполниться → neuter: исполнилось.", 14: "Impersonal past → neuter: пришлось.", 15: "везти (be lucky) → 3rd person singular: везёт.",
  16: "Impersonal past → было.", 17: "хочется + dative: мне.", 18: "туфли (pl) → нравятся.", 19: "Меня зовут = my name is (они-form)."
});

EXPLAIN("a2-connectors", {
  1: "Contrast with an unexpected result → но.", 2: "Choice → или.", 6: "Purpose → чтобы + infinitive.", 7: "Reported fact → что.",
  8: "Condition → если.", 9: "At the same time → пока.", 10: "Concession → хотя (although).", 12: "First step → сначала.",
  13: "At last → наконец.", 14: "“Me too” → тоже.", 15: "More → ещё.", 16: "Only → только.", 17: "Always → всегда.", 19: "Not yet → ещё не."
});

EXPLAIN("b2-motion-advanced", {
  1: "One completed arrival yesterday → perfective: пришёл.", 2: "Future arrival → perfective future: приеду.",
  4: "They came and are still here → perfective past: пришли.", 6: "Round trip → с- + ездить: съездил.",
  11: "Brought by transport → привёз.", 18: "Switch to a new job → перейти: перешёл."
});

EXPLAIN("c1-register", {
  0: "Formal letters open with Уважаемый + name and patronymic.", 1: "The standard formal closing is «С уважением,».", 2: "приобрести is the bookish/official verb for “buy”.",
  3: "сообщить = to inform (formal); ляпнуть/брякнуть are slang.", 4: "в настоящее время is the official phrase for “now”.", 5: "в связи с = “due to” in official style.",
  6: "жутко is colloquial; весьма and чрезвычайно are bookish.", 7: "приступить к работе = to start work (formal).", 8: "осведомиться = to enquire (formal).",
  9: "Business style uses «Просим Вас направить…».", 10: "Official term: жилое помещение.", 11: "Official term: денежные средства.", 12: "Official term: трудовая деятельность.",
  13: "поскольку = since/because (formal).", 14: "необходимо = it is necessary (formal).", 15: "малыш is neutral and friendly; the others are official or ironic.",
  16: "Scientific style: продемонстрировать.", 17: "Formal: допустить ошибку.", 18: "Polite address to a stranger: «Извините, пожалуйста…».", 19: "в итоге = in the end (neutral/formal)."
});

EXPLAIN("c1-word-formation", {
  0: "Verb stem + -тель = person who does it: учитель.", 1: "писа- + -тель → писатель.", 2: "чита- + -тель → читатель.", 3: "строи- + -тель → строитель.",
  4: "Adjective + -ота → quality: красота.", 5: "добр- + -ота → доброта.", 6: "быстр- + -ота → быстрота.", 7: "свободный → свобода (the noun is the root).",
  8: "сильный → сила (the noun is the root).", 9: "молод- + -ость → молодость.", 10: "смел- + -ость → смелость.", 11: "-ун = person with a habit: бегун.",
  12: "Москва → москвич (-ич).", 13: "Казахстан → казахстанец (-ец).", 14: "Петербург → петербуржец (г → ж + -ец).", 15: "Diminutive -ик: домик.",
  16: "Diminutive -к- with г → ж: книжка.", 17: "Diminutive -ик: столик.", 18: "Diminutive -к- with к → ч: ручка.", 19: "Action noun -ние: чтение."
});

EXPLAIN("c1-collocations", {
  0: "Fixed pair: принять решение.", 1: "Fixed pair: задать вопрос.", 2: "Fixed pair: обратить внимание.", 3: "Fixed pair: играть роль.",
  4: "сдать экзамен = pass the exam.", 5: "Fixed pair: допустить ошибку.", 6: "Fixed pair: принять участие.", 7: "Fixed pair: произвести впечатление.",
  8: "Fixed pair: оказать помощь.", 9: "Fixed pair: высказать мнение.", 10: "Fixed pair: сделать шаг.", 11: "Fixed pair: сделать комплимент.",
  12: "Fixed pair: сделать доклад.", 13: "Fixed pair: оказать влияние.", 14: "Fixed pair: поставить цель.", 15: "Fixed pair: сделать выводы.",
  16: "Fixed pair: принять меры.", 17: "питать надежду = to cherish hope.", 18: "крепкий чай = strong tea.", 19: "проливной дождь = pouring rain."
});

EXPLAIN("c2-paronyms", {
  2: "желанный = welcome, wished-for (person).", 3: "желаемый = desired (outcome).", 4: "гуманный = humane, kind.", 5: "гуманитарная помощь = humanitarian aid.",
  6: "праздничный = festive.", 7: "праздный = idle.", 8: "экономная = thrifty (a person).", 9: "экономический = of the economy.", 10: "экономичный = fuel-efficient.",
  11: "абонемент = a pass or subscription card.", 12: "абонент = a subscriber, phone user.", 13: "художественный фильм = a feature film.",
  14: "предоставить = to give, provide.", 15: "представить себя = to introduce oneself.", 16: "дипломант = prize-winner.", 17: "дипломат = diplomat.",
  19: "оплатить что? — no preposition: оплатить проезд."
});

EXPLAIN("c2-synonyms", {
  0: "Directing the eyes = посмотреть на.", 1: "Perceiving someone = видеть.", 2: "The process of looking for = искать.", 3: "Telling a story = рассказывать.",
  4: "Having a conversation = разговаривать.", 5: "Studying a subject = изучать что.", 6: "Being a student somewhere = учиться где.", 7: "Memorising = учить.",
  8: "Having an opinion = думать.", 9: "Physical weight = тяжёлый.", 10: "Hard to do or say = трудный.", 11: "Standing upright = ставить.",
  12: "Lying flat / putting inside = класть.", 13: "Hanging = вешать.", 14: "Spending time on something = тратить.", 15: "Spending time doing something = проводить.",
  16: "Expensive = дорогой.", 17: "Valuable = ценный.", 18: "Cost → стоить; книга is singular → стоит.", 19: "Мне + нравится (singular, город)."
});

EXPLAIN("c2-particles", {
  0: "ведь = “after all, you know”.", 1: "ли = “whether” in indirect questions.", 4: "Questions about any time ever → -нибудь.", 5: "A specific but unknown place → -то.",
  6: "же adds insistence.", 7: "так и не = “never did in the end”.", 8: "Nobody → никто (one word).", 9: "There is nowhere to go → некуда (stressed не-).",
  10: "I won’t go anywhere → никуда + не.", 11: "ни разу = not even once.", 12: "как ни = however (hard).", 13: "куда ни = wherever.",
  15: "Fixed phrase: не кто иной, как = none other than.", 16: "-ка softens a request: дай-ка.", 17: "Ну что ж = well then.", 18: "пожалуй = perhaps, I suppose.",
  19: "Вот и он! = here he is!"
});

EXPLAIN("case-nom", {
  0: "Who reads? → the subject is in the nominative.", 3: "Names after Меня зовут → nominative.", 4: "After это → nominative.", 6: "Predicate noun in the present → nominative.",
  7: "Где? asks about the subject → nominative.", 8: "погода is the subject → nominative.", 9: "Subject of живут → nominative plural.", 10: "What stands? → subject → nominative.",
  11: "After это → nominative.", 12: "The thing you have → nominative: время.", 13: "Nominative plural after к → -и: книги.", 14: "Irregular plural: друзья.",
  15: "Stressed plural -а: дома.", 16: "Irregular plural: дети.", 17: "Nominative plural -ы: студенты.", 18: "Neuter -о → -а: места.", 19: "After ч → -и: врачи."
});

EXPLAIN("case-gen", {
  0: "нет + genitive; adjective -ого, noun -а: старшего брата.", 1: "“of” → genitive: моего отца (fleeting е).", 2: "из + genitive; -ия → -ии: России.",
  3: "A cup of… → genitive: горячего чая.", 4: "нет + genitive plural: новых студентов.", 5: "для + genitive: моей мамы.", 6: "после + genitive: урока.",
  7: "без + genitive: сахара.", 8: "у + genitive: моей сестры.", 9: "много + genitive plural: людей.", 11: "много + genitive plural -ов: парков.",
  12: "сколько + genitive plural, zero ending: подруг.", 13: "Dates → genitive: пятого мая.", 16: "около + genitive: нашего дома.", 17: "нет + genitive: денег.",
  19: "от + genitive: университета."
});

EXPLAIN("case-dat", {
  0: "звонить кому? → моей маме.", 1: "к + dative: хорошему другу.", 2: "писать кому? → моему старшему брату.", 3: "Age → dative: моему брату.",
  4: "помогать кому? → новой студентке.", 5: "дарить кому? → бабушке.", 6: "объяснять кому? → plural -ам: студентам.", 7: "по + dative: старому городу.",
  8: "скучать по кому? → родителям.", 10: "к + dative: врачу.", 11: "звонить кому? → твоим друзьям.", 12: "рад кому? → гостям.", 13: "State → dative: детям.",
  14: "дать кому? → ему.", 15: "Age → dative: вашей дочери.", 16: "благодарен кому? → вам.", 17: "верить кому? → этому человеку.", 18: "к + dative: к нам.",
  19: "позвонить кому? → директору."
});

EXPLAIN("case-acc", {
  0: "Direct object, feminine → -ую, -у: новую книгу.", 1: "Feminine object → мою сестру.", 4: "Animate masculine → like the genitive: этого человека.",
  5: "в + direction; inanimate masculine → no change.", 6: "Inanimate masculine object → no change.", 8: "Feminine object → нашу учительницу.",
  9: "Inanimate plural → like the nominative.", 10: "на + direction: работу.", 11: "Animate plural → like the genitive: гостей.", 12: "Feminine object → твою маму.",
  13: "Inanimate masculine → этот день.", 15: "спасибо за + accusative: помощь (feminine -ь, no change).", 16: "через + accusative: парк.",
  17: "через + time → accusative: неделю.", 18: "Accusative of он → его."
});

EXPLAIN("case-ins", {
  0: "Tool → instrumental: синей ручкой.", 1: "работать кем? → хорошим врачом.", 2: "с + instrumental: младшим братом.", 3: "с + instrumental: молоком.",
  4: "стать кем? → известной певицей.", 5: "с + instrumental plural: нашими соседями.", 6: "под (location) + instrumental: столом.",
  7: "за (location) + instrumental: нашим домом.", 8: "заниматься чем? → русским языком.", 9: "интересоваться чем? → историей.",
  11: "между + instrumental: банком.", 12: "с + instrumental plural: друзьями.", 14: "со + мной.", 15: "с + он → с ним.", 18: "был кем? → студентом."
});

EXPLAIN("case-pre", {
  0: "в + location; feminine → -ой, -е: маленькой квартире.", 1: "о + prepositional: большом городе.", 2: "о + prepositional: моём старом друге.",
  3: "на + location: письменном столе.", 4: "на + event: интересном концерте.", 5: "в + location: новой школе.", 6: "в + plural → -ах: горах.",
  7: "в + country: Казахстане.", 8: "в + institution: университете.", 10: "Months: в январе.", 11: "Transport: на поезде.", 13: "о + plural: твоих родителях.",
  14: "Before a consonant → о: о тебе.", 17: "почта takes на: на почте."
});

EXPLAIN("case-plural", {
  0: "Masculine hard → -ов: столов.", 1: "Ends in -й → -ев: музеев.", 2: "Soft -ь → -ей: учителей.", 3: "Feminine -а → zero ending: школ.",
  4: "Neuter -о → zero ending + fleeting о: окон.", 5: "Feminine -я → -ь: недель.", 6: "Feminine -ь → -ей: тетрадей.", 7: "-ие → -ий: зданий.",
  8: "Zero ending + fleeting ё: сестёр.", 9: "Zero ending + fleeting е: девушек.", 10: "человек → люди → людей.", 11: "ребёнок → дети → детей.",
  12: "друзья → друзей.", 13: "братья → братьев.", 14: "Zero ending + fleeting е: писем.", 15: "Ends in ж → -ей: ножей.", 16: "Dative plural → -ям: друзьям.",
  17: "Prepositional plural → -ях: детях.", 18: "Irregular instrumental: детьми."
});

EXPLAIN("case-adjectives", {
  0: "Prepositional feminine → -ей/-ой/-е: моей новой работе.", 1: "для + genitive masculine → -его/-ого/-а: нашего маленького сына.",
  2: "Dative masculine → этому человеку.", 3: "Prepositional masculine → этом красивом городе.", 4: "Accusative feminine → эту девушку.",
  5: "гордиться + instrumental; дочь → дочерью: своей дочерью.", 6: "у + genitive plural: моих родителей.", 7: "Animate plural accusative = genitive: старых друзей.",
  8: "с + instrumental plural: новыми соседями.", 9: "Dative masculine: моему старому другу.", 10: "нет + genitive feminine: горячей воды.",
  12: "Prepositional masculine; after ш → -ем: хорошем ресторане.", 13: "Inanimate masculine accusative = nominative.", 14: "помогать + dative feminine: младшей сестре.",
  15: "гордиться + instrumental: нашей командой.", 18: "5 + genitive plural: больших окон.", 19: "в + prepositional: нашем доме."
});
