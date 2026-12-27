/* ===== New topics — B1 & B2 (Dec 2026) ===== */

/* ---------- B1: -то / -нибудь / кое- ---------- */
topic({ id: "b1-indefinite", level: "B1", icon: "❓",
  title: { en: "Someone, anything: кто-то, кто-нибудь, кое-кто", ru: "Кто-то, кто-нибудь, кое-кто" },
  ins: { en: "Choose the correct word.", ru: "Выберите правильное слово." },
  tip: { en: "-то = a real, specific person or thing, but I don't know (or don't say) which: Кто-то звонил. -нибудь = any, it doesn't matter which — in questions, requests, the future: Купи что-нибудь. Ты кого-нибудь видел? кое- = I know, but I'm not telling yet: Я кое-что купил.",
         ru: "-то — конкретное, но неизвестное: кто-то звонил. -нибудь — любое, неважно какое: в вопросах, просьбах, будущем. кое- — знаю, но не говорю." },
  items: [
    EN(M("___ звонил тебе, пока тебя не было.", ["Кто-то", "Кто-нибудь"], "A real person called, we don't know who → -то."), "Someone called you while you were out."),
    EN(M("Мне ___ звонил, пока меня не было?", ["кто-нибудь", "кое-кто"], "A question about anyone at all → -нибудь."), "Did anyone call me while I was out?"),
    EN(M("Купи ___ на ужин.", ["что-нибудь", "что-то"], "A request, anything will do → -нибудь."), "Buy something for dinner."),
    EN(M("Я ___ слышал об этом, но не помню где.", ["где-то", "где-нибудь"], "A real place in the past → -то."), "I heard about it somewhere, but I don't remember where."),
    EN(M("Давай поедем ___ летом.", ["куда-нибудь", "куда-то"], "A suggestion, any place → -нибудь."), "Let's go somewhere in the summer."),
    EN(M("Он ___ ушёл, его нет дома.", ["куда-то", "куда-нибудь"], "He really went to some place → -то."), "He's gone off somewhere, he isn't at home."),
    EN(M("Мне надо тебе ___ сказать. (I know what — I'll tell you soon)", ["кое-что", "что-нибудь"], "I know exactly what, but I'm not saying yet → кое-."), "I need to tell you something."),
    EN(M("У тебя есть ___ поесть?", ["что-нибудь", "кое-что"], "A question, anything at all → -нибудь."), "Do you have anything to eat?"),
    EN(M("___ оставил здесь сумку.", ["Кто-то", "Кто-нибудь"], "A real fact: someone left it → -то."), "Someone left a bag here."),
    EN(M("Ты ___ был в Японии?", ["когда-нибудь", "когда-то"], "«Ever» in a question → когда-нибудь."), "Have you ever been to Japan?"),
    EN(M("___ здесь была деревня.", ["Когда-то", "Когда-нибудь"], "«Once, long ago» → когда-то."), "There used to be a village here."),
    EN(M("Я ___ обязательно поеду в Сибирь.", ["когда-нибудь", "когда-то"], "«Some day» in the future → когда-нибудь."), "Some day I'll definitely go to Siberia."),
    EN(M("Он сегодня ___ странно говорит.", ["как-то", "как-нибудь"], "A real manner we can't describe → как-то."), "He's talking kind of strangely today."),
    EN(M("Спроси ___ , где метро.", ["кого-нибудь", "кого-то"], "Ask anyone → -нибудь."), "Ask someone where the metro is."),
    EN(M("Я встретил ___ из нашего класса. Угадай кого!", ["кое-кого", "кого-нибудь"], "I know who, but I'm not telling yet → кое-."), "I met someone from our class. Guess who!"),
    EN(I("Ты ___ понял? (anything)", "что-нибудь", "Question → -нибудь."), "Did you understand anything?"),
    EN(I("___ стучит в дверь. (someone)", "Кто-то", "A real person is knocking → -то."), "Someone is knocking at the door."),
    EN(I("Давай съедим ___ вкусное. (something, anything)", "что-нибудь", "A suggestion → -нибудь."), "Let's eat something tasty."),
    O("Мне кто-то звонил утром.", "Someone called me in the morning."),
    O("Ты когда-нибудь был в Москве?", "Have you ever been to Moscow?")
  ]
});
theory("b1-indefinite", [
  H("Three little additions"),
  CARDS([
    ["-то", "It exists, but I don't know / don't say which.<br><b>Кто-то</b> звонил. Он <b>куда-то</b> ушёл."],
    ["-нибудь", "Any — it doesn't matter which.<br>Купи <b>что-нибудь</b>. Ты <b>кого-нибудь</b> видел?"],
    ["кое-", "I know, but I'm not telling (yet).<br>Я <b>кое-что</b> купил тебе!"]
  ]),
  H("Where you usually meet them"),
  TBL(["-то", "-нибудь"], [
    ["past and present facts: Кто-то пришёл.", "questions: Кто-нибудь пришёл?"],
    ["", "requests and commands: Скажи что-нибудь!"],
    ["", "the future, plans: Я когда-нибудь поеду в Японию."]
  ]),
  H("The whole family"),
  TBL(["", "-то", "-нибудь"], [
    ["кто", "кто-то — someone", "кто-нибудь — anyone"],
    ["что", "что-то — something", "что-нибудь — anything"],
    ["где", "где-то — somewhere", "где-нибудь — anywhere"],
    ["куда", "куда-то", "куда-нибудь"],
    ["когда", "когда-то — once, long ago", "когда-нибудь — ever / some day"],
    ["как", "как-то — somehow", "как-нибудь — some way, any way"]
  ]),
  NOTE("They decline like кто and что: <b>кого</b>-то, <b>кому</b>-нибудь, <b>чем</b>-то, о <b>ком</b>-нибудь.")
]);

/* ---------- B1: некого, нечего, некогда ---------- */
topic({ id: "b1-nekogo", level: "B1", icon: "🌀",
  title: { en: "Nothing to do, no time: нечего, некогда, негде", ru: "Нечего, некогда, негде, некого" },
  ins: { en: "Choose the correct word.", ru: "Выберите правильное слово." },
  tip: { en: "не + question word + infinitive = «there is nothing / no one / no time / nowhere to…»: Мне нечего делать. Мне некогда. Негде сесть. The stress is on НЕ, and there is no second «не». Compare: Я ничего не делаю (ни- + не + verb).",
         ru: "Мне нечего делать, некогда, негде, некуда, некого + инфинитив. Не путать с ничего не, никогда не, нигде не." },
  items: [
    EN(M("Мне ___ делать, мне скучно.", ["нечего", "ничего"], "There is nothing to do → нечего + infinitive."), "I have nothing to do, I'm bored."),
    EN(M("Я ___ не делаю.", ["ничего", "нечего"], "With a conjugated verb + не → ничего."), "I'm not doing anything."),
    EN(M("Мне ___ отдыхать, у меня много работы.", ["некогда", "никогда"], "No time to → некогда."), "I have no time to rest, I have a lot of work."),
    EN(M("Я ___ не был в Африке.", ["никогда", "некогда"], "Never + не + verb → никогда."), "I've never been to Africa."),
    EN(M("Здесь ___ сидеть: все места заняты.", ["негде", "нигде"], "No place to → негде + infinitive."), "There's nowhere to sit here: all the seats are taken."),
    EN(M("Я ___ не могу найти ключи.", ["нигде", "негде"], "Nowhere + не + verb → нигде."), "I can't find my keys anywhere."),
    EN(M("Нам ___ идти: всё закрыто.", ["некуда", "никуда"], "Nowhere to go → некуда."), "We have nowhere to go: everything is closed."),
    EN(M("Не волнуйся, я ___ не пойду.", ["никуда", "некуда"], "Not going anywhere → никуда не."), "Don't worry, I'm not going anywhere."),
    EN(M("Мне ___ спросить: рядом никого нет.", ["некого", "никого"], "No one to ask → некого."), "There's no one I can ask: there's nobody around."),
    EN(M("Я ___ не видел.", ["никого", "некого"], "Didn't see anyone → никого не."), "I didn't see anyone."),
    EN(M("Вчера мне ___ было позвонить.", ["некому", "никому"], "No one to call (dative) → некому."), "Yesterday I had no one to call."),
    EN(M("Мне не с ___ поговорить.", ["кем", "кого"], "With a preposition it goes between НЕ and the word: не с кем."), "I have no one to talk to."),
    EN(M("Нам не о ___ говорить.", ["чем", "что"], "не о чем (prepositional)."), "We have nothing to talk about."),
    EN(M("Завтра мне ___ будет гулять: я работаю.", ["некогда", "никогда"], "Future: мне некогда будет."), "Tomorrow I won't have time to go for a walk: I'm working."),
    EN(M("Who does the action in «Ему нечего читать»?", ["ему — dative", "он — nominative"], "The person is always in the dative: мне, тебе, ему…"), "He has nothing to read."),
    EN(I("Мне ___ надеть! (nothing to)", "нечего", "Nothing to wear → нечего."), "I have nothing to wear!"),
    EN(I("Ей ___ звонить тебе. (no time to)", "некогда", "No time → некогда."), "She has no time to call you."),
    EN(I("В комнате ___ поставить шкаф. (no place to)", "негде", "No place → негде."), "There's no room to put the wardrobe."),
    O("Мне не с кем пойти в кино.", "I have no one to go to the cinema with."),
    O("Вчера мне было нечего делать.", "Yesterday I had nothing to do.")
  ]
});
theory("b1-nekogo", [
  H("«There is nothing to do»"),
  FLOW(["who? (dative)", "не + question word", "infinitive"]),
  EX([["Мне <b>не</b>чего делать.", "I have nothing to do."], ["Ему <b>не</b>когда отдыхать.", "He has no time to rest."], ["Нам <b>не</b>где жить.", "We have nowhere to live."]]),
  TBL(["Word", "Meaning", "Example"], [
    ["не́кого", "no one (to)", "Мне некого спросить."],
    ["не́чего", "nothing (to)", "Нечего делать."],
    ["не́когда", "no time (to)", "Мне некогда."],
    ["не́где", "no place (to)", "Негде сесть."],
    ["не́куда", "nowhere (to go)", "Некуда идти."]
  ]),
  NOTE("The stress is always on <b>НЕ</b>. Past: было (Мне было некогда). Future: будет (Мне будет нечего делать)."),
  H("Don't mix them up with НИ-"),
  TBL(["НЕ-: there is nothing to…", "НИ- … НЕ: not … any"], [
    ["Мне <b>нечего</b> читать.", "Я <b>ничего не</b> читаю."],
    ["Мне <b>некогда</b>.", "Я <b>никогда не</b> опаздываю."],
    ["Здесь <b>негде</b> сесть.", "Я <b>нигде не</b> был."]
  ]),
  WARN("With a preposition, it goes in the middle: не <b>с</b> кем, не <b>о</b> чем, не <b>к</b> кому.")
]);

/* ---------- B1: confusing verbs ---------- */
topic({ id: "b1-confusing-verbs", level: "B1", icon: "🧲",
  title: { en: "Confusing verbs: сказать / рассказать, знать / уметь, надеть / одеть", ru: "Трудные глаголы: сказать / рассказать, знать / уметь" },
  ins: { en: "Choose the correct verb.", ru: "Выберите правильный глагол." },
  tip: { en: "говорить = speak, talk (a language, the process). сказать = say (one phrase). рассказать = tell (a story), о + prep. знать = know (a fact); уметь = know how to (a skill). надеть = put on (clothes on yourself); одеть = dress (someone). играть в + game; играть на + instrument. смотреть = watch, look at; видеть = see.",
         ru: "говорить / сказать / рассказать, знать / уметь, надеть / одеть, играть в / на, смотреть / видеть." },
  items: [
    EN(M("Он хорошо ___ по-русски.", ["говорит", "сказал", "рассказывает"], "Speak a language → говорить."), "He speaks Russian well."),
    EN(M("Что ты ___ ? Я не услышал.", ["сказал", "рассказал"], "One phrase → сказать."), "What did you say? I didn't hear."),
    EN(M("___ нам о своей поездке!", ["Расскажи", "Скажи", "Говори"], "Tell a story about something → рассказать о."), "Tell us about your trip!"),
    EN(M("Он ___ мне, что придёт.", ["сказал", "рассказал"], "Pass on one piece of information → сказать."), "He told me that he would come."),
    EN(M("Я ___ , где он живёт.", ["знаю", "умею"], "A fact → знать."), "I know where he lives."),
    EN(M("Ты ___ плавать?", ["умеешь", "знаешь"], "A skill → уметь + infinitive."), "Can you swim?"),
    EN(M("Она ___ три языка.", ["знает", "умеет"], "Know a language → знать язык."), "She knows three languages."),
    EN(M("Я не ___ готовить.", ["умею", "знаю"], "A skill → уметь."), "I can't cook."),
    EN(M("___ шапку, на улице холодно!", ["Надень", "Одень"], "On yourself → надеть."), "Put a hat on, it's cold outside!"),
    EN(M("Мама ___ ребёнка и пошла гулять.", ["одела", "надела"], "Dress someone → одеть."), "Mum dressed the child and went out for a walk."),
    EN(M("Он ___ новую рубашку.", ["надел", "одел"], "Clothes on himself → надеть."), "He put on a new shirt."),
    EN(M("Я играю ___ футбол.", ["в", "на"], "A game or sport → играть в + accusative."), "I play football."),
    EN(M("Она играет ___ гитаре.", ["на", "в"], "An instrument → играть на + prepositional."), "She plays the guitar."),
    EN(M("Дети играют ___ компьютерные игры.", ["в", "на"], "Games → в."), "The children play computer games."),
    EN(M("Ты играешь ___ пианино?", ["на", "в"], "An instrument → на."), "Do you play the piano?"),
    EN(M("Весь вечер я ___ фильмы.", ["смотрел", "видел"], "Watch (an activity) → смотреть."), "I watched films all evening."),
    EN(M("Ты ___ мои очки? Не могу их найти.", ["видел", "смотрел"], "Notice, see → видеть."), "Have you seen my glasses? I can't find them."),
    EN(I("___ куртку! (put on — imperative, ты)", "Надень", "On yourself → надеть → надень."), "Put your jacket on!"),
    O("Расскажите, пожалуйста, о себе.", "Please tell us about yourself."),
    O("Он умеет играть на гитаре.", "He can play the guitar.")
  ]
});
theory("b1-confusing-verbs", [
  H("Speak, say or tell?"),
  TBL(["Verb", "Meaning", "Example"], [
    ["<b>говорить</b>", "speak, talk (process, a language)", "Он говорит по-русски. Мы долго говорили."],
    ["<b>сказать</b>", "say (one phrase, a fact)", "Он сказал, что придёт. Скажи «да»!"],
    ["<b>рассказать</b> о + prep.", "tell (a story, in detail)", "Расскажи о поездке."]
  ]),
  H("Know or know how?"),
  CARDS([["знать", "a fact or a language:<br>Я знаю ответ. Она знает три языка."], ["уметь + infinitive", "a skill:<br>Я умею плавать. Ты умеешь готовить?"]]),
  H("Put on or dress?"),
  CARDS([["надеть что?", "clothes on yourself:<br>Надень шапку!"], ["одеть кого?", "dress someone:<br>Мама одела ребёнка."]]),
  NOTE("Memory trick: <b>Надеть одежду, одеть Надежду</b> — put on clothes, dress Nadezhda."),
  H("Play: в or на?"),
  TBL(["играть <b>в</b> + accusative", "играть <b>на</b> + prepositional"], [["games and sports: в футбол, в шахматы, в карты", "instruments: на гитаре, на пианино, на скрипке"]]),
  H("Watch or see?"),
  EX([["смотреть фильм, смотреть на море", "watch, look at (on purpose)"], ["видеть друга, видеть ошибку", "see, notice"]])
]);

/* ---------- B1: cause ---------- */
topic({ id: "b1-cause", level: "B1", icon: "🔗",
  title: { en: "Why? Because of: из-за, благодаря, от, по", ru: "Причина: из-за, благодаря, от, по" },
  ins: { en: "Choose the correct word or form.", ru: "Выберите правильное слово или форму." },
  tip: { en: "благодаря + dative = thanks to (good result): благодаря другу. из-за + genitive = because of (bad result): из-за дождя. от + genitive = from a physical or emotional state (you can't control it): дрожать от холода, плакать от радости. по + dative = by mistake, for official reasons: по ошибке, по болезни.",
         ru: "благодаря + Д. (хорошо), из-за + Р. (плохо), от + Р. (состояние), по + Д. (по ошибке, по болезни)." },
  items: [
    EN(M("___ дождя мы не поехали на пикник.", ["Из-за", "Благодаря"], "A bad result → из-за."), "Because of the rain we didn't go on the picnic."),
    EN(M("___ другу я нашёл работу.", ["Благодаря", "Из-за"], "A good result → благодаря."), "Thanks to a friend I found a job."),
    EN(M("Он дрожал ___ холода.", ["от", "из-за", "благодаря"], "A physical reaction → от."), "He was shaking with cold."),
    EN(M("Она заплакала ___ радости.", ["от", "из-за"], "An emotion → от."), "She cried with joy."),
    EN(M("Я взял твою сумку ___ ошибке.", ["по", "от", "из-за"], "By mistake → по ошибке."), "I took your bag by mistake."),
    EN(M("Его не было на работе ___ болезни.", ["по", "от"], "Official reason → по болезни."), "He was off work due to illness."),
    EN(M("Благодаря ___ я сдал экзамен. (твоя помощь)", ["твоей помощи", "твою помощь", "твоей помощью"], "благодаря + dative."), "Thanks to your help I passed the exam."),
    EN(M("Из-за ___ мы опоздали. (пробка)", ["пробки", "пробке", "пробку"], "из-за + genitive."), "We were late because of a traffic jam."),
    EN(M("Я не пришёл, ___ был болен.", ["потому что", "поэтому"], "Cause comes next → потому что."), "I didn't come because I was ill."),
    EN(M("Я был болен, ___ не пришёл.", ["поэтому", "потому что"], "Result comes next → поэтому."), "I was ill, so I didn't come."),
    EN(M("___ сильного ветра отменили рейс.", ["Из-за", "Благодаря", "От"], "A bad result → из-за."), "The flight was cancelled because of a strong wind."),
    EN(M("Он покраснел ___ стыда.", ["от", "по", "благодаря"], "An emotion → от."), "He blushed with shame."),
    EN(M("___ новым технологиям жизнь стала проще.", ["Благодаря", "Из-за"], "A good result → благодаря."), "Thanks to new technologies life has become easier."),
    EN(M("Почему ты не спишь? — ___ кофе!", ["Из-за", "Благодаря"], "A bad result → из-за."), "Why aren't you sleeping? — Because of the coffee!"),
    EN(M("___ шёл дождь, мы остались дома.", ["Так как", "Поэтому"], "«Since» can start a sentence → так как."), "Since it was raining, we stayed at home."),
    EN(I("Я опоздал из-за ___ . (автобус)", "автобуса", "из-за + genitive."), "I was late because of the bus."),
    EN(I("Благодаря ___ я понял правило. (учитель)", "учителю", "благодаря + dative."), "Thanks to the teacher I understood the rule."),
    EN(I("Я умираю ___ скуки!", "от", "A state → от."), "I'm dying of boredom!"),
    O("Из-за плохой погоды рейс задержали.", "The flight was delayed because of bad weather."),
    O("Благодаря тебе я выучил русский.", "Thanks to you I learned Russian.")
  ]
});
theory("b1-cause", [
  H("Four ways to say «because of»"),
  TBL(["Word", "Case", "When", "Example"], [
    ["<b>благодаря</b>", "dative", "thanks to — good result", "благодаря другу, благодаря помощи"],
    ["<b>из-за</b>", "genitive", "because of — bad result", "из-за дождя, из-за пробки"],
    ["<b>от</b>", "genitive", "a physical or emotional reaction", "дрожать от холода, плакать от радости"],
    ["<b>по</b>", "dative", "fixed phrases, official", "по ошибке, по болезни, по просьбе"]
  ]),
  NOTE("Ask yourself: is the result good or bad? Good → <b>благодаря</b>. Bad → <b>из-за</b>. Can't control it (cold, joy, fear) → <b>от</b>."),
  H("With a whole sentence"),
  EX([["Я не пришёл, <b>потому что</b> был болен.", "…because I was ill. (cause)"], ["Я был болен, <b>поэтому</b> не пришёл.", "…so I didn't come. (result)"], ["<b>Так как</b> шёл дождь, мы остались дома.", "Since it was raining… (can start a sentence)"]]),
  WARN("A sentence can't start with «потому что» when you explain the reason first. Use <b>так как</b>: Так как было поздно, мы поехали домой.")
]);

/* ---------- B1: diminutives ---------- */
topic({ id: "b1-diminutives", level: "B1", icon: "😊",
  title: { en: "Diminutives: домик, мамочка, солнышко", ru: "Уменьшительные суффиксы" },
  ins: { en: "Choose the diminutive form.", ru: "Выберите уменьшительную форму." },
  tip: { en: "Russians use diminutives all the time — for small things, to sound warm, friendly or polite. Masculine: -ик, -чик, -ок (домик, стаканчик, сынок). Feminine: -к(а), -очк(а), -ечк(а) (ручка, мамочка). Neuter: -ко, -ышко (окошко, солнышко). The consonant can change: г → ж (нога → ножка), к → ч (рука → ручка).",
         ru: "-ик, -чик, -ок; -к(а), -очк(а), -ечк(а); -ко, -ышко. г → ж, к → ч." },
  items: [
    EN(M("дом → ___", ["домик", "домка", "домочка"], "Masculine → -ик."), "a little house"),
    EN(M("мама → ___", ["мамочка", "мамик", "мамко"], "Feminine → -очка."), "mummy"),
    EN(M("кошка → ___ (a very small cat)", ["кошечка", "кошик", "кошкочка"], "-ка → -ечка."), "kitty"),
    EN(M("стол → ___", ["столик", "столка", "столочек"], "Masculine → -ик."), "a little table"),
    EN(M("солнце → ___", ["солнышко", "солнчик", "солнка"], "Neuter → -ышко."), "sunshine (lovely sun)"),
    EN(M("вода → ___", ["водичка", "водик", "водко"], "Feminine → -ичка."), "a little water"),
    EN(M("сын → ___", ["сынок", "сынка", "сынчик"], "Masculine → -ок."), "sonny"),
    EN(M("Анна → ___", ["Анечка", "Анник", "Аннка"], "A tender form of the name."), "Annie (tender)"),
    EN(M("«Подождите ___ !» (just a moment — polite)", ["минуточку", "минутик", "минутка"], "минута → минуточка (accusative: минуточку)."), "Just a moment, please!"),
    EN(M("Why does a waiter say «Ваш чаёк»?", ["to sound warm and friendly", "because the tea is very small", "it's a mistake"], "Diminutives often show warmth, not size."), "Your tea"),
    EN(M("тёплый → ___ (nice and warm)", ["тёпленький", "тёплочка", "тёплик"], "Adjectives → -еньк-."), "nice and warm"),
    EN(M("рука → ___", ["ручка", "рукка", "рукик"], "к → ч before -к-."), "a little hand"),
    EN(M("нога → ___", ["ножка", "ногка", "ногочка"], "г → ж before -к-."), "a little leg"),
    EN(M("книга → ___", ["книжка", "книгка", "книгочка"], "г → ж."), "a little book"),
    EN(M("окно → ___", ["окошко", "окник", "окнышко"], "Neuter → -ошко."), "a little window"),
    EN(M("Which word is NOT a diminutive today?", ["бабушка", "домик", "ложечка"], "«Бабушка» is simply «grandma» now."), "grandma"),
    EN(M("немного → ___ (a little bit, softer)", ["немножко", "немнога", "немножок"], "немного → немножко."), "a little bit"),
    EN(I("брат → ___ (little brother, -ик)", "братик", "брат + -ик."), "little brother"),
    EN(I("сестра → ___ (little sister, -ичка)", "сестричка", "сестра → сестричка."), "little sister"),
    O("Можно мне ещё кусочек торта?", "Could I have another little piece of cake?")
  ]
});
theory("b1-diminutives", [
  H("Why Russians love them"),
  P("A diminutive can mean that something is small — but much more often it just sounds warm, kind or polite. You'll hear them everywhere: in shops, cafés, at home."),
  EX([["Подождите минут<b>очку</b>!", "Just a moment! (polite)"], ["Хотите чай<b>ку</b>?", "Would you like some tea? (friendly)"], ["Ма<b>мочка</b>, я тебя люблю!", "Mummy, I love you!"]]),
  H("The most common suffixes"),
  TBL(["Gender", "Suffix", "Examples"], [
    ["masculine", "-ик, -чик, -ок", "дом → дом<b>ик</b>, стакан → стакан<b>чик</b>, сын → сын<b>ок</b>"],
    ["feminine", "-к(а), -очк(а), -ечк(а), -ичк(а)", "мама → мам<b>очка</b>, кошка → кош<b>ечка</b>, вода → вод<b>ичка</b>"],
    ["neuter", "-ко, -ышко, -ечко", "окно → окош<b>ко</b>, солнце → солн<b>ышко</b>, место → мест<b>ечко</b>"],
    ["adjectives", "-еньк-, -оньк-", "тёплый → тёпл<b>еньк</b>ий, лёгкий → лёг<b>оньк</b>ий"]
  ]),
  WARN("Sounds change: г → <b>ж</b> (нога → но<b>ж</b>ка, книга → кни<b>ж</b>ка), к → <b>ч</b> (рука → ру<b>ч</b>ка)."),
  NOTE("Some diminutives have become ordinary words with their own meaning: <b>ручка</b> (pen), <b>бабушка</b> (grandma), <b>ложка</b> (spoon), <b>сырок</b> (a sweet curd snack).")
]);

/* ---------- B1: names & surnames ---------- */
topic({ id: "b1-names", level: "B1", icon: "🪪",
  title: { en: "Names and surnames in cases: Анна Иванова, Пушкин", ru: "Склонение имён и фамилий" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "First names change like nouns: Анна → у Анны, к Анне. Surnames in -ов, -ев, -ин: masculine → Иванова, Иванову, Ивановым (instr.), об Иванове; feminine Иванова → Ивановой in all other cases (acc. Иванову). Surnames in -ко (Шевченко) don't change. Foreign female names ending in a consonant (Кэтрин) don't change.",
         ru: "Иванов — Иванова — Иванову — Ивановым — об Иванове. Иванова — Ивановой (вин. Иванову). Шевченко не склоняется." },
  items: [
    EN(M("Я позвоню ___ . (Анна)", ["Анне", "Анны", "Анну"], "позвонить кому? → dative."), "I'll call Anna."),
    EN(M("Мы были у ___ . (Иван)", ["Ивана", "Иваном", "Ивану"], "у + genitive."), "We were at Ivan's."),
    EN(M("Я говорил с ___ . (Мария)", ["Марией", "Марии", "Марию"], "с + instrumental."), "I talked to Maria."),
    EN(M("Это книга ___ . (Пушкин)", ["Пушкина", "Пушкину", "Пушкиным"], "Whose? → genitive: Пушкина."), "This is a book by Pushkin."),
    EN(M("Мы читаем статью о ___ . (Пушкин)", ["Пушкине", "Пушкиным", "Пушкина"], "о + prepositional."), "We're reading an article about Pushkin."),
    EN(M("Я знаю ___ . (Анна Иванова)", ["Анну Иванову", "Анну Ивановой", "Анна Иванова"], "Accusative: both get -у."), "I know Anna Ivanova."),
    EN(M("Я разговаривал с ___ . (Анна Иванова)", ["Анной Ивановой", "Анну Иванову", "Анной Ивановою"], "A female -ова surname → -ой."), "I talked to Anna Ivanova."),
    EN(M("Подарок для ___ . (Сергей Петров)", ["Сергея Петрова", "Сергею Петрову", "Сергей Петров"], "для + genitive."), "A present for Sergei Petrov."),
    EN(M("Я дал книгу ___ . (Сергей Петров)", ["Сергею Петрову", "Сергея Петрова", "Сергеем Петровым"], "дать кому? → dative."), "I gave the book to Sergei Petrov."),
    EN(M("Мы встретились с ___ . (Сергей Петров)", ["Сергеем Петровым", "Сергеем Петровом", "Сергея Петрова"], "-ов surname in the instrumental → -ым (like an adjective)."), "We met Sergei Petrov."),
    EN(M("Письмо от ___ . (Ольга Шевченко)", ["Ольги Шевченко", "Ольги Шевченки", "Ольги Шевченкой"], "Surnames in -ко never change."), "A letter from Olga Shevchenko."),
    EN(M("Я видел ___ . (Майкл)", ["Майкла", "Майкл", "Майклу"], "Foreign male names ending in a consonant change."), "I saw Michael."),
    EN(M("Я видел ___ . (Кэтрин)", ["Кэтрин", "Кэтрину", "Кэтрины"], "Foreign female names ending in a consonant don't change."), "I saw Catherine."),
    EN(M("Мы были в гостях у ___ . (the Ivanovs)", ["Ивановых", "Ивановов", "Ивановым"], "In the plural, surnames change like adjectives."), "We visited the Ivanovs."),
    EN(M("Я позвонил ___ . (Игорь)", ["Игорю", "Игоря", "Игорем"], "-ь → -ю in the dative."), "I called Igor."),
    EN(I("Я учусь у ___ . (Амина)", "Амины", "у + genitive: Амина → Амины."), "I study with Amina."),
    EN(I("Это подарок от ___ . (Дмитрий Смирнов)", "Дмитрия Смирнова", "от + genitive."), "This is a present from Dmitry Smirnov."),
    EN(I("Мы говорили о ___ . (Толстой)", "Толстом", "A surname that looks like an adjective changes like one: о Толстом."), "We talked about Tolstoy."),
    O("Я долго разговаривал с Анной Петровой.", "I talked to Anna Petrova for a long time."),
    O("Мы читали рассказ Чехова.", "We read a story by Chekhov.")
  ]
});
theory("b1-names", [
  H("First names change like nouns"),
  EX([["Анна → у Анн<b>ы</b>, к Анн<b>е</b>, с Анн<b>ой</b>", "like «мама»"], ["Иван → у Иван<b>а</b>, к Иван<b>у</b>, с Иван<b>ом</b>", "like «брат»"], ["Игорь → у Игор<b>я</b>, к Игор<b>ю</b>, с Игор<b>ем</b>", "like «словарь»"]]),
  H("Surnames in -ов, -ев, -ин"),
  TBL(["Case", "Masculine", "Feminine"], [
    ["Nominative", "Иванов", "Иванова"],
    ["Genitive", "Иванов<b>а</b>", "Иванов<b>ой</b>"],
    ["Dative", "Иванов<b>у</b>", "Иванов<b>ой</b>"],
    ["Accusative", "Иванов<b>а</b>", "Иванов<b>у</b>"],
    ["Instrumental", "Иванов<b>ым</b>", "Иванов<b>ой</b>"],
    ["Prepositional", "об Иванов<b>е</b>", "об Иванов<b>ой</b>"]
  ]),
  NOTE("The feminine form is easy: <b>-ой</b> everywhere, <b>-у</b> only in the accusative. Plural (the Ivanovs): Иванов<b>ы</b>, у Иванов<b>ых</b>, к Иванов<b>ым</b>."),
  H("Which names don't change?"),
  CARDS([
    ["-ко, -о, -их, -ых", "Шевченко, Черных: у Шевченко, с Черных"],
    ["foreign women + consonant", "Кэтрин, Элизабет: с Кэтрин"],
    ["foreign names in a vowel", "Гюго, Дюма: о Гюго (but Анна, Маша do change)"]
  ]),
  WARN("Foreign <b>men's</b> names ending in a consonant DO change: Майкл → с Майкл<b>ом</b>, Джон → у Джон<b>а</b>.")
]);

/* ---------- B1: purpose ---------- */
topic({ id: "b1-purpose", level: "B1", icon: "🎯",
  title: { en: "Purpose: чтобы, для, за", ru: "Цель: чтобы, для, за" },
  ins: { en: "Choose the correct word or form.", ru: "Выберите правильное слово или форму." },
  tip: { en: "чтобы + infinitive when it's the same person: Я пришёл, чтобы помочь. чтобы + past tense when it's a different person: Я хочу, чтобы ты пришёл. для + genitive = for whom / for what: подарок для мамы. за + instrumental after motion verbs = to go and get: сходить за хлебом.",
         ru: "чтобы + инфинитив (тот же человек), чтобы + прошедшее (другой человек), для + Р., пойти за + Т." },
  items: [
    EN(M("Я пришёл, ___ помочь тебе.", ["чтобы", "что", "для"], "Purpose → чтобы."), "I came to help you."),
    EN(M("Мама говорит, ___ я надел шапку.", ["чтобы", "что"], "A wish or request → чтобы + past."), "Mum says I should put on a hat."),
    EN(M("Он сказал, ___ уже поздно.", ["что", "чтобы"], "A fact → что."), "He said that it was already late."),
    EN(M("Я хочу, ___ ты пришёл.", ["чтобы", "что"], "A wish about another person → чтобы."), "I want you to come."),
    EN(M("Я хочу, чтобы ты ___ .", ["пришёл", "придёшь", "прийти"], "Different person → past tense after чтобы."), "I want you to come."),
    EN(M("Я учу русский, чтобы ___ в России.", ["работать", "работаю", "работал"], "Same person → infinitive."), "I'm learning Russian to work in Russia."),
    EN(M("Это подарок ___ мамы.", ["для", "за", "чтобы"], "For whom → для + genitive."), "This is a present for Mum."),
    EN(M("Сходи ___ хлебом.", ["за", "для"], "Go and get → за + instrumental."), "Go and get some bread."),
    EN(M("Я зашёл в аптеку ___ лекарством.", ["за", "для"], "Go and get → за."), "I popped into the pharmacy for some medicine."),
    EN(M("Учитель попросил, чтобы мы ___ текст.", ["прочитали", "прочитаем", "прочитать"], "Different person → past."), "The teacher asked us to read the text."),
    EN(M("Купи молоко ___ кофе.", ["для", "за"], "For what purpose → для."), "Buy milk for the coffee."),
    EN(M("___ получить визу, нужно много документов.", ["Чтобы", "Что"], "Purpose → чтобы."), "To get a visa you need a lot of documents."),
    EN(M("Скажи ему, чтобы он ___ мне.", ["позвонил", "позвонит", "позвонить"], "Different person → past."), "Tell him to call me."),
    EN(M("Я открыл окно, ___ в комнате было свежо.", ["чтобы", "что"], "Purpose → чтобы."), "I opened the window so that the room would be fresh."),
    EN(M("Для ___ нужен паспорт. (поездка)", ["поездки", "поездку", "поездкой"], "для + genitive."), "You need a passport for the trip."),
    EN(I("Он работает, ___ купить квартиру. (in order to)", ["чтобы", "для того чтобы"], "Purpose → чтобы."), "He works to buy a flat."),
    EN(I("Я пошёл в магазин за ___ . (молоко)", "молоком", "за + instrumental."), "I went to the shop for milk."),
    EN(I("Попроси, чтобы она ___ завтра. (прийти)", "пришла", "Different person → past: пришла."), "Ask her to come tomorrow."),
    O("Я учу русский, чтобы понимать песни.", "I'm learning Russian to understand songs."),
    O("Мама хочет, чтобы я стал врачом.", "Mum wants me to become a doctor.")
  ]
});
theory("b1-purpose", [
  H("Чтобы — «in order to, so that»"),
  TBL(["Who does it?", "Form after чтобы", "Example"], [
    ["the <b>same</b> person", "infinitive", "Я пришёл, чтобы <b>помочь</b>. — I came to help."],
    ["a <b>different</b> person", "past tense", "Я пришёл, чтобы ты <b>не скучал</b>. — …so that you wouldn't be bored."]
  ]),
  NOTE("After хотеть, просить, говорить (= ask): Я хочу, чтобы ты <b>пришёл</b>. Мама просит, чтобы мы <b>позвонили</b>. Always past tense!"),
  H("Что or чтобы?"),
  CARDS([["что — a fact", "Он сказал, <b>что</b> придёт. (he will come)"], ["чтобы — a wish / request", "Он сказал, <b>чтобы</b> я пришёл. (he wants me to)"]]),
  H("Для and за"),
  TBL(["Word", "Case", "Example"], [
    ["для", "genitive", "подарок для мамы, вода для цветов"],
    ["за (after пойти, сходить, зайти…)", "instrumental", "пойти за хлебом, зайти за другом (to pick up)"]
  ]),
  EX([["Для того чтобы получить визу…", "In order to get a visa… (more formal)"]])
]);

/* ---------- B2: passive ---------- */
topic({ id: "b2-passive", level: "B2", icon: "🏗️",
  title: { en: "Passive voice: строится, построен", ru: "Страдательный залог" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "Imperfective verbs make the passive with -ся: Дом строится (is being built). Здесь продаются билеты. Perfective verbs use the short passive participle: Дом построен (has been built), был построен (past), будет построен (future). The doer goes into the instrumental: Роман написан Толстым.",
         ru: "НСВ + -ся: дом строится. СВ → краткое причастие: дом построен, был построен. Кем? — творительный." },
  items: [
    EN(M("Этот дом ___ уже два года.", ["строится", "построен"], "A process → imperfective + -ся."), "This house has been under construction for two years."),
    EN(M("Дом ___ в прошлом году.", ["был построен", "строится"], "A finished result in the past → был построен."), "The house was built last year."),
    EN(M("Здесь ___ билеты.", ["продаются", "проданы"], "A regular process → -ся."), "Tickets are sold here."),
    EN(M("Все билеты уже ___ .", ["проданы", "продаются"], "Result → short participle."), "All the tickets have already been sold."),
    EN(M("Роман «Война и мир» написан ___ .", ["Толстым", "Толстой", "Толстого"], "The doer → instrumental."), "«War and Peace» was written by Tolstoy."),
    EN(M("Магазин ___ . Приходите завтра.", ["закрыт", "закрывается", "закрыл"], "A state, result → short participle."), "The shop is closed. Come tomorrow."),
    EN(M("Письмо ___ вчера.", ["было отправлено", "отправлялось"], "One finished action in the past → было отправлено."), "The letter was sent yesterday."),
    EN(M("Работа будет ___ завтра.", ["закончена", "закончен", "закончено"], "работа (fem.) → закончена."), "The work will be finished tomorrow."),
    EN(M("Окно ___ .", ["открыто", "открыт", "открыта"], "окно (neuter) → открыто."), "The window is open."),
    EN(M("Двери ___ .", ["закрыты", "закрыт", "закрыто"], "Plural → закрыты."), "The doors are closed."),
    EN(M("Такие задачи обычно ___ быстро.", ["решаются", "решены"], "Usually, regularly → -ся."), "Such problems are usually solved quickly."),
    EN(M("Как ___ это слово?", ["пишется", "написано"], "A general rule → -ся."), "How is this word spelled?"),
    EN(M("Решение уже ___ .", ["принято", "принят", "принимается"], "решение (neuter) → принято."), "The decision has already been made."),
    EN(M("«Студенты решили задачу» = «Задача ___ студентами.»", ["решена", "решилась", "решает"], "Perfective → short participle; doer in the instrumental."), "The problem was solved by the students."),
    EN(M("«Рабочие строят мост» = «Мост ___ рабочими.»", ["строится", "построен", "строил"], "Imperfective, process → -ся."), "The bridge is being built by the workers."),
    EN(I("Статья ___ на английском. (написать, short participle, fem.)", "написана", "статья (fem.) → написана."), "The article is written in English."),
    EN(I("Этот фильм был ___ в Москве. (снять, short participle, masc.)", "снят", "фильм (masc.) → снят."), "This film was shot in Moscow."),
    EN(I("Как ___ это слово на английский? (переводить + -ся)", "переводится", "Imperfective passive → -ся."), "How is this word translated into English?"),
    O("Эта церковь была построена в двенадцатом веке.", "This church was built in the twelfth century."),
    O("Билеты продаются в кассе.", "Tickets are sold at the box office.")
  ]
});
theory("b2-passive", [
  H("Two ways to make the passive"),
  TBL(["Verb aspect", "Passive form", "Example"], [
    ["imperfective (process, regular)", "verb + <b>-ся</b>", "Дом <b>строится</b>. Билеты <b>продаются</b> здесь."],
    ["perfective (result)", "short passive participle", "Дом <b>построен</b>. Билеты <b>проданы</b>."]
  ]),
  H("The short participle agrees with the subject"),
  TBL(["masculine", "feminine", "neuter", "plural"], [["дом построен", "статья написан<b>а</b>", "окно открыт<b>о</b>", "двери закрыт<b>ы</b>"]]),
  H("Past and future"),
  EX([["Дом <b>был</b> построен в 1990 году.", "The house was built in 1990."], ["Работа <b>будет</b> закончена завтра.", "The work will be finished tomorrow."]]),
  H("Who did it? → instrumental"),
  FLOW(["Толстой написал роман", "→", "Роман написан Толстым"]),
  NOTE("In everyday speech Russians often avoid the passive and use «они» without a subject: <b>Здесь строят</b> дом. <b>Мне сказали</b>, что… (= I was told that…).")
]);

/* ---------- B2: collective numerals ---------- */
topic({ id: "b2-collective", level: "B2", icon: "👥",
  title: { en: "Collective numerals: двое, трое, оба / обе", ru: "Собирательные числительные: двое, трое, оба" },
  ins: { en: "Choose the correct form.", ru: "Выберите правильную форму." },
  tip: { en: "двое, трое, четверо, пятеро… are used with men or mixed groups (трое друзей), with дети and люди (двое детей), with plural-only nouns (двое суток, двое очков) and with pronouns (нас было трое). After them — genitive plural. Not used with feminine nouns: две девушки. оба (m., n.) / обе (f.) = both.",
         ru: "двое, трое — с мужчинами и смешанными группами, с дети, люди, сутки, очки, с местоимениями (нас трое). Оба / обе." },
  items: [
    EN(M("У них ___ детей.", ["двое", "два", "две"], "With «дети» → collective: двое детей."), "They have two children."),
    EN(M("Нас было ___ .", ["трое", "три", "третьи"], "With pronouns → collective."), "There were three of us."),
    EN(M("К нам пришли ___ друзей.", ["трое", "три", "трёх"], "A group of men → трое + genitive plural."), "Three friends came to see us."),
    EN(M("У меня ___ сестры.", ["две", "двое"], "Collective numerals aren't used with feminine nouns."), "I have two sisters."),
    EN(M("___ брата живут в Москве.", ["Оба", "Обе", "Двое"], "Both (masc.) → оба + genitive singular."), "Both brothers live in Moscow."),
    EN(M("___ сестры работают врачами.", ["Обе", "Оба"], "Both (fem.) → обе."), "Both sisters work as doctors."),
    EN(M("Я ждал тебя ___ суток!", ["двое", "два", "две"], "Plural-only noun (сутки) → двое."), "I waited for you for two whole days!"),
    EN(M("___ из нас говорят по-русски.", ["Двое", "Два", "Две"], "About people, «of us» → двое."), "Two of us speak Russian."),
    EN(M("Мы поговорили с ___ братьями.", ["обоими", "обеими", "обоих"], "Instrumental of оба → обоими."), "We talked to both brothers."),
    EN(M("У ___ девочек день рождения в мае.", ["обеих", "обоих", "обе"], "Genitive of обе → обеих."), "Both girls have their birthday in May."),
    EN(M("Сколько вас? — Нас ___ .", ["четверо", "четыре", "четвёртые"], "With pronouns → collective."), "How many of you are there? — There are four of us."),
    EN(M("Семья с ___ детьми.", ["тремя", "трое", "троих"], "In the instrumental the ordinary numeral is used: с тремя детьми."), "A family with three children."),
    EN(M("___ из нас пошли домой, а двое остались.", ["Трое", "Три"], "People «of us» → трое."), "Three of us went home and two stayed."),
    EN(M("Which is WRONG?", ["двое девушек", "двое мальчиков", "двое детей"], "Collective numerals don't go with feminine nouns: две девушки."), "two girls"),
    EN(M("Мы купили ___ новых очков.", ["двое", "два", "две"], "очки is plural-only → двое очков."), "We bought two new pairs of glasses."),
    EN(I("У меня ___ детей. (2)", "двое", "дети → двое."), "I have two children."),
    EN(I("___ подруги пришли. (both, f.)", "Обе", "Feminine → обе."), "Both friends came."),
    EN(I("Мы с ___ братьями ездили в Казань. (both, m.)", "обоими", "Instrumental → обоими."), "Both my brothers and I went to Kazan."),
    O("Нас было пятеро.", "There were five of us."),
    O("Обе сестры живут в Санкт-Петербурге.", "Both sisters live in St Petersburg.")
  ]
});
theory("b2-collective", [
  H("Двое, трое, четверо…"),
  CHIPS(["двое", "трое", "четверо", "пятеро", "шестеро", "семеро"]),
  P("They count people and things that come in sets. After them — genitive plural: двое друз<b>ей</b>, трое дет<b>ей</b>."),
  TBL(["Use them with…", "Example"], [
    ["men or mixed groups", "трое друзей, двое студентов"],
    ["дети, люди", "двое детей, пятеро людей"],
    ["plural-only nouns", "двое суток, двое очков, трое ножниц"],
    ["pronouns", "нас было трое, их четверо"]
  ]),
  WARN("<b>Not</b> with feminine nouns: две девушки, три подруги (never «двое девушек»)."),
  H("Оба / обе — both"),
  TBL(["", "masculine / neuter", "feminine"], [
    ["Nominative", "<b>оба</b> брата", "<b>обе</b> сестры"],
    ["Genitive", "у <b>обоих</b> братьев", "у <b>обеих</b> сестёр"],
    ["Instrumental", "с <b>обоими</b> братьями", "с <b>обеими</b> сёстрами"]
  ]),
  NOTE("In the oblique cases Russians usually prefer ordinary numerals: с <b>тремя</b> детьми, о <b>двух</b> студентах.")
]);

/* ---------- B2: prefix + -ся ---------- */
topic({ id: "b2-prefix-sya", level: "B2", icon: "✨",
  title: { en: "Prefix + -ся: наесться, выспаться, разговориться", ru: "Приставка + -ся: наесться, выспаться" },
  ins: { en: "Choose the correct verb.", ru: "Выберите правильный глагол." },
  tip: { en: "на-…-ся = to do something enough, to one's fill: наесться, насмотреться. вы-…-ся = to do fully, as much as you need: выспаться, выговориться. раз-…-ся = to start doing intensively: разговориться, расплакаться. до-…-ся = to reach a result after effort: дозвониться, дождаться. за-…-ся = to get carried away: зачитаться, заговориться.",
         ru: "на-…-ся — вдоволь; вы-…-ся — полностью; раз-…-ся — разойтись; до-…-ся — достичь; за-…-ся — увлечься." },
  items: [
    EN(M("Я так устал… Хочу наконец ___ .", ["выспаться", "наспаться", "заспаться"], "Get enough sleep → выспаться."), "I'm so tired… I finally want to get enough sleep."),
    EN(M("Спасибо, я уже ___ ! Больше не хочу.", ["наелся", "выелся", "доелся"], "Eat one's fill → наесться."), "Thanks, I'm full! I don't want any more."),
    EN(M("Я не могу до него ___ : телефон занят.", ["дозвониться", "раззвониться", "назвониться"], "Get through after trying → дозвониться."), "I can't get through to him: the line is busy."),
    EN(M("Мы ___ и опоздали на поезд.", ["заговорились", "выговорились"], "Got carried away talking → заговориться."), "We got carried away talking and missed the train."),
    EN(M("Сначала он молчал, а потом ___ .", ["разговорился", "выговорился", "заговорился"], "Started talking freely → разговориться."), "At first he was silent, but then he started talking."),
    EN(M("Ребёнок упал и ___ .", ["расплакался", "наплакался", "доплакался"], "Burst into tears → расплакаться."), "The child fell and burst into tears."),
    EN(M("Я ___ и не заметил, как прошла ночь.", ["зачитался", "начитался", "дочитался"], "Got absorbed in reading → зачитаться."), "I got so absorbed in reading that I didn't notice the night go by."),
    EN(M("Мы еле ___ автобуса.", ["дождались", "наждались", "раждались"], "Finally waited until → дождаться + genitive."), "We barely managed to wait for the bus."),
    EN(M("Дети ___ и уснули.", ["набегались", "выбегались", "добегались"], "Ran around to their heart's content → набегаться."), "The children ran around till they were tired and fell asleep."),
    EN(M("Я ___ этих фильмов, больше не хочу.", ["насмотрелся", "высмотрелся", "досмотрелся"], "Had enough of watching → насмотреться + genitive."), "I've seen enough of these films, I don't want any more."),
    EN(M("Мы долго не виделись и не могли ___ .", ["наговориться", "выговориться", "договориться"], "Couldn't talk enough → не могли наговориться."), "We hadn't seen each other for a long time and couldn't stop talking."),
    EN(M("Ей нужно ___ : она хочет рассказать о проблеме.", ["выговориться", "наговориться", "заговориться"], "To get it off one's chest → выговориться."), "She needs to get it off her chest: she wants to talk about her problem."),
    EN(M("Летом мы ___ в море.", ["накупались", "докупались", "раскупались"], "Swam as much as we wanted → накупаться."), "In summer we swam in the sea to our heart's content."),
    EN(M("«Наесться» means…", ["to eat one's fill", "to start eating", "to eat too little"], "на-…-ся = enough, to one's fill."), "to eat one's fill"),
    EN(M("«Выспаться» means…", ["to get enough sleep", "to oversleep", "to fall asleep"], "вы-…-ся = fully, as much as needed."), "to get enough sleep"),
    EN(I("Я так ___ , что упал на диван. (на-…-ся: работать, он)", "наработался", "на- + работать + -ся."), "I worked so much that I collapsed on the sofa."),
    EN(I("Она ___ и пропустила свою остановку. (за-…-ся: читать)", "зачиталась", "за- + читать + -ся."), "She got absorbed in her book and missed her stop."),
    EN(I("Я наконец ___ до бабушки. (до-…-ся: звонить, он)", "дозвонился", "до- + звонить + -ся."), "I finally got through to Grandma."),
    O("В выходные я наконец выспался.", "At the weekend I finally got enough sleep."),
    O("Мы так заговорились, что забыли про время.", "We got so carried away talking that we forgot about the time.")
  ]
});
theory("b2-prefix-sya", [
  H("Prefix + verb + -ся = a new shade of meaning"),
  TBL(["Model", "Meaning", "Examples"], [
    ["<b>на</b>- … -ся", "enough, to one's fill", "наесться, насмотреться, наговориться, набегаться"],
    ["<b>вы</b>- … -ся", "fully, as much as needed", "выспаться, выговориться"],
    ["<b>раз</b>- … -ся", "start doing intensively", "разговориться, расплакаться, разволноваться"],
    ["<b>до</b>- … -ся", "reach a result after effort", "дозвониться, дождаться, достучаться"],
    ["<b>за</b>- … -ся", "get carried away", "зачитаться, заговориться, заиграться"]
  ]),
  H("In real life"),
  EX([["Я наконец <b>выспался</b>!", "I finally got enough sleep!"], ["Спасибо, я <b>наелся</b>.", "Thanks, I'm full."], ["Не могу <b>дозвониться</b> до мамы.", "I can't get through to Mum."], ["Мы <b>заговорились</b> и опоздали.", "We got carried away talking and were late."]]),
  NOTE("These verbs are all perfective. With на-…-ся and до-…-ся the object is often in the genitive: насмотреться фильм<b>ов</b>, дождаться автобус<b>а</b>."),
  WARN("Don't confuse: <b>договориться</b> = to agree on something; <b>заговориться</b> = to get carried away talking.")
]);

/* ---------- B2: aspect in depth ---------- */
topic({ id: "b2-aspect-2", level: "B2", icon: "🔁",
  title: { en: "Aspect in depth: «Вы читали?», negation, imperative", ru: "Вид глагола: факт, отрицание, императив" },
  ins: { en: "Choose the correct verb.", ru: "Выберите правильный глагол." },
  tip: { en: "Experience, general fact → imperfective: Вы читали «Анну Каренину»? An action that was cancelled (came and left) → imperfective: Брат приходил. A result that is still there → perfective: Брат пришёл. Не + perfective = it didn't work out: Я не успел. Imperative: polite invitation → imperfective (Садитесь!), warning → не + perfective (Не упади!). Нельзя + imperfective = forbidden; нельзя + perfective = impossible.",
         ru: "Факт, опыт → НСВ. Аннулированный результат → НСВ (приходил). Не + СВ — не получилось. Садитесь! (приглашение). Не упади! (предупреждение). Нельзя + НСВ / СВ." },
  items: [
    EN(M("Вы когда-нибудь ___ «Войну и мир»?", ["читали", "прочитали"], "Experience → imperfective."), "Have you ever read «War and Peace»?"),
    EN(M("Кто ___ окно? Холодно!", ["открыл", "открывал"], "The window is still open (the result is here) → perfective."), "Who opened the window? It's cold!"),
    EN(M("— Ты звонил маме? — Нет, не ___ .", ["звонил", "позвонил"], "A simple «no» to a general question → imperfective."), "— Did you call Mum? — No, I didn't."),
    EN(M("Я не ___ сделать задание: не хватило времени.", ["успел", "успевал"], "It didn't work out → не + perfective."), "I didn't manage to do the task: there wasn't enough time."),
    EN(M("___ , пожалуйста! (inviting a guest to sit)", ["Садитесь", "Сядьте"], "A polite invitation → imperfective."), "Please sit down!"),
    EN(M("___ эту книгу к пятнице. (an instruction)", ["Прочитайте", "Читайте"], "One concrete task with a result → perfective."), "Read this book by Friday."),
    EN(M("Не ___ ! Здесь скользко.", ["упади", "падай"], "A warning (don't let it happen) → не + perfective."), "Don't fall! It's slippery here."),
    EN(M("Не ___ ему, он спит.", ["звони", "позвони"], "«Don't do it» → не + imperfective."), "Don't call him, he's sleeping."),
    EN(M("Здесь нельзя ___ дорогу: это опасно.", ["переходить", "перейти"], "Forbidden → нельзя + imperfective."), "You mustn't cross the road here: it's dangerous."),
    EN(M("Дверь заперта, её нельзя ___ .", ["открыть", "открывать"], "Impossible → нельзя + perfective."), "The door is locked, it's impossible to open it."),
    EN(M("Кто-нибудь из вас ___ в Сибирь?", ["ездил", "поехал"], "Experience (went and came back) → imperfective."), "Have any of you been to Siberia?"),
    EN(M("К вам ___ брат, пока вас не было. (he has already left)", ["приходил", "пришёл"], "Came and left → imperfective."), "Your brother came by while you were out."),
    EN(M("Брат ___ , он ждёт в комнате.", ["пришёл", "приходил"], "He is here now (result) → perfective."), "Your brother has come, he's waiting in the room."),
    EN(M("Не ___ ключи! (a warning)", ["потеряй", "теряй"], "Warning → не + perfective."), "Don't lose the keys!"),
    EN(M("___ , пожалуйста, громче. (continue)", ["Говорите", "Скажите"], "Continue the process → imperfective."), "Please speak louder."),
    EN(I("— Ты ___ этот роман? — Да, в школе. (читать / прочитать)", "читал", "A general fact → imperfective."), "— Have you read this novel? — Yes, at school."),
    EN(I("Не ___ ! (опоздать — a warning, ты)", "опоздай", "Warning → не + perfective."), "Don't be late!"),
    EN(I("Брат ___ мою машину вчера, но уже вернул. (брать / взять)", "брал", "Took and gave back → imperfective."), "My brother borrowed my car yesterday, but he's already returned it."),
    O("Проходите, пожалуйста, садитесь.", "Please come in and sit down."),
    O("Я не успел купить подарок.", "I didn't manage to buy a present.")
  ]
});
theory("b2-aspect-2", [
  H("1. Fact or result?"),
  TBL(["Imperfective — the fact", "Perfective — the result"], [
    ["Вы <b>читали</b> «Анну Каренину»? (have you ever?)", "Вы <b>прочитали</b> книгу? (did you finish?)"],
    ["Кто <b>открывал</b> окно? (it was opened, now closed)", "Кто <b>открыл</b> окно? (it's open now)"],
    ["Брат <b>приходил</b>. (came and left)", "Брат <b>пришёл</b>. (he's here now)"]
  ]),
  H("2. Negation"),
  CARDS([["не + НСВ", "didn't do it at all:<br>Я <b>не звонил</b> ему."], ["не + СВ", "tried or planned, but no result:<br>Я <b>не дозвонился</b>. Я <b>не успел</b>."]]),
  H("3. Imperative"),
  TBL(["Form", "Meaning", "Example"], [
    ["СВ", "do it (one task)", "<b>Прочитайте</b> текст."],
    ["НСВ", "polite invitation, go on", "<b>Садитесь</b>! <b>Проходите</b>! <b>Говорите</b> громче."],
    ["не + НСВ", "don't do it", "Не <b>звони</b> ему."],
    ["не + СВ", "warning: be careful not to", "Не <b>упади</b>! Не <b>опоздай</b>!"]
  ]),
  H("4. Нельзя"),
  EX([["Здесь нельзя <b>курить</b>.", "not allowed (+ НСВ)"], ["Дверь нельзя <b>открыть</b>.", "impossible (+ СВ)"]])
]);

/* ---------- B2: particles ---------- */
topic({ id: "b2-particles", level: "B2", icon: "💬",
  title: { en: "Spoken particles: же, ведь, разве, неужели, вот, ну", ru: "Разговорные частицы: же, ведь, разве" },
  ins: { en: "Choose the correct particle.", ru: "Выберите правильную частицу." },
  tip: { en: "же = emphasis («I told you!», «the very same»): Я же говорил! тот же. ведь = «you know, after all» — explains: Возьми зонт, ведь идёт дождь. разве / неужели = really? (surprise, doubt). -то = «as for»: Я-то знаю. вот = here it is, that's it: Вот видишь! ну = well, come on: Ну давай!",
         ru: "же — усиление; ведь — объяснение; разве, неужели — удивление; -то — противопоставление; вот, ну." },
  items: [
    EN(M("Я ___ говорил тебе, что будет дождь!", ["же", "разве", "-то"], "Emphasis «I TOLD you!» → же."), "I told you it would rain!"),
    EN(M("Не волнуйся, ___ ты хорошо подготовился.", ["ведь", "разве", "неужели"], "An explanation «after all» → ведь."), "Don't worry, after all you've prepared well."),
    EN(M("___ ты не знал? Об этом все говорят!", ["Разве", "Ведь", "Вот"], "Surprised question → разве."), "Didn't you know? Everyone's talking about it!"),
    EN(M("___ это правда?! Не может быть!", ["Неужели", "Ведь", "Вот"], "Strong surprise → неужели."), "Is it really true?! It can't be!"),
    EN(M("Это тот ___ человек, которого мы видели вчера.", ["же", "ведь", "-то"], "«The same» → тот же."), "That's the same man we saw yesterday."),
    EN(M("Я-___ знаю, а вот он — нет.", ["то", "же", "ну"], "«As for me» → я-то."), "I know, but he doesn't."),
    EN(M("___ видишь, я был прав!", ["Вот", "Разве", "Неужели"], "«There you are» → вот."), "There you go, I was right!"),
    EN(M("___ , давай быстрее, мы опаздываем!", ["Ну", "Ведь", "Же"], "Urging → ну."), "Come on, hurry up, we're late!"),
    EN(M("Возьми зонт — ___ идёт дождь.", ["ведь", "разве", "неужели"], "Explaining the reason → ведь."), "Take an umbrella — it's raining, after all."),
    EN(M("Ты ___ не забыл про встречу?", ["же", "-то", "вот"], "Worried emphasis → же."), "You haven't forgotten about the meeting, have you?"),
    EN(M("Ну и ___ ? (So what?)", ["что", "как", "где"], "Fixed phrase: Ну и что?"), "So what?"),
    EN(M("Сделай это сейчас ___ !", ["же", "ведь", "разве"], "Сейчас же = right now, immediately."), "Do it right now!"),
    EN(M("Где ___ мои очки?", ["же", "ведь", "-то"], "«Where on earth?» → где же?"), "Where on earth are my glasses?"),
    EN(M("Which particle shows surprise and doubt?", ["разве", "ведь", "вот"], "разве, неужели = really?"), "really?"),
    EN(M("«Ведь» is closest to…", ["you know / after all", "really?", "here it is"], "ведь explains or reminds."), "after all"),
    EN(I("Я ___ тебя предупреждал! (after all)", ["ведь", "же"], "ведь or же — both work here."), "I did warn you!"),
    EN(I("___ ты уже всё сделал? (really?)", ["Неужели", "Разве"], "Surprise → неужели."), "Have you really done everything already?"),
    EN(I("Мы уезжаем сегодня ___ . (this very day)", "же", "сегодня же = this very day."), "We're leaving this very day."),
    O("Ну и что, ведь это не важно.", "So what, it's not important after all."),
    O("Неужели ты уже вернулся?", "Have you really come back already?")
  ]
});
theory("b2-particles", [
  H("Small words, big feelings"),
  P("Particles don't change the facts — they add emotion. Native speakers use them constantly, so they make your Russian sound alive."),
  TBL(["Particle", "Feeling", "Example"], [
    ["<b>же</b>", "emphasis, «I told you!», «the same»", "Я же говорил! Тот же человек. Где же он?"],
    ["<b>ведь</b>", "«you know, after all» — reminding, explaining", "Возьми зонт, ведь идёт дождь."],
    ["<b>разве</b>", "surprise + doubt", "Разве ты не знал?"],
    ["<b>неужели</b>", "strong surprise", "Неужели это правда?!"],
    ["<b>-то</b>", "«as for», contrast", "Я-то знаю, а он — нет."],
    ["<b>вот</b>", "«here, that's it»", "Вот видишь! Вот это да!"],
    ["<b>ну</b>", "«well, come on»", "Ну давай! Ну и что?"]
  ]),
  NOTE("Fixed phrases worth learning: <b>сейчас же</b> (right now), <b>тот же / такой же</b> (the same), <b>ну и что?</b> (so what?), <b>вот это да!</b> (wow!)."),
  WARN("«Разве» and «неужели» are both «really?», but неужели is stronger and more emotional.")
]);

/* teaching order inside B1 and B2 */
["b1-aspect", "b1-imperative", "b1-comparative", "b1-prefixed-motion", "b1-kotoryj", "b1-conditional", "b1-sya-verbs", "b1-reported-speech", "b1-svoy", "b1-stress",
 "b2-participles", "b2-gerunds", "b2-government", "b2-numerals", "b2-impersonal", "b2-motion-advanced", "b2-concession", "b2-prefixed-verbs", "b2-time-clauses"
].forEach(function (id) { if (RWA.order.indexOf(id) < 0) RWA.order.push(id); });
ORDER_AFTER("b1-confusing-verbs", "b1-imperative");
ORDER_AFTER("b1-diminutives", "b1-comparative");
ORDER_AFTER("b1-purpose", "b1-conditional");
ORDER_AFTER("b1-cause", "b1-reported-speech");
ORDER_AFTER("b1-indefinite", "b1-svoy");
ORDER_AFTER("b1-nekogo", "b1-indefinite");
ORDER_AFTER("b1-names", "b1-nekogo");
ORDER_AFTER("b2-aspect-2", "b2-participles");
ORDER_AFTER("b2-passive", "b2-aspect-2");
ORDER_AFTER("b2-collective", "b2-numerals");
ORDER_AFTER("b2-prefix-sya", "b2-prefixed-verbs");
ORDER_AFTER("b2-particles", "b2-time-clauses");
