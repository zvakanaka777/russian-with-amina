/* Writing & speaking prompts (sent to the teacher), tongue twisters, culture articles. */
window.RWA = window.RWA || {};

/* ---- Writing & speaking tasks: [id, kind ("write" | "speak"), task in Russian, task in English, min words / seconds] ---- */
RWA.WS = {
  A1: [
    ["a1-w1", "write", "Напишите о себе: как вас зовут, откуда вы, где вы живёте, что вы любите.", "Write about yourself: your name, where you are from, where you live, what you like.", 40],
    ["a1-w2", "write", "Опишите свою комнату. Что там есть?", "Describe your room. What is in it?", 40],
    ["a1-w3", "write", "Напишите о своей семье.", "Write about your family.", 40],
    ["a1-w4", "write", "Напишите, что вы обычно делаете утром и вечером.", "Write what you usually do in the morning and in the evening.", 40],
    ["a1-s1", "speak", "Представьтесь: имя, страна, город, работа или учёба.", "Introduce yourself: name, country, city, work or studies.", 30],
    ["a1-s2", "speak", "Расскажите, что вы любите есть и пить.", "Say what you like to eat and drink.", 30],
    ["a1-s3", "speak", "Прочитайте вслух алфавит и пять своих любимых русских слов.", "Read the alphabet aloud and five of your favourite Russian words.", 40],
    ["a1-s4", "speak", "Расскажите о своём друге или подруге.", "Talk about a friend.", 30]
  ],
  A2: [
    ["a2-w1", "write", "Напишите, как вы провели прошлые выходные.", "Write how you spent last weekend.", 60],
    ["a2-w2", "write", "Напишите письмо другу: пригласите его в гости.", "Write a letter to a friend inviting them to visit you.", 60],
    ["a2-w3", "write", "Опишите свой город. Что там можно посмотреть?", "Describe your city. What can you see there?", 60],
    ["a2-w4", "write", "Напишите о своих планах на следующий год.", "Write about your plans for next year.", 60],
    ["a2-s1", "speak", "Расскажите о своём обычном дне.", "Talk about your typical day.", 45],
    ["a2-s2", "speak", "Расскажите о своём последнем путешествии.", "Talk about your last trip.", 45],
    ["a2-s3", "speak", "Опишите погоду сегодня и вашу любимую погоду.", "Describe today's weather and your favourite weather.", 40],
    ["a2-s4", "speak", "Вы в кафе. Закажите завтрак и спросите, сколько это стоит.", "You are in a café. Order breakfast and ask how much it costs.", 40]
  ],
  B1: [
    ["b1-w1", "write", "Напишите о книге или фильме, который вам понравился. Почему вы его советуете?", "Write about a book or film you liked. Why do you recommend it?", 100],
    ["b1-w2", "write", "Что бы вы сделали, если бы выиграли миллион?", "What would you do if you won a million?", 100],
    ["b1-w3", "write", "Напишите письмо в отель: вам не понравился номер.", "Write a letter to a hotel: you didn't like your room.", 100],
    ["b1-w4", "write", "Опишите человека, который на вас повлиял.", "Describe a person who has influenced you.", 100],
    ["b1-s1", "speak", "Почему вы изучаете русский язык? Что для вас самое трудное?", "Why are you learning Russian? What is the hardest part for you?", 60],
    ["b1-s2", "speak", "Расскажите о празднике в вашей стране.", "Talk about a holiday in your country.", 60],
    ["b1-s3", "speak", "Что лучше: жить в городе или в деревне? Объясните.", "Which is better: living in a city or in the countryside? Explain.", 60],
    ["b1-s4", "speak", "Расскажите смешную историю, которая с вами случилась.", "Tell a funny story that happened to you.", 60]
  ],
  B2: [
    ["b2-w1", "write", "Плюсы и минусы удалённой работы. Выскажите своё мнение.", "Pros and cons of remote work. Give your opinion.", 150],
    ["b2-w2", "write", "Напишите отзыв о ресторане или курсе, где вы были.", "Write a review of a restaurant or course you went to.", 150],
    ["b2-w3", "write", "Нужно ли изучать иностранные языки, если есть переводчики на основе ИИ?", "Do we still need to learn languages when there are AI translators?", 150],
    ["b2-w4", "write", "Напишите официальное письмо с просьбой о стажировке.", "Write a formal letter asking for an internship.", 150],
    ["b2-s1", "speak", "Как социальные сети изменили общение между людьми?", "How have social networks changed the way people communicate?", 90],
    ["b2-s2", "speak", "Расскажите о трудном решении, которое вам пришлось принять.", "Talk about a difficult decision you had to make.", 90],
    ["b2-s3", "speak", "Опишите идеальный город для жизни.", "Describe the ideal city to live in.", 90],
    ["b2-s4", "speak", "Что важнее в работе: деньги или интерес? Аргументируйте.", "What matters more in a job: money or interest? Give arguments.", 90]
  ],
  C1: [
    ["c1-w1", "write", "Эссе: «Образование должно быть бесплатным». Согласны ли вы?", "Essay: “Education should be free.” Do you agree?", 200],
    ["c1-w2", "write", "Напишите статью для блога о культурном шоке.", "Write a blog article about culture shock.", 200],
    ["c1-w3", "write", "Деловое письмо: предложите партнёру сотрудничество.", "Business letter: propose cooperation to a partner.", 200],
    ["c1-w4", "write", "Как технологии влияют на память и внимание человека?", "How does technology affect human memory and attention?", 200],
    ["c1-s1", "speak", "Прокомментируйте пословицу «Не имей сто рублей, а имей сто друзей».", "Comment on the proverb “Better to have a hundred friends than a hundred roubles.”", 120],
    ["c1-s2", "speak", "Выступите с короткой презентацией о своей профессии.", "Give a short presentation about your profession.", 120],
    ["c1-s3", "speak", "Нужны ли туристические ограничения в популярных городах?", "Should popular cities limit tourism?", 120],
    ["c1-s4", "speak", "Расскажите о книге, которая изменила ваш взгляд на мир.", "Talk about a book that changed your view of the world.", 120]
  ],
  C2: [
    ["c2-w1", "write", "Эссе: «Язык определяет мышление». Приведите аргументы за и против.", "Essay: “Language shapes thought.” Arguments for and against.", 250],
    ["c2-w2", "write", "Напишите рецензию на спектакль, фильм или выставку.", "Write a review of a play, film or exhibition.", 250],
    ["c2-w3", "write", "Перескажите короткий рассказ Чехова своими словами и прокомментируйте его.", "Retell a short story by Chekhov in your own words and comment on it.", 250],
    ["c2-w4", "write", "Колонка в журнал: «Нужна ли нам тишина?»", "A magazine column: “Do we need silence?”", 250],
    ["c2-s1", "speak", "Импровизация: вас пригласили на радио обсудить будущее профессии учителя.", "Improvise: you are on the radio discussing the future of teaching.", 150],
    ["c2-s2", "speak", "Объясните разницу между похожими словами: «надеть» и «одеть», «представить» и «предоставить».", "Explain the difference between similar words: «надеть/одеть», «представить/предоставить».", 120],
    ["c2-s3", "speak", "Прочитайте вслух любимое стихотворение русского классика и объясните, почему оно вам близко.", "Read a favourite poem by a Russian classic aloud and say why you like it.", 150],
    ["c2-s4", "speak", "Аргументированно не согласитесь с утверждением: «Классическая литература устарела».", "Disagree with arguments: “Classic literature is outdated.”", 150]
  ]
};

/* ---- Tongue twisters (Russian folk, public domain): [text, English meaning, level] ---- */
RWA.TWISTERS = [
  ["Шла Саша по шоссе и сосала сушку.", "Sasha walked along the highway sucking on a dry bagel.", "A1"],
  ["Карл у Клары украл кораллы, а Клара у Карла украла кларнет.", "Karl stole corals from Clara, and Clara stole a clarinet from Karl.", "A2"],
  ["Ехал Грека через реку, видит Грека — в реке рак.", "Greka was crossing the river and saw a crayfish in it.", "A2"],
  ["На дворе трава, на траве дрова.", "There is grass in the yard, and firewood on the grass.", "A1"],
  ["Бык тупогуб, тупогубенький бычок, у быка бела губа была тупа.", "A blunt-lipped bull, a little blunt-lipped bull; the bull's white lip was blunt.", "B1"],
  ["Корабли лавировали, лавировали, да не вылавировали.", "The ships tacked and tacked but couldn't get out.", "B1"],
  ["Четыре чёрненьких чумазеньких чертёнка чертили чёрными чернилами чертёж.", "Four grubby little black imps were drawing a sketch in black ink.", "B2"],
  ["Сшит колпак не по-колпаковски, надо колпак переколпаковать.", "The cap is not sewn the cap way; it must be re-capped.", "B2"],
  ["Мама мыла Милу мылом.", "Mum washed Mila with soap.", "A1"],
  ["Купила бабуся бусы Марусе.", "Granny bought beads for Marusya.", "A1"],
  ["От топота копыт пыль по полю летит.", "From the stamping of hooves, dust flies across the field.", "B1"],
  ["Ткёт ткач ткани на платки Тане.", "The weaver weaves cloth for Tanya's scarves.", "B2"],
  ["Сыворотка из-под простокваши.", "Whey from soured milk.", "C1"],
  ["Расскажите про покупки. — Про какие про покупки? — Про покупки, про покупки, про покупочки мои.", "Tell me about the shopping. — What shopping? — About my shopping, my little purchases.", "B1"],
  ["Добыл бобов бобыль.", "The lonely peasant got some beans.", "A2"],
  ["Пётр Петрович пёк пироги, да перепёк.", "Pyotr Petrovich was baking pies and overbaked them.", "A2"],
  ["Съел молодец тридцать три пирога с пирогом, да все с творогом.", "The young man ate thirty-three pies, all filled with cottage cheese.", "B1"],
  ["Шесть мышат в шалаше шуршат.", "Six little mice are rustling in a hut.", "B1"],
  ["Флюорографист флюорографировал флюорографистку.", "The X-ray technician X-rayed the (female) X-ray technician.", "C2"],
  ["Лигурийский регулировщик регулировал в Лигурии.", "A Ligurian traffic controller was directing traffic in Liguria.", "C2"]
];

/* ---- Culture: short articles in simple English with key Russian words ---- */
RWA.CULTURE = [
  { id: "new-year", icon: "🎄", level: "A2", title: { en: "New Year: the biggest holiday", ru: "Новый год — главный праздник" },
    body: [
      "For most Russians, <b>Новый год</b> (New Year) is more important than Christmas. Families decorate a <b>ёлка</b> (fir tree), cook a big dinner and wait for midnight together.",
      "Presents are brought by <b>Дед Мороз</b> (Grandfather Frost) and his granddaughter <b>Снегурочка</b> (the Snow Maiden). Children often tell him a short poem to get their present.",
      "On the table you will almost always find <b>салат оливье</b> (Olivier salad), <b>селёдка под шубой</b> (“herring under a fur coat”), mandarins and champagne. At midnight the Kremlin clock — <b>куранты</b> — strikes twelve, and people make a wish.",
      "Russians celebrate for a long time: from 1 to 8 January most people don't work. Orthodox Christmas, <b>Рождество</b>, is on 7 January."
    ],
    words: [["Новый год", "New Year"], ["ёлка", "fir tree"], ["Дед Мороз", "Grandfather Frost"], ["подарок", "present"], ["С Новым годом!", "Happy New Year!"]] },
  { id: "food", icon: "🥟", level: "A1", title: { en: "Russian food", ru: "Русская кухня" },
    body: [
      "Russian food is warm and filling — perfect for a long winter. The most famous soup is <b>борщ</b>, made with beetroot and served with <b>сметана</b> (sour cream).",
      "<b>Пельмени</b> are small dumplings with meat. <b>Блины</b> (thin pancakes) are eaten with jam, honey, sour cream or even caviar — <b>икра</b>.",
      "For breakfast many people eat <b>каша</b> (porridge) or <b>сырники</b> (cottage-cheese pancakes). And of course, Russians drink a lot of <b>чай</b>.",
      "When you start eating, people say <b>Приятного аппетита!</b> (Enjoy your meal!)."
    ],
    words: [["борщ", "beetroot soup"], ["пельмени", "dumplings"], ["блины", "pancakes"], ["каша", "porridge"], ["Приятного аппетита!", "Enjoy your meal!"]] },
  { id: "names", icon: "🪪", level: "A2", title: { en: "Russian names and patronymics", ru: "Имя, отчество, фамилия" },
    body: [
      "Every Russian has three names: <b>имя</b> (first name), <b>отчество</b> (patronymic, from the father's name) and <b>фамилия</b> (surname). For example: Анна Ивановна Петрова — Anna, daughter of Ivan, Petrova.",
      "To be polite to a teacher, a doctor or an older person, use the first name + patronymic: <b>Анна Ивановна</b>, <b>Сергей Петрович</b>.",
      "Friends use short forms: Александр → <b>Саша</b>, Мария → <b>Маша</b>, Дмитрий → <b>Дима</b>, Екатерина → <b>Катя</b>. Very affectionate forms are Сашенька, Машенька.",
      "Women's surnames usually end in -а: Петров → Петрова, Иванов → Иванова."
    ],
    words: [["имя", "first name"], ["отчество", "patronymic"], ["фамилия", "surname"], ["Как вас зовут?", "What is your name? (polite)"]] },
  { id: "ty-vy", icon: "🤝", level: "A1", title: { en: "ты or вы?", ru: "Ты или вы?" },
    body: [
      "Russian has two words for “you”. <b>Ты</b> is for family, friends, children and pets. <b>Вы</b> is for strangers, older people, teachers, colleagues and anyone you want to show respect to.",
      "If you are not sure, use <b>вы</b>. The other person may say <b>Давай на ты!</b> — “Let's switch to ты!” This is a friendly moment.",
      "With <b>вы</b> you also use polite words: <b>здравствуйте</b> instead of привет, and <b>до свидания</b> instead of пока."
    ],
    words: [["здравствуйте", "hello (polite)"], ["привет", "hi"], ["до свидания", "goodbye (polite)"], ["пока", "bye"]] },
  { id: "dacha", icon: "🏡", level: "B1", title: { en: "The dacha", ru: "Дача" },
    body: [
      "A <b>дача</b> is a country house with a garden outside the city. Millions of families go there at weekends from May to September.",
      "At the dacha people grow potatoes, cucumbers, tomatoes and berries, then make <b>варенье</b> (jam) and <b>соленья</b> (pickles) for the winter.",
      "It is also a place to rest: a <b>баня</b> (Russian sauna), <b>шашлыки</b> (barbecue) with friends and long evenings with tea.",
      "On Friday evening the roads out of the city are full of cars — everyone is going <b>на дачу</b>!"
    ],
    words: [["дача", "country house"], ["огород", "vegetable garden"], ["варенье", "jam"], ["баня", "Russian sauna"], ["на даче", "at the dacha"]] },
  { id: "superstitions", icon: "🐈‍⬛", level: "B1", title: { en: "Superstitions and customs", ru: "Приметы и обычаи" },
    body: [
      "Don't shake hands or give anything <b>через порог</b> (across the threshold) — it is believed to bring a quarrel.",
      "Before a long journey, the family sits down for a moment in silence: <b>присесть на дорожку</b>.",
      "Flowers are given in odd numbers — 3, 5, 7. Even numbers are only for funerals.",
      "If you go back home because you forgot something, look in the mirror before leaving again. And when you sneeze, people say <b>Будь здоров!</b>"
    ],
    words: [["примета", "superstition, sign"], ["порог", "threshold"], ["Будь здоров!", "Bless you!"], ["на дорожку", "before the journey"]] },
  { id: "may9", icon: "🎖️", level: "B2", title: { en: "Victory Day and other holidays", ru: "День Победы и другие праздники" },
    body: [
      "<b>9 мая</b>, Victory Day, remembers the end of the Second World War in Europe. People bring flowers to memorials and many families remember their relatives who fought.",
      "<b>8 марта</b>, International Women's Day, is a very popular holiday: women receive flowers and presents from colleagues, friends and family.",
      "<b>Масленица</b> is the week before Lent, the goodbye to winter. People eat blini every day and at the end burn a straw figure of winter.",
      "<b>1 сентября</b> is the Day of Knowledge: children go to school with flowers for their teachers."
    ],
    words: [["праздник", "holiday"], ["Масленица", "Pancake week"], ["поздравлять", "to congratulate"], ["С праздником!", "Happy holiday!"]] },
  { id: "literature", icon: "📚", level: "C1", title: { en: "Five writers everyone knows", ru: "Пять писателей, которых знают все" },
    body: [
      "<b>Александр Пушкин</b> (1799–1837) is called “the sun of Russian poetry”. Children learn his fairy tales and poems by heart; “Евгений Онегин” is a novel in verse.",
      "<b>Лев Толстой</b> wrote “Война и мир” and “Анна Каренина” — huge novels about history, family and the meaning of life.",
      "<b>Фёдор Достоевский</b> explored crime, faith and the human soul in “Преступление и наказание”.",
      "<b>Антон Чехов</b> was a doctor and a master of the short story and the play (“Вишнёвый сад”). His rule: “Краткость — сестра таланта” (Brevity is the sister of talent).",
      "<b>Михаил Булгаков</b> wrote “Мастер и Маргарита”, a funny and mystical novel about the devil visiting Moscow."
    ],
    words: [["писатель", "writer"], ["роман", "novel"], ["рассказ", "short story"], ["стихи", "poems"], ["наизусть", "by heart"]] },
  { id: "idioms-life", icon: "💬", level: "C1", title: { en: "Phrases you will hear every day", ru: "Фразы, которые вы услышите каждый день" },
    body: [
      "<b>Ничего страшного</b> — No problem, it's nothing (after someone apologises).",
      "<b>Да нет, наверное</b> — literally “yes no probably”, meaning “probably not”. A favourite joke about Russian.",
      "<b>Без проблем</b> — No problem. <b>Как дела? — Нормально.</b> Russians rarely answer “great!” — “нормально” (fine) is the usual answer.",
      "<b>Ни пуха ни пера!</b> — Good luck (before an exam). The answer is <b>К чёрту!</b>, not “thank you”.",
      "<b>Давай!</b> — can mean “come on!”, “OK”, and even “bye!” at the end of a phone call."
    ],
    words: [["Ничего страшного", "It's nothing"], ["Ни пуха ни пера!", "Good luck!"], ["Давай!", "Come on / OK / Bye"], ["Нормально", "Fine"]] }
];
