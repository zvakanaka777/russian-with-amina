/* Trainers: dictation & speaking sentences, «find the mistake», stress, dialogues.
   ─ SENT[level] = [["Русское предложение.", "English translation"], ...]           (dictation + speaking)
   ─ MISTAKES[level] = [["Sentence with ONE wrong word.", "wrong word", "correct word", "explanation"], ...]
   ─ STRESS = [["словО", "translation", "level"], ...]   the stressed vowel is written in CAPITALS
   ─ DIALOGUES = [{ id, level, icon, title:{ru,en}, scene:{ru,en}, steps:[{ npc, options:[[reply, true/false, feedback], ...] }], end }] */
window.RWA = window.RWA || {};
RWA.trainers = {};

RWA.trainers.SENT = {
  A1: [
    ["Меня зовут Анна.", "My name is Anna."], ["Я живу в Москве.", "I live in Moscow."], ["Это мой брат.", "This is my brother."],
    ["Я люблю чай с лимоном.", "I love tea with lemon."], ["Где здесь аптека?", "Where is the pharmacy here?"], ["Сегодня очень холодно.", "It's very cold today."],
    ["У меня есть кошка.", "I have a cat."], ["Мы идём в парк.", "We are going to the park."], ["Сколько стоит хлеб?", "How much is the bread?"],
    ["Моя мама работает в больнице.", "My mum works at a hospital."], ["Я не понимаю, повторите, пожалуйста.", "I don't understand, please repeat."],
    ["Вечером я читаю книгу.", "In the evening I read a book."], ["Это наш новый дом.", "This is our new house."], ["Я изучаю русский язык.", "I'm learning Russian."],
    ["Завтра у меня урок.", "I have a lesson tomorrow."]
  ],
  A2: [
    ["Вчера я ходила в театр с подругой.", "Yesterday I went to the theatre with a friend."], ["Мне нравится гулять по набережной.", "I like walking along the embankment."],
    ["Летом мы поедем на море.", "In summer we will go to the sea."], ["У моего брата нет машины.", "My brother doesn't have a car."],
    ["Я подарю маме красивые цветы.", "I'll give my mum beautiful flowers."], ["Мы встретимся у входа в метро.", "We'll meet at the metro entrance."],
    ["Он работает врачом уже пять лет.", "He has been working as a doctor for five years."], ["Можно мне чёрный кофе без сахара?", "Can I have a black coffee without sugar?"],
    ["В субботу мы были на дне рождения.", "On Saturday we were at a birthday party."], ["Я хочу купить билет до Казани.", "I want to buy a ticket to Kazan."],
    ["Моей сестре двадцать три года.", "My sister is twenty-three."], ["Вечером я всегда звоню родителям.", "In the evening I always call my parents."],
    ["Поезд отправляется в восемь часов.", "The train leaves at eight o'clock."], ["Я занимаюсь спортом три раза в неделю.", "I do sport three times a week."],
    ["Мы долго ждали автобус на остановке.", "We waited for the bus at the stop for a long time."]
  ],
  B1: [
    ["Если будет хорошая погода, мы поедем за город.", "If the weather is good, we'll go out of town."],
    ["Я давно хотел научиться играть на гитаре.", "I've long wanted to learn to play the guitar."],
    ["Она сказала, что опоздает на полчаса.", "She said she would be half an hour late."],
    ["Мне посоветовали этот ресторан коллеги.", "My colleagues recommended this restaurant to me."],
    ["Когда я приехал домой, все уже спали.", "When I got home, everyone was already asleep."],
    ["Не забудь взять зонт, обещают дождь.", "Don't forget to take an umbrella, rain is forecast."],
    ["Книга, которую ты мне дал, очень интересная.", "The book you gave me is very interesting."],
    ["Чтобы хорошо говорить, нужно много практиковаться.", "To speak well, you need to practise a lot."],
    ["В прошлом году я переехал в другой город.", "Last year I moved to another city."],
    ["Мы обсуждали план проекта весь вечер.", "We discussed the project plan all evening."],
    ["Я привык вставать рано, даже в выходные.", "I'm used to getting up early, even at weekends."],
    ["Он извинился за то, что не позвонил.", "He apologised for not calling."],
    ["Этот музей находится недалеко от центра.", "This museum is not far from the centre."],
    ["Сколько времени занимает дорога до аэропорта?", "How long does it take to get to the airport?"],
    ["Я согласен с тобой, но есть одна проблема.", "I agree with you, but there is one problem."]
  ],
  B2: [
    ["Несмотря на усталость, она закончила отчёт вовремя.", "Despite being tired, she finished the report on time."],
    ["Чем больше читаешь, тем богаче становится словарный запас.", "The more you read, the richer your vocabulary becomes."],
    ["Если бы я знал об этом раньше, я бы помог.", "If I had known about this earlier, I would have helped."],
    ["Компания, в которой я работаю, открыла новый офис.", "The company I work for has opened a new office."],
    ["Специалисты советуют проводить меньше времени у экрана.", "Specialists advise spending less time in front of a screen."],
    ["Он сделал вид, что ничего не заметил.", "He pretended not to have noticed anything."],
    ["Нам пришлось отложить поездку из-за плохой погоды.", "We had to postpone the trip because of bad weather."],
    ["Выступление прошло успешно, хотя я очень волновался.", "The talk went well, although I was very nervous."],
    ["Важно не только знать правила, но и уметь их применять.", "It's important not only to know the rules but also to be able to apply them."],
    ["По мнению экспертов, цены продолжат расти.", "According to experts, prices will continue to rise."],
    ["Прочитав статью, я изменил своё мнение.", "Having read the article, I changed my opinion."],
    ["Я до сих пор не могу привыкнуть к местному климату.", "I still can't get used to the local climate."],
    ["Город изменился до неузнаваемости за последние годы.", "The city has changed beyond recognition in recent years."],
    ["Она ответила на все вопросы, не задумываясь.", "She answered all the questions without hesitating."],
    ["Мы договорились встретиться, как только он вернётся.", "We agreed to meet as soon as he returns."]
  ],
  C1: [
    ["Исследование показало, что регулярный сон напрямую влияет на память.", "The study showed that regular sleep directly affects memory."],
    ["Вопреки ожиданиям, переговоры завершились подписанием соглашения.", "Contrary to expectations, the negotiations ended with an agreement being signed."],
    ["Следует отметить, что данные были собраны в течение трёх лет.", "It should be noted that the data were collected over three years."],
    ["Многие считают, что успех зависит прежде всего от упорства.", "Many believe that success depends above all on persistence."],
    ["Оказавшись в незнакомом городе, он сразу почувствовал себя свободным.", "Finding himself in an unfamiliar city, he immediately felt free."],
    ["Чтобы избежать недоразумений, давайте обсудим всё заранее.", "To avoid misunderstandings, let's discuss everything in advance."],
    ["Новая система позволяет значительно сократить расходы компании.", "The new system makes it possible to cut the company's costs significantly."],
    ["Его аргументы показались мне убедительными, хотя и спорными.", "His arguments seemed convincing to me, if debatable."],
    ["В связи с ремонтом библиотека будет закрыта до конца месяца.", "Due to repairs the library will be closed until the end of the month."],
    ["Не стоит судить о человеке по первому впечатлению.", "You shouldn't judge a person by first impressions."],
    ["Автор подчёркивает, что прогресс невозможен без критического мышления.", "The author stresses that progress is impossible without critical thinking."],
    ["Мы были вынуждены пересмотреть сроки выполнения проекта.", "We were forced to revise the project deadlines."],
    ["Чем дольше я живу здесь, тем лучше понимаю местные традиции.", "The longer I live here, the better I understand local traditions."],
    ["Предложение было встречено с энтузиазмом большинством сотрудников.", "The proposal was met with enthusiasm by most employees."],
    ["Таким образом, гипотеза получила частичное подтверждение.", "Thus, the hypothesis was partially confirmed."]
  ],
  C2: [
    ["Как бы мы ни старались, всего предусмотреть невозможно.", "However hard we try, it's impossible to foresee everything."],
    ["Недаром говорят, что молчание порой красноречивее любых слов.", "Not for nothing do they say that silence is sometimes more eloquent than any words."],
    ["Не успел он переступить порог, как зазвонил телефон.", "No sooner had he crossed the threshold than the phone rang."],
    ["Что бы ни случилось, мы останемся верны своим принципам.", "Whatever happens, we will remain true to our principles."],
    ["Его поступок, сколь бы благородным он ни казался, вызвал немало споров.", "His act, however noble it may have seemed, caused much debate."],
    ["Отдавая должное таланту автора, критики всё же упрекали его в многословии.", "While giving the author's talent its due, critics still reproached him for verbosity."],
    ["Пожалуй, именно в этом и заключается главный парадокс современной жизни.", "Perhaps this is precisely the main paradox of modern life."],
    ["Вряд ли кто-нибудь осмелится оспорить столь очевидный факт.", "Hardly anyone will dare to dispute such an obvious fact."],
    ["Едва забрезжил рассвет, путники двинулись в дорогу.", "As soon as dawn broke, the travellers set off."],
    ["Сам того не подозревая, он оказался в центре скандала.", "Without suspecting it, he found himself at the centre of a scandal."],
    ["Отнюдь не всякая новизна свидетельствует о прогрессе.", "By no means every novelty is evidence of progress."],
    ["Будь у меня больше времени, я написал бы письмо короче.", "If I had more time, I would have written a shorter letter."],
    ["Разговор, начавшийся с пустяков, неожиданно принял серьёзный оборот.", "The conversation, which began with trifles, unexpectedly took a serious turn."],
    ["Тем не менее у этой теории по-прежнему немало сторонников.", "Nevertheless, this theory still has quite a few supporters."],
    ["Чем глубже погружаешься в язык, тем больше открываешь неожиданного.", "The deeper you immerse yourself in a language, the more unexpected things you discover."]
  ]
};

RWA.trainers.MISTAKES = {
  A1: [
    ["Я живу в Москва.", "Москва", "Москве", "в + where? → Prepositional: в Москве."],
    ["Это моя брат.", "моя", "мой", "брат is masculine → мой брат."],
    ["Мы читает книгу.", "читает", "читаем", "мы → -ем: мы читаем."],
    ["У меня есть два сестры.", "два", "две", "сестра is feminine → две сестры."],
    ["Я люблю музыка.", "музыка", "музыку", "любить что? → Accusative: музыку."],
    ["Она работает в школа.", "школа", "школе", "в + Prepositional: в школе."],
    ["Мой мама — врач.", "Мой", "Моя", "мама is feminine → моя мама."],
    ["Они говорит по-русски.", "говорит", "говорят", "они → говорят."],
    ["Я пью кофе с молоко.", "молоко", "молоком", "с + Instrumental: с молоком."],
    ["Это новое машина.", "новое", "новая", "машина is feminine → новая машина."],
    ["Где моя телефон?", "моя", "мой", "телефон is masculine → мой телефон."],
    ["Ты понимаешь меня? — Да, я понимаешь.", "понимаешь", "понимаю", "я → понимаю."]
  ],
  A2: [
    ["Вчера я буду в театре.", "буду", "был", "вчера → past tense: был / была."],
    ["У меня нет брат.", "брат", "брата", "нет + Genitive: нет брата."],
    ["Я позвонил мама.", "мама", "маме", "звонить кому? → Dative: маме."],
    ["Мы идём в кинотеатре.", "кинотеатре", "кинотеатр", "идти куда? → в + Accusative: в кинотеатр."],
    ["Мне нравится эта книги.", "книги", "книга", "эта книга — singular; нравится + Nominative."],
    ["Он работает инженер.", "инженер", "инженером", "работать кем? → Instrumental: инженером."],
    ["Она пять лет старше, чем меня.", "меня", "я", "старше, чем я — after «чем» use the Nominative."],
    ["Я хочу пойти на концерте.", "концерте", "концерт", "куда? → на + Accusative: на концерт."],
    ["Завтра мы поехали на дачу.", "поехали", "поедем", "завтра → future: поедем."],
    ["В комнате много стул.", "стул", "стульев", "много + Genitive plural: стульев."],
    ["Я встречаюсь с друзья в субботу.", "друзья", "друзьями", "с + Instrumental: с друзьями."],
    ["Этот подарок для мой брат.", "мой", "моего", "для + Genitive: для моего брата."]
  ],
  B1: [
    ["Я каждый день прочитал газету.", "прочитал", "читал", "каждый день → repeated action → imperfective: читал."],
    ["Вчера я весь вечер написал письмо.", "написал", "писал", "весь вечер → process → imperfective: писал."],
    ["Девушка, который сидит у окна, — моя сестра.", "который", "которая", "девушка is feminine → которая."],
    ["Если бы у меня было время, я поеду с вами.", "поеду", "поехал", "если бы … , я бы поехал — бы + past tense."],
    ["Он сказал, что он придёт вчера.", "придёт", "пришёл", "вчера → past: он сказал, что пришёл вчера."],
    ["Я интересуюсь историей и литературу.", "литературу", "литературой", "интересоваться чем? → Instrumental: литературой."],
    ["Мне нужно купить три новых книг.", "книг", "книги", "после 2–4 → Genitive singular: три книги."],
    ["Я привык к жизнь в большом городе.", "жизнь", "жизни", "привыкнуть к + Dative: к жизни."],
    ["Она лучше всех в классе поёт и танцевает.", "танцевает", "танцует", "танцевать → танцую, танцуешь, танцует."],
    ["Мы долго ждали своего очереди.", "своего", "своей", "очередь is feminine → своей очереди."],
    ["Не забывай закрывать окно, когда уйдёшь!", "закрывать", "закрыть", "one specific action → perfective: закрыть."],
    ["Я благодарен тебя за помощь.", "тебя", "тебе", "благодарен кому? → Dative: тебе."]
  ],
  B2: [
    ["Прочитав книгу, она понравилась мне.", "она", "я", "The verbal adverb must refer to the subject: «Прочитав книгу, я понял…» (the book can't read)."],
    ["Он оплатил за проезд картой.", "за", "—", "оплатить что? (no preposition): оплатить проезд. But «заплатить за проезд»."],
    ["Согласно приказа, офис закрыт в пятницу.", "приказа", "приказу", "согласно + Dative: согласно приказу."],
    ["По приезду в Москву я сразу позвонил.", "приезду", "приезде", "по + Prepositional with verbal nouns: по приезде."],
    ["Я одел пальто и вышел на улицу.", "одел", "надел", "надеть что-то на себя; одеть кого-то: я надел пальто."],
    ["Это очень эффектный способ экономить время.", "эффектный", "эффективный", "эффективный = efficient; эффектный = striking."],
    ["Благодаря болезни он пропустил экзамен.", "Благодаря", "Из-за", "благодаря — for good results; for bad ones → из-за."],
    ["Мы обсуждали о новом проекте.", "о", "—", "обсуждать что? (no preposition): обсуждать новый проект."],
    ["Девочка, читающая книгу вчера, — моя дочь.", "читающая", "читавшая", "past action → past participle: читавшая."],
    ["Я жду ответ от тебя уже неделю.", "ответ", "ответа", "ждать + Genitive for something abstract or expected: ждать ответа."],
    ["Он описал о своих впечатлениях.", "о", "—", "описать что? (no preposition): описал свои впечатления."],
    ["Нам предстоит много работ на этой неделе.", "работ", "работы", "«много работы» (uncountable) — «работ» means several pieces of work."]
  ],
  C1: [
    ["Подъезжая к станции, у меня слетела шляпа.", "меня", "я", "Classic mistake (Chekhov!): the verbal adverb needs the same subject: «Подъезжая к станции, я потерял шляпу»."],
    ["Мы уделили внимание на эту проблему.", "на", "—", "уделять внимание чему? (Dative, no preposition): этой проблеме. «Обратить внимание на…» is a different phrase."],
    ["Главный упор делается на качестве.", "качестве", "качество", "делать упор на + Accusative: на качество."],
    ["Он предоставил отчёт директору в срок, который тот просил.", "предоставил", "представил", "представить отчёт = submit; предоставить = provide, give access to."],
    ["Эта проблема играет большое значение.", "играет", "имеет", "имеет значение / играет роль — don't mix them."],
    ["Мероприятие было организовано по инициативы студентов.", "инициативы", "инициативе", "по инициативе — по + Dative."],
    ["Учитывая всё вышесказанное, решение было принято.", "Учитывая", "С учётом", "Verbal adverb needs a subject that acts: «С учётом всего вышесказанного решение было принято»."],
    ["Он сделал вывод исходя из неполных данных и предположениях.", "предположениях", "предположений", "исходя из + Genitive: из данных и предположений."],
    ["Работа была выполнена в виду нехватки времени не полностью.", "в виду", "ввиду", "ввиду (one word) = because of; «иметь в виду» = to mean."],
    ["Его выступление произвело на зал большое впечатление и успех.", "успех", "—", "«произвести успех» is wrong: произвести впечатление, иметь успех."],
    ["Я хотел бы выразить благодарность за вашему участию.", "вашему", "ваше", "благодарность за + Accusative: за ваше участие."],
    ["Нами было принято решение о том, чтобы пересмотреть бюджета.", "бюджета", "бюджет", "пересмотреть что? → Accusative: бюджет."]
  ],
  C2: [
    ["Одев шапку, он вышел из дома, не прощаясь.", "Одев", "Надев", "надеть (on oneself) — надев шапку."],
    ["В течении часа никто не произнёс ни слова.", "течении", "течение", "в течение (time) ends in -е; «в течении реки» is about a river's current."],
    ["Он был удостоен премией за вклад в науку.", "премией", "премии", "удостоить + Genitive: удостоен премии."],
    ["Её поведение было довольно нелепым и вызывающе.", "вызывающе", "вызывающим", "Two predicate adjectives must agree: нелепым и вызывающим."],
    ["Вопреки ожиданий, спектакль провалился.", "ожиданий", "ожиданиям", "вопреки + Dative: вопреки ожиданиям."],
    ["Будучи в Москве, у меня возникла идея нового романа.", "меня", "я", "Dangling verbal adverb: «Будучи в Москве, я задумал новый роман»."],
    ["Он поступил, как истинный джентльмен, не смотря ни на что.", "не смотря", "несмотря", "несмотря на (one word) = despite; «не смотря» = without looking."],
    ["Писатель освещает о проблемах современной молодёжи.", "о", "—", "освещать что? (no preposition): освещает проблемы."],
    ["Это решение имеет под собой веские основы.", "основы", "основания", "веские основания — fixed collocation."],
    ["Её роман пользуется большой популярностью среди читателей и критиков, и признанием.", "признанием", "—", "Overloaded sentence: «пользуется популярностью и признанием у читателей и критиков»."],
    ["Мы должны преодолеть все трудности, возникающих на пути.", "возникающих", "возникающие", "The participle agrees with «трудности» (Accusative plural): возникающие."],
    ["Чем больше он говорил, тем меньше ему верили и доверяли к нему.", "к", "—", "доверять кому? (Dative, no preposition): доверяли ему."]
  ]
};

RWA.trainers.STRESS = [
  ["молокО", "milk", "A1"], ["гОрод", "city", "A1"], ["сестрА", "sister", "A1"], ["окнО", "window", "A1"], ["рЫба", "fish", "A1"],
  ["водА", "water", "A1"], ["слОво", "word", "A1"], ["странА", "country", "A1"], ["рукА", "hand", "A1"], ["девУшка", "girl", "A1"], ["магазИн", "shop", "A1"],
  ["пОнял", "understood (he)", "A2"], ["понялА", "understood (she)", "A2"], ["началА", "began (she)", "A2"], ["нАчал", "began (he)", "A2"], ["жилА", "lived (she)", "A2"], ["бралА", "took (she)", "A2"],
  ["звонИт", "rings / calls", "B1"], ["звонИшь", "you call", "B1"], ["красИвее", "more beautiful", "B1"], ["тОрты", "cakes", "B1"], ["бАнты", "bows", "B1"], ["шАрфы", "scarves", "B1"],
  ["аэропОрты", "airports", "B1"], ["договОр", "contract", "B2"], ["каталОг", "catalogue", "B2"], ["квартАл", "quarter, block", "B2"], ["цепОчка", "chain", "B2"],
  ["щавЕль", "sorrel", "B2"], ["свЁкла", "beetroot", "B2"], ["жалюзИ", "blinds", "B2"], ["дешевИзна", "cheapness", "C1"], ["докумЕнт", "document", "B1"], ["портфЕль", "briefcase", "B1"],
  ["позвонИм", "we will call", "B1"], ["слИвовый", "plum (adj.)", "C1"], ["кУхонный", "kitchen (adj.)", "C1"], ["оптОвый", "wholesale", "C1"], ["граждАнство", "citizenship", "B2"], ["ходАтайство", "petition", "C1"],
  ["экспЕрт", "expert", "B2"], ["эксперимЕнт", "experiment", "B1"], ["украИнский", "Ukrainian", "B1"], ["зАгнутый", "bent", "C1"], ["балОванный", "spoiled", "C1"], ["включИт", "will switch on", "B2"],
  ["облегчИть", "to ease", "C1"], ["углубИть", "to deepen", "C1"], ["кровоточАщий", "bleeding", "C2"], ["диспансЕр", "clinic", "C2"], ["мастерскИ", "masterfully", "C2"], ["Исстари", "from of old", "C2"],
  ["завИдно", "it makes one envious", "C1"], ["донЕльзя", "to the utmost", "C2"], ["обеспЕчение", "provision", "C1"], ["приговОр", "verdict", "C1"], ["созЫв", "convocation", "C2"], ["Иконопись", "icon painting", "C2"]
];

RWA.trainers.DIALOGUES = [
  { id: "d-a1-cafe", level: "A1", icon: "☕", title: { ru: "В кафе", en: "At a café" }, scene: { ru: "Вы заходите в кафе и хотите заказать кофе и что-нибудь сладкое.", en: "You walk into a café and want to order a coffee and something sweet." },
    steps: [
      { npc: "Здравствуйте! Что будете заказывать?", options: [["Здравствуйте! Капучино, пожалуйста.", true, "Polite and clear."], ["До свидания!", false, "That's «goodbye» — you've only just arrived!"], ["Я капучино.", false, "«Я капучино» means «I am a cappuccino» 🙂"]] },
      { npc: "Большой или маленький?", options: [["Маленький, пожалуйста.", true, "Perfect."], ["Маленькая.", false, "капучино is treated as masculine here: маленький."], ["Да, спасибо.", false, "That doesn't answer the question «big or small?»."]] },
      { npc: "Что-нибудь ещё?", options: [["Да, ещё один кусок торта.", true, "Great — «ещё один кусок торта» = one more piece of cake."], ["Нет, я не понимаю.", false, "Try answering the question: do you want anything else?"], ["Да, ещё одна торт.", false, "торт is masculine: один торт / кусок торта."]] },
      { npc: "Хорошо. С вас триста пятьдесят рублей. Картой или наличными?", options: [["Картой, пожалуйста.", true, "Correct: Instrumental — картой."], ["Карта.", false, "Use the Instrumental: картой (by card)."], ["Триста пятьдесят.", false, "She asked HOW you'll pay."]] }
    ], end: { ru: "Приятного аппетита! 😊", en: "Enjoy your meal!" } },
  { id: "d-a1-meet", level: "A1", icon: "👋", title: { ru: "Знакомство", en: "Meeting someone" }, scene: { ru: "На вечеринке к вам подходит новый человек.", en: "At a party, someone new comes up to you." },
    steps: [
      { npc: "Привет! Как тебя зовут?", options: [["Привет! Меня зовут Сара. А тебя?", true, "Natural and friendly."], ["Привет! Я зовут Сара.", false, "Use «Меня зовут…»."], ["Хорошо, спасибо.", false, "That answers «How are you?», not «What's your name?»."]] },
      { npc: "Я Максим. Очень приятно! Откуда ты?", options: [["Мне тоже! Я из Австралии.", true, "«Из» + Genitive: из Австралии."], ["Я Австралия.", false, "«I am Australia» 🙂 → Я из Австралии."], ["Я живу хорошо.", false, "He asked where you're from."]] },
      { npc: "Здорово! А что ты делаешь в Москве?", options: [["Я учусь в университете.", true, "в + Prepositional: в университете."], ["Я учусь в университет.", false, "Prepositional: в университете."], ["Да, я делаю.", false, "Tell him what you do here."]] },
      { npc: "Круто! Хочешь выпить чаю?", options: [["Да, с удовольствием!", true, "«С удовольствием» = with pleasure."], ["Да, я хочу чай с удовольствие.", false, "с + Instrumental: с удовольствием — and it goes on its own."], ["Нет, спасибо, я пью.", false, "That sounds strange: «No thanks, I drink»."]] }
    ], end: { ru: "Отлично, вы познакомились! 🎉", en: "Great, you've made a new friend!" } },
  { id: "d-a2-pharmacy", level: "A2", icon: "💊", title: { ru: "В аптеке", en: "At the pharmacy" }, scene: { ru: "У вас болит горло. Вы пришли в аптеку.", en: "You have a sore throat and go to a pharmacy." },
    steps: [
      { npc: "Добрый день! Чем могу помочь?", options: [["Здравствуйте! У меня болит горло.", true, "У меня болит + Nominative."], ["Здравствуйте! Я болит горло.", false, "Use «У меня болит горло»."], ["Помогите мне горло.", false, "Too strange — say what hurts: «У меня болит горло»."]] },
      { npc: "Температура есть?", options: [["Нет, температуры нет.", true, "нет + Genitive: температуры нет."], ["Нет, температура нет.", false, "After «нет» use the Genitive: температуры."], ["Да, тридцать шесть и шесть.", false, "36.6 is normal — that's «no fever». Try the other answer 🙂"]] },
      { npc: "Тогда попробуйте эти таблетки. Рассасывать по одной три раза в день.", options: [["Спасибо. Сколько они стоят?", true, "Good — «Сколько они стоят?» (plural, таблетки)."], ["Сколько это стоят?", false, "это → стоит, они → стоят."], ["Три раза в неделю?", false, "She said three times a DAY."]] },
      { npc: "Двести восемьдесят рублей.", options: [["Хорошо, возьму. Можно картой?", true, "Natural and polite."], ["Хорошо, я возьмёт.", false, "я → возьму."], ["Дорого, до свидания!", false, "A bit rude — and your throat still hurts 🙂"]] }
    ], end: { ru: "Выздоравливайте! 🍯", en: "Get well soon!" } },
  { id: "d-a2-hotel", level: "A2", icon: "🏨", title: { ru: "В гостинице", en: "At the hotel" }, scene: { ru: "Вы приехали в гостиницу. У вас есть бронь.", en: "You arrive at a hotel where you have a booking." },
    steps: [
      { npc: "Добрый вечер! Вы бронировали номер?", options: [["Да, на фамилию Смит, на две ночи.", true, "на фамилию… = under the name…"], ["Да, я бронировала номер на две ночь.", false, "две + Genitive singular: на две ночи."], ["Нет, я хочу номер.", false, "But you do have a booking!"]] },
      { npc: "Секунду… Да, вижу. Ваш паспорт, пожалуйста.", options: [["Вот, пожалуйста.", true, "Perfect."], ["Мой паспорт есть.", false, "Just hand it over: «Вот, пожалуйста»."], ["Спасибо, не надо.", false, "The receptionist needs it 🙂"]] },
      { npc: "Ваш номер на третьем этаже. Завтрак с семи до десяти.", options: [["Спасибо. А где лифт?", true, "Good question."], ["Спасибо. А где лифте?", false, "где + Nominative: где лифт?"], ["А завтрак в семь вечера?", false, "Breakfast is from 7 to 10 in the morning."]] },
      { npc: "Лифт справа. Хорошего отдыха!", options: [["Спасибо, до свидания!", true, "Polite ending."], ["Спасибо, здравствуйте!", false, "«Здравствуйте» is a greeting, not a goodbye."], ["Хорошего отдых!", false, "Genitive: хорошего отдыха — and it's her wish to you."]] }
    ], end: { ru: "Вы заселились! 🛏️", en: "You've checked in!" } },
  { id: "d-b1-return", level: "B1", icon: "🛍️", title: { ru: "Возврат товара", en: "Returning an item" }, scene: { ru: "Вы купили наушники, но они не работают. Вы пришли в магазин.", en: "You bought headphones, but they don't work. You go back to the shop." },
    steps: [
      { npc: "Здравствуйте, слушаю вас.", options: [["Здравствуйте! Я купил у вас наушники, а они не работают.", true, "Clear explanation."], ["Здравствуйте! Наушники плохой.", false, "наушники is plural: плохие — and better explain what's wrong."], ["Дайте деньги!", false, "Too rude — start politely."]] },
      { npc: "Понятно. А чек у вас сохранился?", options: [["Да, вот чек. Я купил их три дня назад.", true, "Good — «их» refers to наушники."], ["Да, вот чек. Я купил его три дня назад.", false, "наушники is plural → их."], ["Чек? Нет, но я помню цену.", false, "Without a receipt it will be harder — you do have it!"]] },
      { npc: "Хотите обменять на новые или вернуть деньги?", options: [["Я бы хотел обменять их на другую модель.", true, "Polite «я бы хотел» + обменять на + Accusative."], ["Я хочу обменять их в другую модель.", false, "обменять НА что-то."], ["Да.", false, "She gave you two options — choose one."]] },
      { npc: "Хорошо, выбирайте. Если новая модель дороже, нужно будет доплатить.", options: [["Конечно, без проблем. Спасибо за помощь!", true, "Great ending."], ["Почему я должен платить?", false, "It's fair to pay the difference for a more expensive model."], ["Доплатить? Что это значит дороже?", false, "доплатить = to pay extra."]] }
    ], end: { ru: "Проблема решена! 🎧", en: "Problem solved!" } },
  { id: "d-b1-doctor", level: "B1", icon: "🩺", title: { ru: "Запись к врачу", en: "Booking a doctor's appointment" }, scene: { ru: "Вы звоните в поликлинику, чтобы записаться к врачу.", en: "You call a clinic to make an appointment." },
    steps: [
      { npc: "Поликлиника номер пять, регистратура. Слушаю.", options: [["Здравствуйте! Я хотел бы записаться к терапевту.", true, "записаться к + Dative."], ["Здравствуйте! Я хочу записаться у терапевта.", false, "записаться К врачу (Dative)."], ["Алло, кто это?", false, "She already said who she is."]] },
      { npc: "На какое число вам удобно?", options: [["Если можно, на четверг, после обеда.", true, "на + Accusative: на четверг."], ["В четверг, после обед.", false, "после + Genitive: после обеда."], ["Мне удобно число.", false, "She's asking WHICH date."]] },
      { npc: "В четверг есть время в пятнадцать тридцать. Ваша фамилия?", options: [["Отлично, подходит. Моя фамилия Ли.", true, "Good."], ["Подходит. Я фамилия Ли.", false, "Моя фамилия — Ли."], ["Нет, это рано.", false, "15:30 is after lunch — exactly what you asked for."]] },
      { npc: "Записала. Не забудьте взять полис и паспорт.", options: [["Хорошо, обязательно возьму. Спасибо!", true, "Natural."], ["Хорошо, я забуду.", false, "«I will forget» — the opposite of what she asked 🙂"], ["Что такое полис?", false, "полис = health insurance card. Good to know — but say thank you first."]] }
    ], end: { ru: "Вы записаны к врачу! 📅", en: "You're booked in!" } },
  { id: "d-b2-interview", level: "B2", icon: "💼", title: { ru: "Собеседование", en: "A job interview" }, scene: { ru: "Вы на собеседовании на должность менеджера проектов.", en: "You're at an interview for a project manager position." },
    steps: [
      { npc: "Расскажите немного о себе.", options: [["Я работаю в маркетинге пять лет, последние два года руковожу небольшой командой.", true, "руководить + Instrumental: командой."], ["Я работаю в маркетинге пять лет и руковожу небольшую команду.", false, "руководить чем? → Instrumental: командой."], ["Мне двадцать восемь лет, я люблю кошек.", false, "Too personal for a job interview — talk about experience."]] },
      { npc: "Почему вы хотите работать именно у нас?", options: [["Меня привлекает ваш подход к работе и возможность профессионального роста.", true, "привлекать + Accusative; возможность роста."], ["Потому что у вас большая зарплата.", false, "Honest, but better to talk about the company and growth."], ["Меня привлекают ваш подход.", false, "подход is singular → привлекает."]] },
      { npc: "Какой ваш главный недостаток?", options: [["Иногда я беру на себя слишком много задач, но учусь делегировать.", true, "A classic strong answer."], ["У меня нет недостатков.", false, "Sounds arrogant — interviewers don't like it."], ["Я часто опаздываю на работу.", false, "Honest, but a bad thing to say at an interview 🙂"]] },
      { npc: "Спасибо. Есть ли у вас вопросы к нам?", options: [["Да, расскажите, пожалуйста, как устроена работа в команде.", true, "Shows interest."], ["Нет, всё понятно, до свидания.", false, "Better to ask at least one question."], ["Да, когда я могу уйти в отпуск?", false, "Too early to ask about holidays 🙂"]] }
    ], end: { ru: "Вас пригласили на второй этап! 🚀", en: "You're invited to the next round!" } },
  { id: "d-b2-complaint", level: "B2", icon: "🔊", title: { ru: "Разговор с соседом", en: "Talking to a neighbour" }, scene: { ru: "Сосед сверху каждую ночь громко слушает музыку. Вы решили поговорить с ним.", en: "Your upstairs neighbour plays loud music every night. You decide to talk to him." },
    steps: [
      { npc: "Да? Что случилось?", options: [["Добрый вечер. Извините за беспокойство, я ваш сосед снизу.", true, "A polite opening."], ["Вы мешаете всему дому!", false, "Too aggressive for a first conversation."], ["Музыку выключи!", false, "Rude — use «вы» with a neighbour you don't know."]] },
      { npc: "Очень приятно. Чем могу помочь?", options: [["Дело в том, что по ночам у вас довольно громко играет музыка, и мне трудно заснуть.", true, "«Дело в том, что…» softens the complaint."], ["Дело в том, что у вас громкая музыку.", false, "Nominative: громкая музыка."], ["Ничем, просто зашёл.", false, "Then say why you came!"]] },
      { npc: "Ой, я не знал, что так слышно. Простите!", options: [["Ничего страшного. Может, после одиннадцати делать потише?", true, "Friendly suggestion with a concrete time."], ["Конечно, слышно! Вы что, глухой?", false, "Rude — he has already apologised."], ["Ничего страшно.", false, "The phrase is «ничего страшного» (Genitive)."]] },
      { npc: "Договорились. Спасибо, что сказали прямо.", options: [["Вам спасибо за понимание! Хорошего вечера.", true, "Perfect ending."], ["Пожалуйста, больше так не делайте!", false, "He already agreed — no need to repeat."], ["Спасибо за понимания!", false, "за + Accusative: за понимание."]] }
    ], end: { ru: "Мир с соседом сохранён! 🤝", en: "Peace with the neighbour!" } },
  { id: "d-c1-meeting", level: "C1", icon: "📊", title: { ru: "Рабочее совещание", en: "A work meeting" }, scene: { ru: "На совещании коллега предлагает решение, с которым вы не согласны.", en: "At a meeting, a colleague proposes a solution you disagree with." },
    steps: [
      { npc: "Я предлагаю перенести запуск проекта на март. Что скажете?", options: [["Понимаю логику, однако у меня есть опасения насчёт сроков.", true, "Diplomatic disagreement."], ["Это глупая идея.", false, "Too blunt for a meeting."], ["Я опасаюсь насчёт сроками.", false, "насчёт + Genitive: насчёт сроков."]] },
      { npc: "Какие именно?", options: [["Если мы сдвинем запуск, то рискуем потерять ключевого клиента.", true, "Clear argument with a consequence."], ["Если мы сдвинем запуск, то рискуем потерять ключевой клиент.", false, "потерять кого? → animate Accusative: ключевого клиента."], ["Ну, просто не нравится мне это.", false, "Give a concrete argument."]] },
      { npc: "Но команда не успеет к февралю.", options: [["Тогда, может быть, стоит привлечь дополнительных специалистов?", true, "A constructive alternative."], ["Это не моя проблема.", false, "Not a team player 🙂"], ["Тогда стоит привлечь дополнительные специалистов.", false, "Animate plural Accusative: дополнительных специалистов."]] },
      { npc: "Интересная мысль. Подготовите расчёт бюджета?", options: [["Да, к пятнице представлю предварительную оценку.", true, "Commitment with a deadline."], ["Да, к пятницу.", false, "к + Dative: к пятнице."], ["Нет, это не входит в мои обязанности.", false, "It was your idea — offer to take it on."]] }
    ], end: { ru: "Ваше предложение приняли! 🏅", en: "Your proposal was accepted!" } },
  { id: "d-c1-landlord", level: "C1", icon: "🏠", title: { ru: "Переговоры с арендодателем", en: "Negotiating with a landlord" }, scene: { ru: "Хозяйка квартиры хочет поднять арендную плату на 20%.", en: "Your landlady wants to raise the rent by 20%." },
    steps: [
      { npc: "Со следующего месяца аренда будет на двадцать процентов дороже.", options: [["Понимаю, цены растут, но двадцать процентов — довольно ощутимо. Можем обсудить?", true, "Acknowledge, then negotiate."], ["Это грабёж!", false, "Too emotional."], ["Хорошо.", false, "You can at least try to negotiate."]] },
      { npc: "А что вы предлагаете?", options: [["Я исправно плачу три года и готов подписать договор ещё на год, если повышение составит десять процентов.", true, "Strong argument + offer."], ["Я плачу исправно три года, поэтому не буду платить больше.", false, "Too categorical."], ["Я готов подписать договор ещё на годом.", false, "на + Accusative: на год."]] },
      { npc: "Десять маловато. Пятнадцать?", options: [["Давайте сойдёмся на двенадцати, и я сам покрашу стены в коридоре.", true, "A compromise with a bonus — nice!"], ["Давайте сойдёмся на двенадцать.", false, "сойтись на + Prepositional: на двенадцати."], ["Пятнадцать — нет, до свидания.", false, "You might lose the flat — keep negotiating."]] },
      { npc: "Договорились. Подготовлю дополнительное соглашение.", options: [["Отлично, спасибо за гибкость!", true, "Gracious ending."], ["Ну наконец-то.", false, "A bit rude after a good deal."], ["Спасибо за гибкостью!", false, "за + Accusative: за гибкость."]] }
    ], end: { ru: "Вы договорились! 🗝️", en: "Deal!" } },
  { id: "d-c2-debate", level: "C2", icon: "🎙️", title: { ru: "Дебаты на радио", en: "A radio debate" }, scene: { ru: "Вы участвуете в радиодебатах о том, нужно ли запрещать смартфоны в школах.", en: "You take part in a radio debate on banning smartphones in schools." },
    steps: [
      { npc: "Ваш оппонент утверждает, что запрет — единственный способ вернуть детям концентрацию. Ваша позиция?", options: [["При всём уважении к коллеге, запрет решает симптом, а не причину.", true, "Polite yet sharp — a debating classic."], ["Коллега, вы ничего не понимаете.", false, "Personal attack — you lose the audience."], ["При всём уважения к коллеге…", false, "при + Prepositional: при всём уважении."]] },
      { npc: "А что же тогда причина?", options: [["Отсутствие навыков цифровой гигиены, которым школа, увы, не учит.", true, "Precise and argued."], ["Отсутствие навыков цифровой гигиены, которых школа не учит.", false, "учить чему? → Dative: которым."], ["Ну, телефоны просто интересные.", false, "Too vague for a debate."]] },
      { npc: "Но разве не проще убрать соблазн?", options: [["Проще — не значит эффективнее: во взрослой жизни соблазн никто не уберёт.", true, "Elegant counter-argument."], ["Проще — значит лучше.", false, "That concedes the point."], ["Проще не значит эффектнее.", false, "эффективнее (efficient), not эффектнее (more striking)."]] },
      { npc: "Ваше заключительное слово.", options: [["Школа должна не ограждать от мира, а учить жить в нём осмысленно.", true, "A strong closing line."], ["Всё, я сказал.", false, "Not a closing statement 🙂"], ["Школа должна не ограждать от мира, а учить жить в нём осмысленный.", false, "Adverb needed: осмысленно."]] }
    ], end: { ru: "Аудитория на вашей стороне! 👏", en: "The audience is on your side!" } },
  { id: "d-c2-editor", level: "C2", icon: "✒️", title: { ru: "Разговор с редактором", en: "A talk with an editor" }, scene: { ru: "Редактор журнала просит вас сократить вашу статью вдвое.", en: "A magazine editor asks you to cut your article in half." },
    steps: [
      { npc: "Статья блестящая, но в номер влезет только половина. Сможете сократить?", options: [["Попробую, хотя, признаться, каждое слово выстрадано.", true, "Ironic, polite, idiomatic."], ["Нет, ни слова не уберу.", false, "Too rigid — negotiate."], ["Попробую, хотя каждая слово выстрадана.", false, "слово is neuter: каждое слово выстрадано."]] },
      { npc: "Понимаю. Может, убрать исторический экскурс?", options: [["Без него теряется контекст, но его можно ужать до одного абзаца.", true, "Compromise with a reason."], ["Без него теряется контекста.", false, "теряется (что?) контекст — Nominative."], ["Да, убирайте что хотите.", false, "You'd lose control of your text."]] },
      { npc: "Хорошо. И заголовок длинноват.", options: [["Тогда предлагаю «Город, который помнит» — коротко и, по-моему, точно.", true, "Concrete proposal."], ["Тогда придумайте сами.", false, "Better to keep the creative control."], ["Предлагаю «Город, которая помнит».", false, "город is masculine → который."]] },
      { npc: "Отлично. Жду текст к понедельнику.", options: [["Договорились, пришлю к утру понедельника.", true, "к + Dative: к утру."], ["Договорились, пришлю к утро понедельника.", false, "к + Dative: к утру."], ["А можно к следующему месяцу?", false, "The issue won't wait 🙂"]] }
    ], end: { ru: "Статья выходит в следующем номере! 📰", en: "Your article is in the next issue!" } }
];
