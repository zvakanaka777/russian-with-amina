/* ===== New topics — A2 (Dec 2026) ===== */

/* ---------- Genitive plural ---------- */
topic({ id: "a2-gen-plural", level: "A2", icon: "🧮",
  title: { en: "Genitive plural: много книг, пять студентов", ru: "Родительный падеж множественного числа" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "After много, мало, несколько, сколько and numbers 5+ nouns take the genitive plural. Masculine: -ов / -ев (студентов, музеев), -ей after ж, ш, ч, щ, ь (врачей, рублей). Feminine -а and neuter -о: no ending (книг, мест). -ь → -ей (тетрадей), -ия → -ий (лекций).",
         ru: "После много, мало, несколько, сколько, 5+: родительный мн. ч. -ов/-ев, -ей, нулевое окончание (книг, мест)." },
  items: [
    EN(M("много ___ (студент)", ["студентов", "студента", "студенты"], "Masculine, hard consonant → -ов."), "many students"),
    EN(M("много ___ (книга)", ["книг", "книги", "книгов"], "Feminine -а → no ending: книг."), "many books"),
    EN(M("мало ___ (друг)", ["друзей", "другов", "друга"], "Irregular: друзья → друзей."), "few friends"),
    EN(M("несколько ___ (минута)", ["минут", "минуты", "минутов"], "Feminine -а → no ending."), "a few minutes"),
    EN(M("Сколько ___ в группе? (человек)", ["человек", "людей", "человеков"], "After сколько and numbers: человек (пять человек)."), "How many people are in the group?"),
    EN(M("На улице много ___ . (человек)", ["людей", "человек", "человеков"], "After много: людей."), "There are a lot of people in the street."),
    EN(M("пять ___ (врач)", ["врачей", "врачов", "врача"], "After ж, ш, ч, щ → -ей."), "five doctors"),
    EN(M("десять ___ (рубль)", ["рублей", "рублов", "рубля"], "Ending -ь → -ей."), "ten roubles"),
    EN(M("много ___ (место)", ["мест", "местов", "места"], "Neuter -о → no ending."), "a lot of places"),
    EN(M("несколько ___ (лекция)", ["лекций", "лекцией", "лекции"], "-ия → -ий."), "a few lectures"),
    EN(M("много ___ (тетрадь)", ["тетрадей", "тетрадь", "тетрадов"], "Feminine -ь → -ей."), "a lot of notebooks"),
    EN(M("шесть ___ (музей)", ["музеев", "музей", "музея"], "-й → -ев."), "six museums"),
    EN(M("много ___ (окно)", ["окон", "окнов", "окна"], "A vowel appears between two consonants: окно → окон."), "a lot of windows"),
    EN(M("мало ___ (девушка)", ["девушек", "девушков", "девушки"], "A vowel appears: девушка → девушек."), "few girls"),
    EN(M("У меня нет ___ . (деньги)", ["денег", "деньгов", "деньги"], "деньги (plural only) → денег."), "I don't have any money."),
    EN(I("много ___ (вопрос)", "вопросов", "Masculine → -ов."), "a lot of questions"),
    EN(I("пять ___ (неделя)", "недель", "Feminine -я → no ending: недель."), "five weeks"),
    EN(I("Сколько ___ ? (год)", "лет", "The genitive plural of год is лет."), "How many years?"),
    O("В нашей группе двенадцать студентов.", "There are twelve students in our group."),
    O("У меня много друзей.", "I have a lot of friends.")
  ]
});
theory("a2-gen-plural", [
  H("When do you need it?"),
  CHIPS(["много", "мало", "несколько", "сколько", "5, 6, 7 … 20", "нет (plural)"]),
  EX([["много книг", "a lot of books"], ["пять студентов", "five students"], ["Сколько человек?", "How many people?"]]),
  H("The endings — three groups"),
  TBL(["Singular ends in…", "Genitive plural", "Examples"], [
    ["hard consonant (m.)", "<b>-ов</b>", "студент → студент<b>ов</b>, вопрос → вопрос<b>ов</b>"],
    ["-й (m.)", "<b>-ев</b>", "музей → музе<b>ев</b>, трамвай → трамва<b>ев</b>"],
    ["ж, ш, ч, щ or -ь (m. & f.)", "<b>-ей</b>", "врач → врач<b>ей</b>, рубль → рубл<b>ей</b>, тетрадь → тетрад<b>ей</b>"],
    ["-а, -я (f.) and -о (n.)", "<b>no ending</b>", "книга → книг, неделя → недель, место → мест"],
    ["-ия, -ие", "<b>-ий</b>", "лекция → лекц<b>ий</b>, здание → здан<b>ий</b>"]
  ]),
  H("A vowel can appear"),
  P("When the «no ending» form would end in two consonants, Russian often adds <b>о</b> or <b>е</b> between them:"),
  EX([["окно → ок<b>о</b>н", "window"], ["девушка → девуш<b>е</b>к", "girl"], ["сестра → сест<b>ё</b>р", "sister"], ["ручка → руч<b>е</b>к", "pen"]]),
  WARN("Learn these by heart: человек → <b>человек</b> (after numbers) / <b>людей</b> (after много); год → <b>лет</b>; друг → <b>друзей</b>; деньги → <b>денег</b>; ребёнок → <b>детей</b>.")
]);

/* ---------- Time expressions ---------- */
topic({ id: "a2-time-expr", level: "A2", icon: "⏳",
  title: { en: "Time expressions: через, назад, за, на, до, после", ru: "Выражение времени: через, назад, за, на" },
  ins: { en: "Choose the correct word or form.", ru: "Выберите правильное слово или форму." },
  tip: { en: "через + accusative = in (from now): через неделю. accusative + назад = ago: неделю назад. за + accusative = it took: за час. на + accusative = for (a planned period): на неделю. до / после / во время + genitive = before / after / during.",
         ru: "через неделю, неделю назад, за час (сделал), на неделю (поехал), до / после / во время + родительный." },
  items: [
    EN(M("Я вернусь ___ неделю.", ["через", "назад", "за"], "In a week (from now) → через."), "I'll be back in a week."),
    EN(M("Он приехал два дня ___ .", ["назад", "через", "за"], "Ago → назад (after the time)."), "He arrived two days ago."),
    EN(M("Я прочитал книгу ___ два дня.", ["за", "на", "через"], "How long it took → за."), "I read the book in two days."),
    EN(M("Мы едем в Сочи ___ неделю.", ["на", "за", "через"], "A planned period (we will stay a week) → на."), "We're going to Sochi for a week."),
    EN(M("Я позвоню тебе ___ работы.", ["после", "через", "за"], "After → после + genitive."), "I'll call you after work."),
    EN(M("Выпей таблетку ___ еды.", ["до", "через", "назад"], "Before → до + genitive."), "Take the pill before meals."),
    EN(M("___ урока нельзя говорить по телефону.", ["Во время", "Через", "На"], "During → во время + genitive."), "You can't talk on the phone during the lesson."),
    EN(M("Поезд уходит ___ пять минут!", ["через", "за", "назад"], "In five minutes from now → через."), "The train leaves in five minutes!"),
    EN(M("Год ___ я жил в Казани.", ["назад", "через", "на"], "Ago → назад."), "A year ago I lived in Kazan."),
    EN(M("Он написал статью ___ один вечер.", ["за", "на", "через"], "It took one evening → за."), "He wrote the article in one evening."),
    EN(M("Можно взять книгу ___ три дня?", ["на", "за", "через"], "For a period (borrow for three days) → на."), "Can I borrow the book for three days?"),
    EN(M("После ___ мы гуляли. (обед)", ["обеда", "обед", "обеде"], "после + genitive."), "After lunch we went for a walk."),
    EN(M("До ___ осталось два дня. (экзамен)", ["экзамена", "экзамен", "экзамену"], "до + genitive."), "There are two days left before the exam."),
    EN(M("Через ___ начнётся фильм. (минута)", ["минуту", "минута", "минуты"], "через + accusative: минута → минуту."), "The film will start in a minute."),
    EN(M("How long did you live there? «Я жил в Москве ___ .»", ["год", "на год", "через год"], "How long something lasted → just the accusative, no preposition."), "I lived in Moscow for a year."),
    EN(I("Мы встретимся ___ час.", "через", "In an hour (from now) → через."), "We'll meet in an hour."),
    EN(I("Он уехал в Китай ___ месяц. (the plan: one month)", "на", "A planned period → на."), "He went to China for a month."),
    EN(I("Месяц ___ я начал учить русский.", "назад", "Ago → назад."), "A month ago I started learning Russian."),
    O("Я выучил эти слова за один день.", "I learned these words in one day."),
    O("Через неделю у меня отпуск.", "In a week I'm on holiday.")
  ]
});
theory("a2-time-expr", [
  H("The four little words that confuse everyone"),
  TBL(["Word", "Meaning", "Example"], [
    ["<b>через</b> + acc.", "in (from now)", "Я приду <b>через</b> час. — I'll come in an hour."],
    ["acc. + <b>назад</b>", "ago", "Он приехал час <b>назад</b>. — He came an hour ago."],
    ["<b>за</b> + acc.", "how long it TOOK", "Я сделал это <b>за</b> час. — I did it in an hour."],
    ["<b>на</b> + acc.", "for (a planned period)", "Я еду <b>на</b> неделю. — I'm going for a week."]
  ]),
  NOTE("How long something LASTED → no preposition at all: Я жил там <b>год</b>. Мы гуляли <b>два часа</b>."),
  H("Before, after, during + genitive"),
  EX([["до урока", "before the lesson"], ["после работы", "after work"], ["во время обеда", "during lunch"]]),
  H("Quick check"),
  FLOW(["future, from now? → через", "in the past? → … назад", "result, it took? → за", "the plan, to stay? → на"]),
  WARN("«For a week» has two translations! Я жил там <b>неделю</b> (it lasted a week). Я еду туда <b>на неделю</b> (I plan to stay a week).")
]);

/* ---------- Place prepositions ---------- */
topic({ id: "a2-place-preps", level: "A2", icon: "📍",
  title: { en: "Where is it? над, под, перед, за, между, около", ru: "Где? над, под, перед, за, между, около" },
  ins: { en: "Choose the correct word or form.", ru: "Выберите правильное слово или форму." },
  tip: { en: "With the instrumental: над (above), под (under), перед (in front of), за (behind), между (between), рядом с (next to). With the genitive: около (near), напротив (opposite), у (by, at), справа от / слева от (to the right / left of).",
         ru: "Творительный: над, под, перед, за, между, рядом с. Родительный: около, напротив, у, справа от, слева от." },
  items: [
    EN(M("Лампа ___ столом.", ["над", "под", "за"], "Above → над."), "The lamp is above the table."),
    EN(M("Кошка спит ___ кроватью.", ["под", "над", "перед"], "Under → под."), "The cat is sleeping under the bed."),
    EN(M("Машина стоит ___ домом.", ["перед", "за", "под"], "In front of → перед."), "The car is in front of the house."),
    EN(M("Сад находится ___ домом. (behind)", ["за", "перед", "над"], "Behind → за."), "The garden is behind the house."),
    EN(M("Аптека ___ банком и почтой.", ["между", "около", "напротив"], "Between two things → между."), "The pharmacy is between the bank and the post office."),
    EN(M("Я сижу рядом ___ Анной.", ["с", "у", "около"], "Next to → рядом с."), "I'm sitting next to Anna."),
    EN(M("Мы живём около ___ . (парк)", ["парка", "парком", "парке"], "около + genitive."), "We live near the park."),
    EN(M("Кафе напротив ___ . (театр)", ["театра", "театром", "театре"], "напротив + genitive."), "The café is opposite the theatre."),
    EN(M("Над ___ висит картина. (диван)", ["диваном", "дивана", "диване"], "над + instrumental."), "A picture hangs above the sofa."),
    EN(M("Под ___ лежат книги. (стол)", ["столом", "стола", "столе"], "под + instrumental."), "There are books under the table."),
    EN(M("Магазин между ___ и аптекой. (школа)", ["школой", "школы", "школе"], "между + instrumental."), "The shop is between the school and the pharmacy."),
    EN(M("Остановка у ___ . (вход)", ["входа", "входом", "входе"], "у + genitive."), "The stop is by the entrance."),
    EN(M("Метро справа от ___ . (гостиница)", ["гостиницы", "гостиницей", "гостинице"], "справа от + genitive."), "The metro is to the right of the hotel."),
    EN(M("Я жду тебя перед ___ . (кинотеатр)", ["кинотеатром", "кинотеатра", "кинотеатре"], "перед + instrumental."), "I'm waiting for you in front of the cinema."),
    EN(M("За ___ есть лес. (город)", ["городом", "города", "городе"], "за (behind, beyond) + instrumental."), "There is a forest outside the city."),
    EN(I("Самолёт летит над ___ . (море)", "морем", "над + instrumental: море → морем."), "The plane is flying over the sea."),
    EN(I("Банк напротив ___ . (почта)", "почты", "напротив + genitive: почта → почты."), "The bank is opposite the post office."),
    EN(I("Мы стоим рядом с ___ . (машина)", "машиной", "рядом с + instrumental."), "We're standing next to the car."),
    O("Наша школа находится рядом с парком.", "Our school is next to the park."),
    O("Ключи лежат под книгой.", "The keys are under the book.")
  ]
});
theory("a2-place-preps", [
  H("Picture it"),
  CARDS([
    ["над ⬆", "above: Лампа <b>над</b> столом."],
    ["под ⬇", "under: Кошка <b>под</b> столом."],
    ["перед", "in front of: Машина <b>перед</b> домом."],
    ["за", "behind: Сад <b>за</b> домом."],
    ["между", "between: <b>между</b> банком и почтой"],
    ["рядом с", "next to: <b>рядом с</b> Анной"]
  ]),
  NOTE("All six above take the <b>instrumental</b>: стол<b>ом</b>, дом<b>ом</b>, Анн<b>ой</b>, почт<b>ой</b>."),
  H("These take the genitive"),
  TBL(["Word", "Meaning", "Example"], [
    ["около", "near", "около парк<b>а</b>"],
    ["напротив", "opposite", "напротив театр<b>а</b>"],
    ["у", "by, at", "у вход<b>а</b>, у окн<b>а</b>"],
    ["справа от / слева от", "to the right / left of", "справа от гостиниц<b>ы</b>"]
  ]),
  WARN("Don't mix them up: рядом <b>с</b> парком (instrumental) but около парк<b>а</b> (genitive). Both mean «near».")
]);

/* ---------- Position verbs ---------- */
topic({ id: "a2-position-verbs", level: "A2", icon: "🛋️",
  title: { en: "Стоять / ставить, лежать / класть, висеть / вешать", ru: "Стоять, лежать, висеть и ставить, класть, вешать" },
  ins: { en: "Choose the correct verb or form.", ru: "Выберите правильный глагол или форму." },
  tip: { en: "Where is it? (position) — стоять (upright), лежать (flat), висеть (hanging) + где + prepositional. Where do you put it? (action) — ставить / поставить, класть / положить, вешать / повесить + куда + accusative.",
         ru: "Где? стоять, лежать, висеть + предложный. Куда? ставить/поставить, класть/положить, вешать/повесить + винительный." },
  items: [
    EN(M("Книга ___ на столе.", ["лежит", "стоит", "висит"], "A book lying flat → лежит."), "The book is lying on the table."),
    EN(M("Ваза ___ на столе.", ["стоит", "лежит", "висит"], "Upright → стоит."), "The vase is on the table."),
    EN(M("Картина ___ на стене.", ["висит", "стоит", "лежит"], "Hanging → висит."), "The picture is hanging on the wall."),
    EN(M("Я ___ книгу на стол.", ["положил", "поставил", "повесил"], "Put something flat → положить."), "I put the book on the table."),
    EN(M("Она ___ вазу на окно.", ["поставила", "положила", "повесила"], "Put something upright → поставить."), "She put the vase on the windowsill."),
    EN(M("Он ___ куртку в шкаф.", ["повесил", "положил", "поставил"], "Clothes on a hanger → повесить."), "He hung his jacket in the wardrobe."),
    EN(M("Где ___ мой телефон? — На диване.", ["лежит", "стоит"], "A phone lies flat."), "Where is my phone? — On the sofa."),
    EN(M("Бутылка воды ___ в холодильнике.", ["стоит", "лежит", "висит"], "Upright → стоит."), "There is a bottle of water in the fridge."),
    EN(M("Куда ты ___ ключи?", ["положил", "лежал", "поставил"], "Куда? → action: положить."), "Where did you put the keys?"),
    EN(M("Машина ___ около дома.", ["стоит", "лежит"], "In Russian cars «stand»."), "The car is parked near the house."),
    EN(M("Положи книгу ___ .", ["на стол", "на столе"], "Куда? → accusative."), "Put the book on the table."),
    EN(M("Книга лежит ___ .", ["на столе", "на стол"], "Где? → prepositional."), "The book is on the table."),
    EN(M("Не ___ сумку на пол!", ["ставь", "поставь", "стоишь"], "Negative imperative → imperfective: не ставь."), "Don't put your bag on the floor!"),
    EN(M("Тарелки ___ на столе.", ["стоят", "лежат"], "Plates and cups «stand» in Russian."), "The plates are on the table."),
    EN(M("Пальто ___ в шкафу.", ["висит", "лежит", "стоит"], "On a hanger → висит."), "The coat is hanging in the wardrobe."),
    EN(I("Я ___ чашку на стол. (поставить, past, я — female)", "поставила", "поставить → поставила."), "I put the cup on the table."),
    EN(I("Где деньги? — Они ___ в сумке. (лежать)", "лежат", "они лежат."), "Where's the money? — It's in the bag."),
    EN(I("___ картину сюда! (повесить, imperative, ты)", "Повесь", "повесить → повесь."), "Hang the picture here!"),
    O("Я положил документы в сумку.", "I put the documents in the bag."),
    O("На стене висит карта мира.", "A world map is hanging on the wall.")
  ]
});
theory("a2-position-verbs", [
  H("Where is it? → Where do you put it?"),
  TBL(["Position (где?)", "Action (куда?)", "Picture"], [
    ["<b>стоять</b> — стоит", "<b>ставить</b> / <b>поставить</b>", "upright: ваза, бутылка, чашка, шкаф, машина"],
    ["<b>лежать</b> — лежит", "<b>класть</b> / <b>положить</b>", "flat: книга, телефон, ключи, деньги"],
    ["<b>висеть</b> — висит", "<b>вешать</b> / <b>повесить</b>", "hanging: картина, пальто, лампа"]
  ]),
  H("Где + prepositional, куда + accusative"),
  EX([["Книга <b>лежит на столе</b>.", "The book is on the table. (где?)"], ["Я <b>положил</b> книгу <b>на стол</b>.", "I put the book on the table. (куда?)"], ["Пальто <b>висит в шкафу</b>.", "The coat is in the wardrobe."], ["Он <b>повесил</b> пальто <b>в шкаф</b>.", "He hung the coat in the wardrobe."]]),
  NOTE("Russians are very visual: a bottle <b>stands</b>, a phone <b>lies</b>, a car <b>stands</b> in the street, a coat <b>hangs</b>."),
  WARN("Класть has an unusual perfective: класть → <b>положить</b>. «Ложить» is a mistake — don't say it!")
]);

/* ---------- States ---------- */
topic({ id: "a2-states", level: "A2", icon: "🩺",
  title: { en: "Мне холодно. У меня болит голова.", ru: "Состояние: мне холодно, у меня болит" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "Feelings and states: person in the dative + word in -о: мне холодно, жарко, скучно, весело, плохо, интересно. In the past: мне было холодно; in the future: мне будет холодно. Pain: у меня болит голова (one), у меня болят ноги (more than one). Мне хочется = I feel like.",
         ru: "Кому? + холодно, скучно, плохо. Было / будет. У меня болит голова, болят ноги. Мне хочется." },
  items: [
    EN(M("___ холодно. (я)", ["Мне", "Я", "Меня"], "The person is in the dative."), "I'm cold."),
    EN(M("Тебе ___ ? Открыть окно?", ["жарко", "жаркий", "жара"], "State → word in -о."), "Are you hot? Shall I open the window?"),
    EN(M("На уроке ему было ___ .", ["скучно", "скучный", "скука"], "State → -о."), "He was bored in the lesson."),
    EN(M("У меня ___ голова.", ["болит", "болят", "болен"], "One thing hurts → болит."), "I have a headache."),
    EN(M("У меня ___ ноги.", ["болят", "болит"], "More than one → болят."), "My legs hurt."),
    EN(M("У ___ болит зуб. (он)", ["него", "его", "ему"], "у + него."), "He has a toothache."),
    EN(M("___ плохо, позовите врача! (она)", ["Ей", "Она", "Её"], "она → ей."), "She feels bad, call a doctor!"),
    EN(M("Нам было очень ___ на концерте.", ["весело", "весёлый"], "State → -о."), "We had a lot of fun at the concert."),
    EN(M("Мне ___ спать.", ["хочется", "хочу", "хотеть"], "«I feel like» = мне хочется."), "I feel sleepy."),
    EN(M("Вчера детям ___ интересно.", ["было", "был", "были"], "In the past it's always «было»."), "Yesterday the children were interested."),
    EN(M("Завтра будет ___ .", ["холодно", "холодный"], "Weather → -о."), "It will be cold tomorrow."),
    EN(M("Что у тебя ___ ?", ["болит", "болят", "больно"], "Question about pain: Что болит?"), "What hurts?"),
    EN(M("Мне ___ , я заболел.", ["плохо", "плохой"], "State → -о."), "I feel bad, I've fallen ill."),
    EN(M("У меня болит ___ .", ["живот", "живота", "животом"], "The thing that hurts is in the nominative."), "I have a stomach ache."),
    EN(M("Сестре ___ грустно.", ["было", "была"], "With these -о words the past is «было», even for a woman."), "My sister was sad."),
    EN(I("Мне ___ (cold) — дай, пожалуйста, свитер.", "холодно", "Мне холодно."), "I'm cold — give me a jumper, please."),
    EN(I("У меня ___ (hurt) спина.", "болит", "One thing → болит."), "My back hurts."),
    EN(I("___ было скучно. (мы)", "Нам", "мы → нам."), "We were bored."),
    O("Мне холодно, закрой окно.", "I'm cold, close the window."),
    O("У меня болит голова.", "I have a headache.")
  ]
});
theory("a2-states", [
  H("In Russian you don't «are cold» — it «is cold to you»"),
  FLOW(["who? (dative)", "(было / будет)", "word in -о"]),
  EX([["Мне холодно.", "I'm cold."], ["Тебе скучно?", "Are you bored?"], ["Ему было весело.", "He had fun."], ["Нам будет интересно.", "We'll find it interesting."]]),
  CHIPS(["холодно — cold", "жарко — hot", "тепло — warm", "скучно — bored", "весело — fun", "грустно — sad", "плохо — bad, unwell", "хорошо — good", "интересно — interesting", "страшно — scared", "стыдно — ashamed"]),
  WARN("In the past it's always <b>было</b>: Ей <b>было</b> холодно (not «была»)."),
  H("Pain: у меня болит"),
  TBL(["One thing", "More than one"], [["У меня <b>болит</b> голова.", "У меня <b>болят</b> ноги."], ["У него <b>болит</b> зуб.", "У неё <b>болят</b> глаза."]]),
  NOTE("«Мне хочется» = I feel like: Мне хочется спать. Мне хочется пить. It's softer than «я хочу»."),
  H("At the doctor's"),
  EX([["Что у вас болит?", "What hurts?"], ["У меня высокая температура.", "I have a high temperature."], ["Мне плохо.", "I feel unwell."]])
]);

/* ---------- Себя, сам, весь, каждый ---------- */
topic({ id: "a2-sebya-sam", level: "A2", icon: "🪞",
  title: { en: "Себя, сам, весь, каждый", ru: "Себя, сам, весь, каждый" },
  ins: { en: "Choose the correct word.", ru: "Выберите правильное слово." },
  tip: { en: "себя = oneself (refers back to the subject; it has no nominative): Он думает о себе. сам / сама / сами = by myself, personally: Я сам сделал. весь / вся / всё / все = all, the whole: весь день, вся семья, всё понятно, все студенты. каждый = every: каждый день.",
         ru: "себя — возвратное (о себе, с собой). сам — без помощи. весь — целый. каждый — любой из многих." },
  items: [
    EN(M("Он любит только ___ .", ["себя", "его", "сам"], "It refers back to the subject «он» → себя."), "He loves only himself."),
    EN(M("Я купил ___ новый телефон.", ["себе", "мне", "себя"], "For myself → себе (dative of себя)."), "I bought myself a new phone."),
    EN(M("Она всегда говорит о ___ .", ["себе", "ней", "себя"], "о + себе (prepositional)."), "She always talks about herself."),
    EN(M("Возьми зонт с ___ .", ["собой", "тобой", "себе"], "«Take with you» = с собой."), "Take an umbrella with you."),
    EN(M("Я ___ приготовил ужин.", ["сам", "себя", "сами"], "By myself → сам (masculine)."), "I cooked dinner myself."),
    EN(M("Она ___ написала письмо.", ["сама", "сам", "себя"], "Feminine → сама."), "She wrote the letter herself."),
    EN(M("Дети ___ убрали комнату.", ["сами", "сам", "сама"], "Plural → сами."), "The children tidied the room themselves."),
    EN(M("Я работал ___ день.", ["весь", "всю", "всё"], "день (masc.) → весь день."), "I worked all day."),
    EN(M("___ семья была дома.", ["Вся", "Весь", "Все"], "семья (fem.) → вся."), "The whole family was at home."),
    EN(M("Я ___ понял!", ["всё", "весь", "все"], "Everything → всё."), "I understood everything!"),
    EN(M("___ студенты сдали экзамен.", ["Все", "Всё", "Весь"], "All (people, plural) → все."), "All the students passed the exam."),
    EN(M("Я читаю ___ день.", ["каждый", "каждую", "каждое"], "день (masc.) → каждый."), "I read every day."),
    EN(M("Мы ходим в бассейн ___ неделю.", ["каждую", "каждый", "каждая"], "неделя (fem., accusative) → каждую."), "We go to the pool every week."),
    EN(M("Он ___ утро пьёт кофе.", ["каждое", "каждый", "каждую"], "утро (neuter) → каждое."), "He drinks coffee every morning."),
    EN(M("Расскажи о ___ . (yourself)", ["себе", "тебе"], "The listener talks about themselves → о себе."), "Tell me about yourself."),
    EN(I("Посмотри на ___ в зеркало!", "себя", "на + себя (accusative)."), "Look at yourself in the mirror!"),
    EN(I("Мы ___ (ourselves) не знаем ответ.", "сами", "Plural → сами."), "We don't know the answer ourselves."),
    EN(I("Я ждал тебя ___ (all) вечер!", "весь", "вечер (masc.) → весь."), "I waited for you all evening!"),
    O("Он сам ремонтирует свою машину.", "He repairs his car himself."),
    O("Каждый день я учу новые слова.", "Every day I learn new words.")
  ]
});
theory("a2-sebya-sam", [
  H("Себя — «oneself»"),
  P("Use себя when the action goes back to the same person who does it. It has no nominative form and is the same for я, ты, он, мы…"),
  TBL(["Case", "Form", "Example"], [
    ["Gen. / Acc.", "<b>себя</b>", "Он любит <b>себя</b>. Посмотри на <b>себя</b>."],
    ["Dative / Prep.", "<b>себе</b>", "Я купил <b>себе</b> телефон. Расскажи о <b>себе</b>."],
    ["Instrumental", "<b>собой</b>", "Возьми зонт с <b>собой</b>."]
  ]),
  H("Сам — «by myself, personally»"),
  EX([["Я <b>сам</b> сделал. / Я <b>сама</b> сделала.", "I did it myself. (m. / f.)"], ["Мы <b>сами</b> знаем.", "We know ourselves."]]),
  H("Весь — «all, the whole»"),
  TBL(["masculine", "feminine", "neuter", "plural"], [["<b>весь</b> день", "<b>вся</b> семья", "<b>всё</b> время", "<b>все</b> студенты"]]),
  NOTE("<b>Всё</b> alone = everything (Я всё понял). <b>Все</b> alone = everybody (Все пришли)."),
  H("Каждый — «every»"),
  EX([["<b>каждый</b> день", "every day"], ["<b>каждую</b> неделю", "every week (fem., accusative)"], ["<b>каждое</b> утро", "every morning"]])
]);

/* ---------- Ordinal numbers & dates ---------- */
topic({ id: "a2-ordinals", level: "A2", icon: "🗓️",
  title: { en: "Ordinal numbers and dates: пятого мая, в 2026 году", ru: "Порядковые числительные и даты" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "Ordinals work like adjectives: первый, второй, третий, пятый. Today's date: Сегодня пятое мая (neuter, like «число»). On what date? → genitive: пятого мая. In what year? → в + prepositional: в две тысячи шестом году. Only the last word changes.",
         ru: "Сегодня пятое мая. Когда? — пятого мая. В каком году? — в 2026 (две тысячи двадцать шестом) году." },
  items: [
    EN(M("Сегодня ___ мая.", ["пятое", "пятого", "пятый"], "Stating today's date → neuter nominative (like «число»)."), "Today is the fifth of May."),
    EN(M("Я приеду ___ мая.", ["пятого", "пятое", "пятом"], "On which date? → genitive."), "I'll arrive on the fifth of May."),
    EN(M("Какое сегодня ___ ?", ["число", "день", "дата"], "Fixed question: Какое сегодня число?"), "What's the date today?"),
    EN(M("Мой день рождения ___ января.", ["первого", "первое", "первый"], "On which date → genitive."), "My birthday is on the first of January."),
    EN(M("Я живу на ___ этаже.", ["третьем", "третий", "третьего"], "на + prepositional."), "I live on the third floor."),
    EN(M("Это мой ___ урок.", ["второй", "два", "вторая"], "урок (masc.) → второй."), "This is my second lesson."),
    EN(M("Она учится на ___ курсе.", ["первом", "первый", "одном"], "на + prepositional."), "She is a first-year student."),
    EN(M("Он родился в ___ году. (2000)", ["двухтысячном", "две тысячи", "двухтысячный"], "в + prepositional of the ordinal."), "He was born in 2000."),
    EN(M("Это было в ___ году. (1999)", ["тысяча девятьсот девяносто девятом", "тысяча девятьсот девяносто девять", "тысячу девятьсот девяносто девятый"], "Only the last word changes."), "It was in 1999."),
    EN(M("В ___ веке жил Пушкин. (XIX)", ["девятнадцатом", "девятнадцатый", "девятнадцать"], "в + prepositional."), "Pushkin lived in the 19th century."),
    EN(M("Встреча ___ марта, в субботу. (10)", ["десятого", "десятое", "десять"], "On which date → genitive."), "The meeting is on the tenth of March, on Saturday."),
    EN(M("Это моя ___ поездка в Россию.", ["третья", "третий", "три"], "поездка (fem.) → третья."), "This is my third trip to Russia."),
    EN(M("Сегодня ___ декабря. (31)", ["тридцать первое", "тридцать первого", "тридцать один"], "Today's date → nominative neuter."), "Today is the thirty-first of December."),
    EN(M("Новый год ___ января. (1)", ["первого", "первое"], "On which date → genitive."), "New Year is on the first of January."),
    EN(M("Лекция в ___ аудитории. (5)", ["пятой", "пятая", "пять"], "в + prepositional: аудитория (fem.) → в пятой."), "The lecture is in room five."),
    EN(I("Я родилась ___ (2nd) апреля.", "второго", "On which date → genitive."), "I was born on the second of April."),
    EN(I("Мы живём на ___ (5th) этаже.", "пятом", "на + prepositional."), "We live on the fifth floor."),
    EN(I("Сегодня ___ (8th) марта.", "восьмое", "Today's date → neuter nominative."), "Today is the eighth of March."),
    O("Я родился в две тысячи пятом году.", "I was born in 2005."),
    O("Сегодня двадцать седьмое декабря.", "Today is the twenty-seventh of December.")
  ]
});
theory("a2-ordinals", [
  H("Ordinal numbers are adjectives"),
  TBL(["", "masculine", "feminine", "neuter"], [
    ["1st", "первый", "первая", "первое"],
    ["2nd", "второй", "вторая", "второе"],
    ["3rd", "третий", "третья", "третье"],
    ["5th", "пятый", "пятая", "пятое"]
  ]),
  EX([["второй урок", "the second lesson"], ["на третьем этаже", "on the third floor"], ["в пятой аудитории", "in room five"]]),
  H("Dates — two questions"),
  CARDS([
    ["Какое сегодня число?", "What's the date?<br>— Сегодня <b>пятое</b> мая. (nominative, neuter)"],
    ["Когда? Какого числа?", "On what date?<br>— <b>Пятого</b> мая. (genitive)"]
  ]),
  H("Years: в … году"),
  P("Only the <b>last</b> word becomes an ordinal in the prepositional:"),
  EX([["в 2005 году → в две тысячи <b>пятом</b> году", "in 2005"], ["в 1999 году → в тысяча девятьсот девяносто <b>девятом</b> году", "in 1999"], ["в 2000 году → в <b>двухтысячном</b> году", "in 2000"]]),
  NOTE("The month is always in the genitive: пятое <b>мая</b>, первого <b>января</b>, восьмое <b>марта</b>.")
]);

/* ---------- Если / когда + future ---------- */
topic({ id: "a2-if-when", level: "A2", icon: "🔀",
  title: { en: "If and when: future after если and когда", ru: "Если и когда + будущее время" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "When you speak about the future, Russian uses the FUTURE after если (if) and когда (when): Если будет время, я позвоню. Когда я приеду, я напишу. (English uses the present here — Russian doesn't!) если = maybe; когда = it will surely happen.",
         ru: "Если будет время, я позвоню. Когда я приеду, я напишу. После если и когда о будущем — будущее время." },
  items: [
    EN(M("Если завтра ___ дождь, мы останемся дома.", ["будет", "есть", "был"], "Future meaning → future tense: будет."), "If it rains tomorrow, we'll stay at home."),
    EN(M("Когда я ___ домой, я тебе позвоню.", ["приду", "прихожу", "пришёл"], "Future → приду."), "When I get home, I'll call you."),
    EN(M("Если завтра у меня ___ время, я помогу тебе.", ["будет", "есть"], "Завтра → future: будет."), "If I have time tomorrow, I'll help you."),
    EN(M("___ ты сдашь экзамен, мы пойдём в ресторан. (it will surely happen)", ["Когда", "Если"], "Sure to happen → когда."), "When you pass the exam, we'll go to a restaurant."),
    EN(M("___ ты не сдашь экзамен, его придётся пересдать. (maybe)", ["Если", "Когда"], "Maybe → если."), "If you don't pass the exam, you'll have to retake it."),
    EN(M("Если ты ___ эту книгу, ты всё поймёшь.", ["прочитаешь", "читаешь", "прочитал"], "Future → прочитаешь."), "If you read this book, you'll understand everything."),
    EN(M("Когда ты ___ в Москву, напиши мне.", ["приедешь", "приезжаешь", "приехал"], "Future → приедешь."), "When you get to Moscow, write to me."),
    EN(M("Если вы ___ , мы опоздаем.", ["не поторопитесь", "не торопитесь", "не торопились"], "Future → не поторопитесь."), "If you don't hurry, we'll be late."),
    EN(M("Я пойду гулять, если ___ хорошая погода.", ["будет", "есть", "была"], "Future → будет."), "I'll go for a walk if the weather is good."),
    EN(M("Когда я ___ , я буду врачом.", ["вырасту", "расту", "вырос"], "Future → вырасту."), "When I grow up, I'll be a doctor."),
    EN(M("Если ты ___ , я тебе всё объясню.", ["захочешь", "хотел", "хочу"], "Future → захочешь."), "If you want, I'll explain everything to you."),
    EN(M("Когда ты ___ ужин, позови меня.", ["приготовишь", "готовишь", "приготовил"], "Future → приготовишь."), "When you've made dinner, call me."),
    EN(M("Which is correct?", ["Если будет время, я приду.", "Если есть время завтра, я приду."], "Future situation → «будет»."), "If I have time, I'll come."),
    EN(M("Мы поедем на пляж, если не ___ холодно.", ["будет", "есть", "было"], "Future → будет."), "We'll go to the beach if it isn't cold."),
    EN(M("Когда я ___ работу, я позвоню.", ["закончу", "заканчиваю", "закончил"], "Future, finished action → закончу."), "When I finish work, I'll call."),
    EN(I("Если я ___ ключи, я открою дверь. (найти, я)", "найду", "Future of найти → найду."), "If I find the keys, I'll open the door."),
    EN(I("Когда ты ___ в Петербурге, сходи в Эрмитаж. (быть)", "будешь", "Future of быть → будешь."), "When you're in St Petersburg, visit the Hermitage."),
    EN(I("Если ___ время, я позвоню. (быть)", "будет", "Future → будет."), "If I have time, I'll call."),
    O("Если будет хорошая погода, мы поедем за город.", "If the weather is good, we'll go to the countryside."),
    O("Когда я закончу работу, я тебе позвоню.", "When I finish work, I'll call you.")
  ]
});
theory("a2-if-when", [
  H("The big difference from English"),
  TBL(["English", "Russian"], [
    ["If it <b>rains</b>, we'll stay home. (present!)", "Если <b>будет</b> дождь, мы останемся дома. (future)"],
    ["When I <b>get</b> home, I'll call you.", "Когда я <b>приду</b> домой, я позвоню."]
  ]),
  NOTE("If the situation is in the future, BOTH parts of the Russian sentence are in the future."),
  H("Если or когда?"),
  CARDS([
    ["если — maybe", "Если будет время, я приду. (I'm not sure I'll have time)"],
    ["когда — for sure", "Когда я приеду, я напишу. (I will definitely arrive)"]
  ]),
  H("Which future?"),
  P("Usually the perfective future — one complete action: приду, прочитаешь, закончу, найду. With быть: буду, будешь, будет."),
  EX([["Если ты <b>прочитаешь</b> книгу…", "If you read the book…"], ["Когда я <b>закончу</b>…", "When I finish…"], ["Если <b>будет</b> холодно…", "If it's cold…"]]),
  WARN("About general facts (always true) Russian uses the present, like English: Если <b>идёт</b> дождь, я <b>беру</b> зонт. — If it rains, I take an umbrella.")
]);

/* teaching order inside A2 */
ORDER_AFTER("a2-gen-plural", "a2-genitive");
ORDER_AFTER("a2-states", "a2-dative-verbs");
ORDER_AFTER("a2-sebya-sam", "a2-like-love");
ORDER_AFTER("a2-place-preps", "a2-instrumental");
ORDER_AFTER("a2-position-verbs", "a2-place-preps");
ORDER_AFTER("a2-if-when", "a2-future");
ORDER_AFTER("a2-time-expr", "a2-if-when");
ORDER_AFTER("a2-ordinals", "a2-time-expr");
