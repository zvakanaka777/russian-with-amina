/* Study with Amina — app logic (no frameworks, works by just opening index.html) */
(function () {
  "use strict";

  var LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  var LEVEL_NAMES = {
    A1: { en: "Beginner", ru: "Начальный" }, A2: { en: "Elementary", ru: "Базовый" },
    B1: { en: "Intermediate", ru: "Средний" }, B2: { en: "Upper-intermediate", ru: "Выше среднего" },
    C1: { en: "Advanced", ru: "Продвинутый" }, C2: { en: "Proficient", ru: "В совершенстве" }
  };

  var STR = {
    en: {
      greet: "Привет", hello: "Hi", guest: "Set your name",
      heroTitle: "Practise Russian, one small step at a time",
      heroSub: "Grammar, vocabulary, idioms and more — from your very first word to fluent Russian. Choose a level and start!",
      topics: "topics", exercises: "exercises", done: "completed",
      chooseLevel: "Choose your level", mixed: "Mixed practice", mixedDesc: "20 random exercises from this level",
      ex: "exercises", cards: "flashcards", best: "Best", notYet: "Not started yet",
      back: "All topics", start: "Start practice", flash: "Flashcards", cardQuiz: "Quiz",
      tip: "Rule", insMc: "Choose the correct answer", insIn: "Type the answer", insOrder: "Put the words in the right order",
      insCard: "Choose the translation", insCardRev: "Choose the Russian word",
      check: "Check", next: "Next", finish: "See results", skip: "I don’t know",
      right: ["Correct!", "Great job!", "Exactly!", "Well done!", "Perfect!"],
      wrong: "Not quite.", answerIs: "Correct answer:",
      typeHere: "Type here…", keyboard: "⌨ Russian keyboard", hideKb: "Hide keyboard", space: "space",
      clear: "Clear", tapWords: "Tap the words in order",
      resultTitles: ["Keep practising", "Good effort", "Great result", "Excellent"],
      resultText: "You got {s} out of {t} right.",
      again: "Try again", toTopics: "Back to topics", mistakesTitle: "Review your mistakes",
      flip: "Tap the card to flip", know: "I know it ✓", repeat: "Repeat ↻", left: "left",
      cardsDone: "You went through all the cards!", restart: "Start again",
      welcome: "Welcome!", welcomeText: "What’s your name? Your progress is saved on this device.",
      namePh: "Your name", save: "Save", later: "Skip", reset: "Reset my progress",
      confirmReset: "Delete all saved results on this device?", quit: "Leave",
      navPractice: "Practice", navTheory: "Theory",
      theoryTitle: "Theory, short and clear", theorySub: "Rules with tables and diagrams for every topic. Read the theory, then practise it.",
      readTheory: "Read the theory", practiceThis: "Practise this topic", inShort: "In short", words: "Word list",
      ru: "Russian", en: "English", allTheory: "All theory",
      navCases: "Cases", allCases: "All cases", caseBadge: "Case",
      navCards: "Flashcards", cardsTitle: "Flashcards", cardsSub: "Words by topic for every level. Each card has a translation, an example sentence and the pronunciation 🔊.",
      decks: "word sets", words2: "words", known: "known", flipCards: "Flip the cards", wordList: "All words", example: "Example", listen: "Listen",
      allDecks: "All word sets", deckDone: "You know all the words in this set! 🎉",
      navListen: "Listening", listenTitle: "Listening practice", listenSub: "Dialogues and short talks read by a Russian voice. Listen as many times as you like, then answer the questions. The transcript opens at the end.",
      lPlay: "Play", lPause: "Pause", lReplay: "From the start", lSpeed: "Speed", lLine: "line", lShow: "Show the transcript", lHide: "Hide the transcript",
      lTranscript: "Transcript", lListenGap: "Listen and fill the gap", lNoVoice: "Your browser has no Russian voice, so the audio can't play here. Try Chrome or Safari — or read the transcript instead.",
      lListenFirst: "Listen first 🎧 — then answer.", dialog: "dialogue", talk: "talk", lTasks: "Tasks",
      navTests: "Tests", testsTitle: "Level tests", testsSub: "A big final test for every level: grammar, vocabulary, reading, listening and writing. It takes time — find a quiet moment. Your answers are saved after every part, so you can take a break.",
      tPart: "Part", tGrammar: "Grammar", tVocab: "Vocabulary", tReading: "Reading", tListening: "Listening", tWriting: "Writing",
      tQuestions: "questions", tMinutes: "min", tStart: "Start the test", tContinue: "Continue", tRestart: "Start again", tSubmit: "Check this part",
      tNext: "Next part →", tFinish: "See my result", tPass: "Passed! 🎉", tFail: "Not yet — keep practising!", tPassMark: "Pass mark: 66%",
      tYourText: "Your text", tWords: "words", tWordsNeed: "Write {a}–{b} words.", tModel: "Model answer", tChecklist: "Check your text honestly — tick what you did:",
      tSaveWriting: "Save my score", tListenTwice: "You can listen twice.", tListensLeft: "plays left", tNotAnswered: "Answer all the questions first ({n} left).",
      tBest: "Best result", tTotal: "Total", tTimeHint: "about {n} min", tTask: "Task", tWritingNote: "Writing is checked by you (and later by your teacher).",
      tCorrectWas: "correct:", tResultTitle: "Test result",
      tpGroups: "Groups & codes", tpNews: "Announcements", tpBackup: "Backup", tpGroup: "Group", tpAllGroups: "All groups", tpNoGroup: "No group",
      tpGroupName: "New group name", tpGroupAdd: "Create group", tpStudentsN: "students", tpNoGroups: "No groups yet — create one, e.g. «Monday A1».",
      tpGroupDelConfirm: "Delete this group? Students stay, they just won't be in a group. Homework for this group will be deleted.",
      tpBlocked: "blocked", tpBlock: "⛔ Block", tpUnblock: "✅ Unblock", tpDeleteSt: "Delete", tpBlockConfirm: "Block this student? They will be logged out and won't be able to log in until you unblock them.",
      tpDeleteConfirm: "This deletes the account and ALL progress forever. To confirm, type the student's name exactly: {n}",
      tpNewsHint: "Students see the latest announcements at the top of their home page.", tpNewsPh: "e.g. «No lesson on Friday — do the homework instead 🙂»", tpPost: "Post",
      tpBackupText: "Download everything — students, their progress and writing, groups, codes, homework, announcements and comments — as one file. Keep it somewhere safe (e.g. Google Drive). Do it every month or two.",
      tpBackupBtn: "Download backup", tpBackupNote: "The file contains your students' emails and work — don't share it.",
      hwTitle: "Homework", hwNew: "New homework", hwName: "Title", hwNamePh: "e.g. «Week 3: the Genitive»", hwAll: "All students", hwDue: "Due", hwNote: "Note for students (optional)",
      hwKind: "Add a task from", hwItem: "Task", hwAdd: "Add", hwCreate: "Give homework", hwGiven: "Given homework", hwNone: "No homework yet.", hwEmpty: "No tasks added yet.",
      hwNeed: "Add a title and at least one task.", hwDelConfirm: "Delete this homework?", hwDone: "done",
      fbNew: "Your teacher left {n} new comment(s) on your writing — read", fbAll: "Comments from your teacher", fbTitle: "Comments from your teacher",
      fbPlaceholder: "Write a comment for the student…", fbSend: "Send comment",
      streak: "Day streak", bestStreak: "Best streak", answersTotal: "answers", badges: "Badges", newBadge: "New badge", streakUp: "{n} days in a row! Keep going!",
      meTitle: "My progress", meYou: "You", meNow: "Level {lv}", meCourse: "{d} of {n} lessons done", meContinue: "Continue learning", meOfCourse: "of the course", mePath: "Your path A1 → C2", mePathSub: "Every level is a course: lessons and a final test. Tap a level to open it.", meLessons: "{d} / {n} lessons", meTest: "Test", meHere: "You are here", meWeek: "This week", meGoal: "Goal", meCal: "Activity", meDays: "active days", meLess: "Less", meMore: "More", meSkills: "Skills by level", meGrammar: "Grammar", meWords: "Words", last30: "Last 30 days", byLevel: "By level", wotd: "Word of the day",
      aLogin: "Log in", aSignup: "Create an account", aForgot: "Forgot your password?", aEmail: "Email", aPassword: "Password", aName: "Your name",
      aCode: "Invite code from your teacher", aCodeHint: "Ask your teacher for a code — it looks like RWA-XXXX-XXXX-XXXX.", aPassHint: "At least 8 characters.",
      aHaveAcc: "Already have an account?", aNoAcc: "New student?", aWelcomeTitle: "Welcome to Study with Amina", aWelcomeSub: "Log in to continue learning — your progress is saved to your account on every device.",
      aCheckEmail: "Almost done! We've sent you an email — open the link in it to confirm your account, then log in here.",
      aResetSent: "If an account with this email exists, we've sent a link to reset the password.", aSendLink: "Send the link", aBackLogin: "Back to log in",
      aNewPass: "Choose a new password", aSavePass: "Save the password", aPassSaved: "Your new password is saved!",
      eInvite: "This invite code doesn't work: it may be wrong, already used or expired. Ask your teacher for a new one.",
      eCreds: "Wrong email or password.", eConfirm: "Please confirm your email first — check your inbox (and the spam folder).", eExists: "An account with this email already exists. Try logging in.",
      eWeak: "The password is too weak — use at least 8 characters.", eRate: "Too many attempts. Please wait a few minutes and try again.", eNet: "No connection to the server. Check your internet.",
      eFill: "Please fill in all the fields.", eGeneric: "Something went wrong:", aLoading: "Loading…", aLogout: "Log out", aAccount: "My account", aSaveName: "Save",
      aSynced: "Your progress is saved to your account ☁️", tpTitle: "Teacher panel", tpCodes: "Invite codes", tpNewCode: "Create a code", tpUses: "How many students can use it",
      tpDays: "Valid for (days)", tpNote: "Note (e.g. group name)", tpCode: "Code", tpUsed: "Used", tpExpires: "Expires", tpCopy: "Copy", tpCopied: "Copied!", tpDelete: "Delete",
      tpStudents: "My students", tpNoStudents: "No students yet. Create a code and send it to your students.", tpJoined: "Joined", tpLast: "Last active",
      tpTopics: "practice topics", tpTexts: "texts read", tpListens: "listenings", tpWords: "words known", tpTestsDone: "Level tests", tpWriting: "Writing from the tests",
      tpExpired: "expired", tpFull: "used up", tpActive: "active", tpGive: "Give this code to your students:", tpOnlyTeacher: "This page is for the teacher only.",
      tpUnlock: "Unlock everything for me", tpUnlockOn: "Everything is unlocked for you", tpDelConfirm: "Delete this code? Students who already signed up keep their accounts.",
      navReading: "Reading", readTitle: "Reading practice", readSub: "Short texts for every level. Tap a dotted word to see the translation, then do the tasks: find the case, true or false, questions and gaps.",
      texts: "texts", rFind: "Find the case", rTF: "True or false?", rMC: "Questions", rGaps: "Fill the gaps",
      rFindTask: "Find all the nouns in the {case} case in the text ({n}).", rFindHint: "Only nouns — not pronouns or adjectives.",
      rStart: "Start", rShow: "Show answers", rFound: "found", rFindDone: "All found! 🎉", rFindShown: "Here they are — look at the endings.",
      rIsCase: "«{w}» is in the {case} case.", rNotNoun: "«{w}» is not a noun in the {case} case.",
      rTrue: "True", rFalse: "False", rCheck: "Check", rTapWord: "Tap a dotted word to see the translation.",
      rReadMode: "Reading mode: tap dotted words for a translation.", rFindMode: "🔍 Tap the words in the text", rStop: "Stop",
      rAnswered: "answered", rResult: "Your result", rAgain: "Try again", rBack: "All texts", rRight: "Correct answer",
      rDoneTag: "Done", rNew: "New", lockWait: "Opens in {t}", lockPrev: "Finish the previous one to open it", lockLater: "Opens later", lockedTitle: "This one isn't open yet",
      lockedSub: "The next text opens 24 hours after you finish the previous one. Come back soon!", openNow: "open", teacherOn: "Teacher mode is ON: everything is unlocked on this device.", teacherOff: "Teacher mode is OFF.",
      casesTitle: "Russian cases — step by step",
      casesSub: "Six cases, six colours. Each case has detailed theory with tables, hints and typical mistakes — and 20 exercises.",
      casesStart: "Start here", casesSix: "The six cases", casesMore: "All cases together", casesLevels: "Case topics in the levels",
      theoryBtn: "Theory", practiceBtn: "Practice",
      day: "Day", todaySet: "Today’s 20 exercises", doneToday: "Today’s 20 exercises are done! 🎉 The next 20 open tomorrow.",
      repeatToday: "Repeat today’s set", comeBack: "Great work! Come back tomorrow for the next 20 ✨", newEveryDay: "20 new exercises every day",
      buddyHi: "Hi! I’m Amina 👋 Tap me any time for a tip.", buddyHiName: "Hi, {n}! 👋 Ready to practise? Tap me for a tip.",
      buddyGood: ["Well done! 😉", "Great job!", "Exactly right!", "You’re on fire! 🔥", "Perfect!"],
      buddyBad: ["Don’t worry — read the explanation 👇", "Almost! Look at the rule below.", "Mistakes help us learn 💪"],
      buddyDone: "Finished! Check your mistakes and try again 😉", tipLabel: "Tip",
      tips: ["Кто? Что? → nominative. Кого? Чего? → genitive.", "After нет always use the genitive: нет времени.", "Мне нравится музыка — the thing you like is in the nominative!",
        "в + where? → prepositional, в + where to? → accusative.", "Писать ручкой — no «с» for a tool.", "Age uses the dative: Мне 20 лет.",
        "After 2, 3, 4 → genitive singular: два брата. After 5 → genitive plural: пять братьев.", "Ё is always stressed.", "Unstressed о sounds like [a]: молоко = [malaKO].",
        "Идти — one direction now; ходить — there and back or regularly.", "Never «буду» + perfective: прочитаю, not «буду прочитать».", "Звонить кому? — Я звоню маме (dative)!",
        "Animate masculine nouns look like the genitive in the accusative: Я вижу брата.", "Read the theory first, then practise — it really helps 📖"]
    },
    ru: {
      greet: "Привет", hello: "Привет", guest: "Как вас зовут?",
      heroTitle: "Учите русский шаг за шагом",
      heroSub: "Грамматика, лексика, идиомы и многое другое — от первого слова до свободного русского. Выберите уровень и начинайте!",
      topics: "тем", exercises: "заданий", done: "пройдено",
      chooseLevel: "Выберите уровень", mixed: "Микс-тренировка", mixedDesc: "20 случайных заданий этого уровня",
      ex: "заданий", cards: "карточек", best: "Лучший результат", notYet: "Ещё не начато",
      back: "Все темы", start: "Начать практику", flash: "Карточки", cardQuiz: "Тест",
      tip: "Правило", insMc: "Выберите правильный ответ", insIn: "Напишите ответ", insOrder: "Составьте предложение",
      insCard: "Выберите перевод", insCardRev: "Выберите русское слово",
      check: "Проверить", next: "Дальше", finish: "Результаты", skip: "Не знаю",
      right: ["Правильно!", "Отлично!", "Точно!", "Молодец!", "Супер!"],
      wrong: "Не совсем.", answerIs: "Правильный ответ:",
      typeHere: "Пишите здесь…", keyboard: "⌨ Русская клавиатура", hideKb: "Скрыть клавиатуру", space: "пробел",
      clear: "Очистить", tapWords: "Нажимайте на слова по порядку",
      resultTitles: ["Нужно ещё потренироваться", "Неплохо", "Отличный результат", "Великолепно"],
      resultText: "Правильных ответов: {s} из {t}.",
      again: "Ещё раз", toTopics: "К темам", mistakesTitle: "Работа над ошибками",
      flip: "Нажмите на карточку, чтобы перевернуть", know: "Знаю ✓", repeat: "Повторить ↻", left: "осталось",
      cardsDone: "Вы прошли все карточки!", restart: "Начать заново",
      welcome: "Добро пожаловать!", welcomeText: "Как вас зовут? Прогресс сохраняется на этом устройстве.",
      namePh: "Ваше имя", save: "Сохранить", later: "Пропустить", reset: "Сбросить прогресс",
      confirmReset: "Удалить все сохранённые результаты на этом устройстве?", quit: "Выйти",
      navPractice: "Практика", navTheory: "Теория",
      theoryTitle: "Теория — коротко и понятно", theorySub: "Правила с таблицами и схемами по каждой теме. Прочитайте теорию, а потом потренируйтесь.",
      readTheory: "Читать теорию", practiceThis: "Тренировать тему", inShort: "Коротко", words: "Список слов",
      ru: "Русский", en: "Перевод", allTheory: "Вся теория",
      navCases: "Падежи", allCases: "Все падежи", caseBadge: "Падеж",
      navCards: "Карточки", cardsTitle: "Карточки со словами", cardsSub: "Слова по темам для каждого уровня. На каждой карточке — перевод, пример предложения и произношение 🔊.",
      decks: "наборов", words2: "слов", known: "знаю", flipCards: "Карточки", wordList: "Все слова", example: "Пример", listen: "Слушать",
      allDecks: "Все наборы", deckDone: "Вы знаете все слова в этом наборе! 🎉",
      navListen: "Аудирование", listenTitle: "Аудирование", listenSub: "Диалоги и короткие тексты, которые читает русский голос. Слушайте сколько угодно раз, потом отвечайте на вопросы. Текст откроется в конце.",
      lPlay: "Слушать", lPause: "Пауза", lReplay: "С начала", lSpeed: "Скорость", lLine: "фраза", lShow: "Показать текст", lHide: "Скрыть текст",
      lTranscript: "Текст", lListenGap: "Послушайте и заполните пропуск", lNoVoice: "В этом браузере нет русского голоса, поэтому аудио не играет. Попробуйте Chrome или Safari — или прочитайте текст.",
      lListenFirst: "Сначала послушайте 🎧 — потом отвечайте.", dialog: "диалог", talk: "монолог", lTasks: "Задания",
      navTests: "Тесты", testsTitle: "Итоговые тесты", testsSub: "Большой итоговый тест на каждый уровень: грамматика, лексика, чтение, аудирование и письмо. Он займёт время — выберите спокойный момент. Ответы сохраняются после каждой части, можно сделать перерыв.",
      tPart: "Часть", tGrammar: "Грамматика", tVocab: "Лексика", tReading: "Чтение", tListening: "Аудирование", tWriting: "Письмо",
      tQuestions: "вопросов", tMinutes: "мин", tStart: "Начать тест", tContinue: "Продолжить", tRestart: "Начать заново", tSubmit: "Проверить часть",
      tNext: "Следующая часть →", tFinish: "Мой результат", tPass: "Тест сдан! 🎉", tFail: "Пока не сдан — продолжайте заниматься!", tPassMark: "Проходной балл: 66%",
      tYourText: "Ваш текст", tWords: "слов", tWordsNeed: "Напишите {a}–{b} слов.", tModel: "Образец ответа", tChecklist: "Проверьте свой текст честно — отметьте, что вы сделали:",
      tSaveWriting: "Сохранить оценку", tListenTwice: "Запись можно прослушать два раза.", tListensLeft: "прослушиваний осталось", tNotAnswered: "Сначала ответьте на все вопросы (осталось {n}).",
      tBest: "Лучший результат", tTotal: "Итого", tTimeHint: "около {n} мин", tTask: "Задание", tWritingNote: "Письмо проверяете вы сами (а позже — преподаватель).",
      tCorrectWas: "правильно:", tResultTitle: "Результат теста",
      tpGroups: "Группы и коды", tpNews: "Объявления", tpBackup: "Резервная копия", tpGroup: "Группа", tpAllGroups: "Все группы", tpNoGroup: "Без группы",
      tpGroupName: "Название новой группы", tpGroupAdd: "Создать группу", tpStudentsN: "студентов", tpNoGroups: "Групп пока нет — создайте, например, «Понедельник A1».",
      tpGroupDelConfirm: "Удалить группу? Студенты останутся, просто без группы. Домашние задания этой группы удалятся.",
      tpBlocked: "заблокирован", tpBlock: "⛔ Заблокировать", tpUnblock: "✅ Разблокировать", tpDeleteSt: "Удалить", tpBlockConfirm: "Заблокировать студента? Его выкинет из аккаунта, и он не сможет войти, пока вы его не разблокируете.",
      tpDeleteConfirm: "Аккаунт и ВЕСЬ прогресс удалятся навсегда. Чтобы подтвердить, введите имя студента точно так: {n}",
      tpNewsHint: "Студенты видят последние объявления вверху главной страницы.", tpNewsPh: "Например: «В пятницу урока не будет — сделайте домашнее задание 🙂»", tpPost: "Опубликовать",
      tpBackupText: "Скачайте всё одним файлом: студентов, их прогресс и письменные работы, группы, коды, домашние задания, объявления и комментарии. Храните файл в надёжном месте (например, в Google Drive). Делайте копию раз в месяц-два.",
      tpBackupBtn: "Скачать копию", tpBackupNote: "В файле почты и работы студентов — никому его не отправляйте.",
      hwTitle: "Домашнее задание", hwNew: "Новое домашнее задание", hwName: "Название", hwNamePh: "Например: «Неделя 3: родительный падеж»", hwAll: "Все студенты", hwDue: "Срок", hwNote: "Комментарий для студентов (необязательно)",
      hwKind: "Добавить задание из раздела", hwItem: "Задание", hwAdd: "Добавить", hwCreate: "Задать", hwGiven: "Заданные домашние задания", hwNone: "Домашних заданий пока нет.", hwEmpty: "Задания ещё не добавлены.",
      hwNeed: "Добавьте название и хотя бы одно задание.", hwDelConfirm: "Удалить это домашнее задание?", hwDone: "выполнено",
      fbNew: "Преподаватель оставил комментарии к вашему письму ({n}) — прочитать", fbAll: "Комментарии преподавателя", fbTitle: "Комментарии преподавателя",
      fbPlaceholder: "Напишите комментарий для студента…", fbSend: "Отправить комментарий",
      streak: "Дней подряд", bestStreak: "Лучшая серия", answersTotal: "ответов", badges: "Значки", newBadge: "Новый значок", streakUp: "{n} дней подряд! Так держать!",
      meTitle: "Мой прогресс", meYou: "Вы", meNow: "Уровень {lv}", meCourse: "пройдено уроков: {d} из {n}", meContinue: "Продолжить учиться", meOfCourse: "курса", mePath: "Ваш путь A1 → C2", mePathSub: "Каждый уровень — это курс: уроки и итоговый тест. Нажмите на уровень, чтобы открыть его.", meLessons: "{d} / {n} уроков", meTest: "Тест", meHere: "Вы здесь", meWeek: "Эта неделя", meGoal: "Цель", meCal: "Активность", meDays: "дней с занятиями", meLess: "Меньше", meMore: "Больше", meSkills: "Навыки по уровням", meGrammar: "Грамматика", meWords: "Слова", last30: "Последние 30 дней", byLevel: "По уровням", wotd: "Слово дня",
      aLogin: "Войти", aSignup: "Создать аккаунт", aForgot: "Забыли пароль?", aEmail: "Электронная почта", aPassword: "Пароль", aName: "Ваше имя",
      aCode: "Код-приглашение от преподавателя", aCodeHint: "Попросите код у преподавателя — он выглядит так: RWA-XXXX-XXXX-XXXX.", aPassHint: "Не меньше 8 символов.",
      aHaveAcc: "Уже есть аккаунт?", aNoAcc: "Новый студент?", aWelcomeTitle: "Добро пожаловать в Study with Amina", aWelcomeSub: "Войдите, чтобы продолжить учиться — прогресс сохраняется в аккаунте на любом устройстве.",
      aCheckEmail: "Почти готово! Мы отправили вам письмо — откройте ссылку в нём, чтобы подтвердить аккаунт, а потом войдите здесь.",
      aResetSent: "Если аккаунт с этой почтой существует, мы отправили ссылку для смены пароля.", aSendLink: "Отправить ссылку", aBackLogin: "Назад ко входу",
      aNewPass: "Придумайте новый пароль", aSavePass: "Сохранить пароль", aPassSaved: "Новый пароль сохранён!",
      eInvite: "Этот код не подходит: возможно, он неверный, уже использован или истёк. Попросите у преподавателя новый.",
      eCreds: "Неверная почта или пароль.", eConfirm: "Сначала подтвердите почту — проверьте входящие (и папку «Спам»).", eExists: "Аккаунт с этой почтой уже есть. Попробуйте войти.",
      eWeak: "Пароль слишком простой — минимум 8 символов.", eRate: "Слишком много попыток. Подождите несколько минут.", eNet: "Нет связи с сервером. Проверьте интернет.",
      eFill: "Заполните, пожалуйста, все поля.", eGeneric: "Что-то пошло не так:", aLoading: "Загрузка…", aLogout: "Выйти", aAccount: "Мой аккаунт", aSaveName: "Сохранить",
      aSynced: "Прогресс сохраняется в вашем аккаунте ☁️", tpTitle: "Панель преподавателя", tpCodes: "Коды-приглашения", tpNewCode: "Создать код", tpUses: "Сколько студентов могут им воспользоваться",
      tpDays: "Срок действия (дней)", tpNote: "Заметка (например, название группы)", tpCode: "Код", tpUsed: "Использован", tpExpires: "Действует до", tpCopy: "Копировать", tpCopied: "Скопировано!", tpDelete: "Удалить",
      tpStudents: "Мои студенты", tpNoStudents: "Пока нет студентов. Создайте код и отправьте его студентам.", tpJoined: "С нами с", tpLast: "Последний вход",
      tpTopics: "тем в практике", tpTexts: "текстов прочитано", tpListens: "аудирований", tpWords: "слов выучено", tpTestsDone: "Итоговые тесты", tpWriting: "Письменные работы из тестов",
      tpExpired: "истёк", tpFull: "использован", tpActive: "активен", tpGive: "Отправьте этот код студентам:", tpOnlyTeacher: "Эта страница только для преподавателя.",
      tpUnlock: "Открыть мне всё", tpUnlockOn: "Для вас всё открыто", tpDelConfirm: "Удалить этот код? Студенты, которые уже зарегистрировались, сохранят аккаунты.",
      navReading: "Чтение", readTitle: "Чтение", readSub: "Короткие тексты для каждого уровня. Нажмите на подчёркнутое слово, чтобы увидеть перевод, потом выполните задания: найдите падеж, правда или нет, вопросы и пропуски.",
      texts: "текстов", rFind: "Найдите падеж", rTF: "Правда или нет?", rMC: "Вопросы", rGaps: "Заполните пропуски",
      rFindTask: "Найдите в тексте все существительные в падеже: {case} ({n}).", rFindHint: "Только существительные — не местоимения и не прилагательные.",
      rStart: "Начать", rShow: "Показать ответы", rFound: "найдено", rFindDone: "Всё найдено! 🎉", rFindShown: "Вот они — посмотрите на окончания.",
      rIsCase: "«{w}» — это {case} падеж.", rNotNoun: "«{w}» — не существительное в падеже: {case}.",
      rTrue: "Правда", rFalse: "Неправда", rCheck: "Проверить", rTapWord: "Нажмите на подчёркнутое слово, чтобы увидеть перевод.",
      rReadMode: "Режим чтения: нажмите на подчёркнутое слово, чтобы увидеть перевод.", rFindMode: "🔍 Нажимайте на слова в тексте", rStop: "Стоп",
      rAnswered: "отвечено", rResult: "Ваш результат", rAgain: "Ещё раз", rBack: "Все тексты", rRight: "Правильный ответ",
      rDoneTag: "Пройдено", rNew: "Новый", lockWait: "Откроется через {t}", lockPrev: "Выполните предыдущий, чтобы открыть", lockLater: "Откроется позже", lockedTitle: "Этот текст ещё закрыт",
      lockedSub: "Следующий текст откроется через 24 часа после того, как вы выполните предыдущий. Возвращайтесь скоро!", openNow: "открыто", teacherOn: "Режим преподавателя ВКЛЮЧЁН: на этом устройстве всё открыто.", teacherOff: "Режим преподавателя выключен.",
      casesTitle: "Падежи — шаг за шагом",
      casesSub: "Шесть падежей — шесть цветов. По каждому падежу подробная теория с таблицами, подсказками и типичными ошибками, и 20 заданий.",
      casesStart: "Начните отсюда", casesSix: "Шесть падежей", casesMore: "Все падежи вместе", casesLevels: "Темы о падежах в уровнях",
      theoryBtn: "Теория", practiceBtn: "Практика",
      day: "День", todaySet: "20 заданий на сегодня", doneToday: "Сегодняшние 20 заданий выполнены! 🎉 Следующие 20 откроются завтра.",
      repeatToday: "Повторить сегодняшние", comeBack: "Отличная работа! Возвращайтесь завтра за новыми 20 ✨", newEveryDay: "20 новых заданий каждый день",
      buddyHi: "Привет! Я Амина 👋 Нажми на меня, и я дам подсказку.", buddyHiName: "Привет, {n}! 👋 Потренируемся? Нажми на меня, чтобы получить подсказку.",
      buddyGood: ["Молодец! 😉", "Отлично!", "Точно!", "Так держать! 🔥", "Супер!"],
      buddyBad: ["Ничего страшного — прочитай объяснение 👇", "Почти! Посмотри правило ниже.", "На ошибках учатся 💪"],
      buddyDone: "Готово! Посмотри ошибки и попробуй ещё раз 😉", tipLabel: "Подсказка",
      tips: ["Кто? Что? → именительный. Кого? Чего? → родительный.", "После «нет» — всегда родительный: нет времени.", "Мне нравится музыка — то, что нравится, стоит в именительном!",
        "в + где? → предложный, в + куда? → винительный.", "Писать ручкой — без «с», если это инструмент.", "Возраст — дательный падеж: Мне 20 лет.",
        "После 2, 3, 4 → Р.п. ед. ч.: два брата. После 5 → Р.п. мн. ч.: пять братьев.", "Буква ё всегда ударная.", "Безударное о звучит как [а]: молоко = [малако].",
        "Идти — в одну сторону сейчас; ходить — туда и обратно или регулярно.", "Никогда «буду» + СВ: прочитаю, а не «буду прочитать».", "Звонить кому? — Я звоню маме (дательный)!",
        "Одушевлённые м.р. в винительном — как родительный: Я вижу брата.", "Сначала теория, потом практика — так легче 📖"]
    }
  };

  /* ---------- storage (swap this object for a real backend when you add accounts) ---------- */
  var LOCAL_ONLY = ["lang", "teacher", "asked", "lrate", "theme", "afterAuth"];   /* stay on this device; everything else syncs to the account */
  var Store = {
    get: function (k, d) { try { var v = localStorage.getItem("rwa:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("rwa:" + k, JSON.stringify(v)); } catch (e) {} if (Store.onChange && LOCAL_ONLY.indexOf(k) < 0) Store.onChange(); },
    clear: function () { try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf("rwa:") === 0) localStorage.removeItem(k); }); } catch (e) {} }
  };

  var state = {
    lang: Store.get("lang", "en"),
    name: Store.get("name", ""),
    level: Store.get("level", "A1"),
    progress: Store.get("progress", {}),
    run: null
  };

  var app = document.getElementById("app");
  var topics = RWA.topics.slice();
  /* English translations of exercise sentences (data/translations-*.js), shown after the answer */
  topics.forEach(function (t) {
    var tr = (RWA.TRANS || {})[t.id]; if (!tr) return;
    t.items.forEach(function (it, i) { if (tr[i] && !it.en) it.en = tr[i]; });
  });
  var ORDER = RWA.order || [];
  function rank(t) { var k = ORDER.indexOf(t.id); return k < 0 ? 9999 + RWA.topics.indexOf(t) : k; }
  topics.sort(function (a, b) { return rank(a) - rank(b); });
  var byId = {};
  topics.forEach(function (t) { byId[t.id] = t; t.isCards = t.items.every(function (i) { return i.t === "card"; }); });
  topics.forEach(function (t) {
    var ex = (RWA.examples || {})[t.id];
    if (ex) t.items.forEach(function (c, k) { if (ex[k] && !c.x) { c.x = ex[k][0]; c.xe = ex[k][1]; } });
  });
  topics.forEach(function (t) {
    var x = (RWA.explain || {})[t.id] || {};
    t.items.forEach(function (it, k) { if (!it.e && x[k]) it.e = x[k]; });
  });
  function today() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function daySet(t) {
    var all = Store.get("sets", {}), rec = all[t.id] || { n: 1, date: today(), done: false };
    if (rec.done && rec.date !== today()) rec = { n: rec.n + 1, date: today(), done: false };
    all[t.id] = rec; Store.set("sets", all); return rec;
  }
  function markDone(id, n) {
    var all = Store.get("sets", {}), rec = all[id];
    if (rec && rec.n === n && !rec.done) { rec.done = true; rec.date = today(); Store.set("sets", all); return true; }
    return false;
  }
  function colorOf(t) { return t.color || (RWA.caseOf || {})[t.id] || ""; }
  function isCaseSec(t) { return t.section === "cases"; }

  /* ---------- helpers ---------- */
  function L() { return STR[state.lang]; }
  function tr(o) { return o ? (o[state.lang] || o.en) : ""; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s) { return String(s).toLowerCase().replace(/ё/g, "е").replace(/[.,!?;:«»"“”—–\-]/g, " ").replace(/\s+/g, " ").trim(); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function withGap(q) { return esc(q).replace(/___/g, '<span class="gap"></span>'); }
  function levelTopics(lv) { return topics.filter(function (t) { return t.level === lv && !t.isCards; }); }
  function levelDecks(lv) { return topics.filter(function (t) { return t.level === lv && t.isCards; }); }
  function best(id) { return state.progress[id] || 0; }
  function levelPct(lv) {
    var ts = levelTopics(lv); if (!ts.length) return 0;
    return Math.round(ts.reduce(function (s, t) { return s + best(t.id); }, 0) / ts.length);
  }
  function h(html) { app.innerHTML = html; window.scrollTo(0, 0); if (typeof markLocks === "function") markLocks(app); }
  /* Amina's avatar with a mood for result, empty and waiting screens */
  function avState(mood, cls) { return window.RWA_AVATAR ? '<div class="av-state ' + (cls || "") + '">' + RWA_AVATAR({ crop: "bust", mood: mood }) + '</div>' : ""; }
  function moodFor(pct) { return pct >= 90 ? "cheer" : pct >= 60 ? "happy" : "think"; }

  /* ---------- calmer look: remove decorative emoji from menus, buttons, headings and labels ----------
     Topic icons, the 🔊 buttons, the streak/XP chip and the avatar are kept. */
  var EMO = /(?:[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2B00}-\u{2BFF}\u{1F1E6}-\u{1F1FF}\u{3297}\u{3299}]\uFE0F?\u20E3?(?:\u200D[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]\uFE0F?)*)[ \u00A0]?/gu;
  var EMO_IN = ".mainnav a, .btn, .tag, h1, h2, h3, h4, .section-title, .tp-tabs a, .kb-toggle, .bk-opt, summary, .best, .day-badge, .level-head p, .tip, .box.short, .ann, .feedback, .pl-banner, .goal-box, .review-box, .book-box, .ws-foot, .tr-prog, .wotd-label, label, .opt, .dlg-opt, th, .meta, .back, .hw-items, .tp-stats, .small, .muted, .work-top, .work-reply, .tr-end, .score";
  var EMO_KEEP = ".icon, .say, .stats-chip, .rwa-avatar, .s-ic, .cul-words, .rv-ic, .b-ic, .bubble, textarea, input, .cw-grid, .buddy, .pl-banner > span, .tcard, .ex, .tt td";
  /* topic icons: emoji → one consistent set of line icons (data/icons.js) */
  function iconize(root) {
    var els = [];
    if (root.matches && root.matches(".icon, .s-ic, .cb-icon")) els.push(root);
    root.querySelectorAll && root.querySelectorAll(".icon, .s-ic, .cb-icon").forEach(function (e) { els.push(e); });
    els.forEach(function (el) {
      if (el.dataset.ic || el.children.length) return;
      var k = el.textContent.trim(), path = (RWA.ICONS || {})[k], letter = (RWA.ICON_LETTERS || {})[k];
      if (letter) { el.dataset.ic = "1"; el.classList.add("ic-letter"); el.textContent = letter; return; }
      if (!path) return;
      el.dataset.ic = "1";
      el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>';
    });
  }
  function deEmoji(root) {
    if (!root || !root.querySelectorAll) return;
    iconize(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var el = t.parentElement; if (!el || !EMO.test(t.nodeValue)) { EMO.lastIndex = 0; return; }
      EMO.lastIndex = 0;
      if (!el.closest(EMO_IN) || el.closest(EMO_KEEP)) return;
      var v = t.nodeValue.replace(EMO, "");
      if (!v.trim() && !t.previousSibling && !t.nextSibling) return; /* an emoji-only button stays */
      t.nodeValue = v;
    });
  }
  if (window.MutationObserver) new MutationObserver(function (ms) {
    ms.forEach(function (m) { m.addedNodes.forEach(function (nd) { if (nd.nodeType === 1) deEmoji(nd); else if (nd.nodeType === 3 && nd.parentElement) deEmoji(nd.parentElement); }); });
  }).observe(document.body, { childList: true, subtree: true });
  deEmoji(document.body);

  /* ---------- header ---------- */
  function renderHeader() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll(".av-slot").forEach(function (el) { if (!el.firstChild) el.innerHTML = RWA_AVATAR({ crop: "bust" }); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === state.lang); });
    renderStatsChip();
    var hb = document.getElementById("helloBtn");
    if (ACC.on && ACC.user) hb.textContent = (isTeacher() ? "👩‍🏫 " : "👤 ") + (state.name || L().aAccount);
    else if (ACC.on) hb.textContent = "🔑 " + L().aLogin;
    else hb.textContent = state.name ? L().hello + ", " + state.name + " ✎" : L().guest;
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = L()[el.dataset.t]; });
    document.querySelectorAll("[data-ph]").forEach(function (el) { el.placeholder = L()[el.dataset.ph]; });
    var pp = location.hash.replace(/^#\/?/, "").split("/"), sec = pp[0] === "" || pp[0] === "course" ? "home" : "practice";
    if (pp[0] === "cases" || (byId[pp[1]] && isCaseSec(byId[pp[1]]))) sec = "cases";
    else if (pp[0] === "theory") sec = "theory";
    else if (pp[0] === "reading") sec = "reading";
    else if (pp[0] === "cards") sec = "cards";
    else if (pp[0] === "listening") sec = "listening";
    else if (pp[0] === "tests") sec = "tests";
    else if (pp[0] === "trainers") sec = "trainers";
    else if (pp[0] === "send") sec = "send";
    else if (pp[0] === "culture") sec = "culture";
    else if (pp[0] === "me" || pp[0] === "mistakes") sec = "me";
    document.querySelectorAll(".mainnav a").forEach(function (a) { a.classList.toggle("on", a.dataset.nav === sec); a.classList.remove("paid"); });
    document.querySelectorAll(".bottomnav a").forEach(function (a) { a.classList.toggle("on", a.dataset.bn === sec); });
    if (typeof markLocks === "function" && (!ACC.on || ACC.ready)) markLocks(document.getElementById("mainnav"));
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      state.lang = b.dataset.lang; Store.set("lang", state.lang); renderHeader();
      if (state.run) renderRun(); else route();
    });
  });
  document.getElementById("themeBtn").addEventListener("click", function () {
    var t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t); Store.set("theme", t);
  });
  document.getElementById("helloBtn").addEventListener("click", function () {
    if (!ACC.on) return showNameModal();
    if (ACC.user) return showAccountModal();
    location.hash = "#/login";
  });

  function showNameModal() {
    var bg = document.createElement("div");
    bg.className = "modal-bg";
    bg.innerHTML = '<div class="modal"><div class="modal-av">' + RWA_AVATAR({ crop: "bust" }) + '</div><h2>' + esc(L().welcome) + '</h2><p>' + esc(L().welcomeText) +
      '</p><input class="answer-input" id="nameInput" maxlength="30" placeholder="' + esc(L().namePh) + '" value="' + esc(state.name) +
      '"><div class="btn-row"><button class="btn" id="nameSave">' + esc(L().save) + '</button><button class="btn light" id="nameLater">' + esc(L().later) +
      '</button></div><p style="margin:16px 0 0"><button class="kb-toggle" id="resetBtn">' + esc(L().reset) + '</button></p></div>';
    document.body.appendChild(bg);
    var inp = bg.querySelector("#nameInput"); inp.focus();
    function close() { Store.set("asked", true); bg.remove(); renderHeader(); if (!state.run) route(); }
    bg.querySelector("#nameSave").onclick = function () { state.name = inp.value.trim(); Store.set("name", state.name); close(); };
    bg.querySelector("#nameLater").onclick = close;
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") bg.querySelector("#nameSave").click(); });
    bg.querySelector("#resetBtn").onclick = function () {
      if (confirm(L().confirmReset)) { Store.clear(); state.progress = {}; state.name = ""; Store.set("lang", state.lang); close(); }
    };
    bg.addEventListener("click", function (e) { if (e.target === bg) close(); });
  }


  /* ---------- accounts (Supabase): login, invite-only sign-up, progress sync ---------- */
  var CFG = window.RWA_CONFIG || {};
  var ACC = { on: !!(CFG.supabaseUrl && CFG.supabaseKey), sb: null, user: null, profile: null, ready: false, recovery: false, msg: "" };
  function isTeacher() { return !!(ACC.profile && ACC.profile.role === "teacher"); }
  /* downloading whole levels as PDF is only for the teacher */
  function canBook() { return ACC.on ? isTeacher() && Store.get("teacher", false) : Store.get("teacher", false); }   /* only in teacher mode, never in the student view */
  function unlockAll() { return ACC.on ? isTeacher() && Store.get("teacher", false) : Store.get("teacher", false); }
  function syncedKeys() {
    var out = [];
    try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf("rwa:") === 0 && LOCAL_ONLY.indexOf(k.slice(4)) < 0) out.push(k); }); } catch (e) {}
    return out;
  }
  function snapshot() { var o = {}; syncedKeys().forEach(function (k) { try { o[k.slice(4)] = JSON.parse(localStorage.getItem(k)); } catch (e) {} }); return o; }
  function applySnapshot(d) {
    syncedKeys().forEach(function (k) { localStorage.removeItem(k); });
    Object.keys(d || {}).forEach(function (k) { if (LOCAL_ONLY.indexOf(k) < 0) try { localStorage.setItem("rwa:" + k, JSON.stringify(d[k])); } catch (e) {} });
    state.progress = Store.get("progress", {}); state.level = Store.get("level", state.level);
  }
  var pushTimer = null;
  function pushNow() {
    if (!ACC.user) return;
    ACC.sb.from("progress").upsert({ user_id: ACC.user.id, data: snapshot(), updated_at: new Date().toISOString() }).then(function () {});
  }
  function schedulePush() { if (!ACC.user) return; clearTimeout(pushTimer); pushTimer = setTimeout(pushNow, 1500); }
  window.addEventListener("pagehide", function () { if (pushTimer) { clearTimeout(pushTimer); pushNow(); } });

  function authError(err) {
    var s = L(), m = String((err && (err.message || err.error_description)) || err || "");
    if (/INVALID_INVITE|saving new user|Database error/i.test(m)) return s.eInvite;
    if (/Invalid login credentials/i.test(m)) return s.eCreds;
    if (/not confirmed/i.test(m)) return s.eConfirm;
    if (/already registered|already been registered|already exists/i.test(m)) return s.eExists;
    if (/password/i.test(m) && /(least|short|weak|characters)/i.test(m)) return s.eWeak;
    if (/rate|too many|429/i.test(m)) return s.eRate;
    if (/fetch|network|Failed to/i.test(m)) return s.eNet;
    return s.eGeneric + " " + m;
  }
  function afterLogin(user) {
    ACC.user = user;
    return Promise.all([
      ACC.sb.from("profiles").select("display_name, role, access, trial_ends").eq("id", user.id).maybeSingle(),
      ACC.sb.from("progress").select("data").eq("user_id", user.id).maybeSingle()
    ]).then(function (r) {
      ACC.profile = (r[0] && r[0].data) || { display_name: "", role: "student" };
      var d = r[1] && r[1].data && r[1].data.data;
      if (d && Object.keys(d).length) applySnapshot(d); else pushNow();   /* first login: keep what was done on this device */
      state.name = ACC.profile.display_name || ""; Store.set("name", state.name);
      ACC.ready = true;
      loadSchool(true).then(function () { if (/^#\/(login|signup|forgot|join)/.test(location.hash)) { var back = Store.get("afterAuth", ""); Store.set("afterAuth", ""); location.hash = back || "#/"; } else route(); });
      setTimeout(function () { Buddy.say(state.name ? L().buddyHiName.replace("{n}", state.name) : L().buddyHi, true, 6000); }, 800);
    }).catch(function (e) { ACC.ready = true; ACC.msg = authError(e); route(); });
  }
  function logout() {
    clearTimeout(pushTimer);
    var done = function () { applySnapshot({}); ACC.user = null; ACC.profile = null; state.name = ""; Store.set("teacher", false); location.hash = "#/login"; route(); };
    if (ACC.user) { ACC.sb.from("progress").upsert({ user_id: ACC.user.id, data: snapshot(), updated_at: new Date().toISOString() }).then(function () { ACC.sb.auth.signOut().then(done, done); }, done); }
    else done();
  }

  function renderAuth(mode) {
    var s = L(), base = location.origin + location.pathname;
    var tabs = '<div class="auth-tabs"><a href="#/login" class="' + (mode === "login" ? "on" : "") + '">' + esc(s.aLogin) + '</a><a href="#/signup" class="' + (mode === "signup" ? "on" : "") + '">' + esc(s.aSignup) + '</a></div>';
    var f = "";
    if (mode === "login") f = '<label>' + esc(s.aEmail) + '<input id="aEmail" type="email" autocomplete="email"></label><label>' + esc(s.aPassword) + '<input id="aPass" type="password" autocomplete="current-password"></label>' +
      '<button class="btn" id="aGo">' + esc(s.aLogin) + '</button><p class="auth-links"><a href="#/forgot">' + esc(s.aForgot) + '</a> · ' + esc(s.aNoAcc) + ' <a href="#/signup">' + esc(s.aSignup) + '</a></p>';
    else if (mode === "signup") f = '<label>' + esc(s.aName) + '<input id="aName" maxlength="60" autocomplete="name"></label><label>' + esc(s.aEmail) + '<input id="aEmail" type="email" autocomplete="email"></label>' +
      '<label>' + esc(s.aPassword) + ' <small>' + esc(s.aPassHint) + '</small><input id="aPass" type="password" autocomplete="new-password" minlength="8"></label>' +
      '<details class="code-box"' + (/^#\/signup/.test(location.hash) ? " open" : "") + '><summary>' + esc(s.suCode) + '</summary><input id="aCode" class="code-in" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="RWA-XXXX-XXXX-XXXX"><p class="muted small">' + esc(s.aCodeHint) + '</p></details>' +
      '<label class="chk"><input type="checkbox" id="aNews"> <span>' + esc(s.suNews) + '</span></label>' +
      '<button class="btn coral" id="aGo">' + esc(s.aSignup) + '</button><p class="muted small su-agree">' + esc(s.suAgree) + ' <a href="#/privacy" target="_blank">' + esc(s.suPrivacy) + '</a>.</p><p class="auth-links">' + esc(s.aHaveAcc) + ' <a href="#/login">' + esc(s.aLogin) + '</a></p>';
    else if (mode === "forgot") f = '<label>' + esc(s.aEmail) + '<input id="aEmail" type="email" autocomplete="email"></label><button class="btn" id="aGo">' + esc(s.aSendLink) + '</button><p class="auth-links"><a href="#/login">' + esc(s.aBackLogin) + '</a></p>';
    else f = '<label>' + esc(s.aNewPass) + ' <small>' + esc(s.aPassHint) + '</small><input id="aPass" type="password" autocomplete="new-password" minlength="8"></label><button class="btn" id="aGo">' + esc(s.aSavePass) + '</button>';
    h('<div class="auth-wrap"><div class="panel auth-card"><div class="modal-av">' + RWA_AVATAR({ crop: "bust" }) + '</div><h1>' + esc(mode === "newpass" ? s.aNewPass : mode === "signup" ? s.suT : s.aWelcomeTitle) + '</h1>' +
      (mode === "newpass" ? "" : '<p class="muted">' + esc(mode === "signup" ? s.suS : s.aWelcomeSub) + '</p>' + (mode !== "forgot" ? tabs : "")) +
      '<div class="auth-msg" id="aMsg">' + (ACC.msg ? esc(ACC.msg) : "") + '</div><form class="auth-form" id="aForm" onsubmit="return false">' + f + '</form></div></div>');
    ACC.msg = "";
    var msg = document.getElementById("aMsg"), go = document.getElementById("aGo");
    function val(id) { var e = document.getElementById(id); return e ? e.value.trim() : ""; }
    function show(t, ok) { msg.textContent = t; msg.className = "auth-msg " + (ok ? "ok" : "bad"); go.disabled = false; }
    go.onclick = function () {
      go.disabled = true; msg.textContent = ""; msg.className = "auth-msg";
      if (mode === "login") {
        if (!val("aEmail") || !document.getElementById("aPass").value) return show(s.eFill);
        ACC.sb.auth.signInWithPassword({ email: val("aEmail"), password: document.getElementById("aPass").value }).then(function (r) {
          if (r.error) return show(authError(r.error));
          afterLogin(r.data.user);
        }, function (e) { show(authError(e)); });
      } else if (mode === "signup") {
        var pw = document.getElementById("aPass").value;
        if (!val("aName") || !val("aEmail") || !pw) return show(s.eFill);
        if (pw.length < 8) return show(s.eWeak);
        var onb = Store.get("onb", {}), info = {};
        ["goal", "source", "minutes", "level"].forEach(function (k) { if (onb[k]) info[k] = String(onb[k]).slice(0, 40); });
        ACC.sb.auth.signUp({ email: val("aEmail"), password: pw, options: { emailRedirectTo: base, data: { name: val("aName"), invite_code: val("aCode").toUpperCase(), news: !!(document.getElementById("aNews") || {}).checked, info: info } } }).then(function (r) {
          if (r.error) return show(authError(r.error));
          Store.set("started", true);
          if (r.data.session) { if (onb.level === "test") location.hash = "#/placement"; return afterLogin(r.data.user); }
          document.getElementById("aForm").innerHTML = ""; show(s.aCheckEmail, true);
        }, function (e) { show(authError(e)); });
      } else if (mode === "forgot") {
        if (!val("aEmail")) return show(s.eFill);
        ACC.sb.auth.resetPasswordForEmail(val("aEmail"), { redirectTo: base }).then(function () { show(s.aResetSent, true); }, function () { show(s.aResetSent, true); });
      } else {
        var np = document.getElementById("aPass").value;
        if (np.length < 8) return show(s.eWeak);
        ACC.sb.auth.updateUser({ password: np }).then(function (r) {
          if (r.error) return show(authError(r.error));
          ACC.recovery = false; show(s.aPassSaved, true); setTimeout(function () { afterLogin(r.data.user); }, 900);
        }, function (e) { show(authError(e)); });
      }
    };
    document.getElementById("aForm").addEventListener("keydown", function (e) { if (e.key === "Enter") go.click(); });
  }

  function showAccountModal() {
    var s = L(), bg = document.createElement("div");
    bg.className = "modal-bg";
    bg.innerHTML = '<div class="modal"><div class="modal-av">' + RWA_AVATAR({ crop: "bust" }) + '</div><h2>' + esc(s.aAccount) + '</h2><p class="muted">' + esc(ACC.user.email) + '<br>' + esc(s.aSynced) + '</p>' +
      '<input class="answer-input" id="nameInput" maxlength="60" placeholder="' + esc(s.namePh) + '" value="' + esc(state.name) + '">' +
      '<div class="btn-row"><button class="btn" id="nameSave">' + esc(s.aSaveName) + '</button><a class="btn light" href="#/me" id="meLink">📈 ' + esc(s.meTitle) + '</a>' + (isTeacher() ? '<a class="btn light" href="#/teacher-panel" id="tpLink">👩‍🏫 ' + esc(s.tpTitle) + '</a>' : "") +
      '<button class="btn ghost" id="logoutBtn">' + esc(s.aLogout) + '</button></div></div>';
    document.body.appendChild(bg);
    function close() { bg.remove(); }
    bg.querySelector("#nameSave").onclick = function () {
      var n = bg.querySelector("#nameInput").value.trim().slice(0, 60);
      ACC.sb.from("profiles").update({ display_name: n }).eq("id", ACC.user.id).then(function () {});
      state.name = n; ACC.profile.display_name = n; Store.set("name", n); close(); renderHeader();
    };
    bg.querySelector("#logoutBtn").onclick = function () { close(); logout(); };
    var tl = bg.querySelector("#tpLink"); if (tl) tl.onclick = close;
    bg.querySelector("#meLink").onclick = close;
    bg.addEventListener("click", function (e) { if (e.target === bg) close(); });
  }

  /* ---------- school data: homework, announcements, teacher comments ---------- */
  var SCHOOL = { hw: [], ann: [], fb: [], groups: [], at: 0 };
  function loadSchool(force) {
    if (!ACC.on || !ACC.user) return Promise.resolve();
    if (!force && Date.now() - SCHOOL.at < 60000) return Promise.resolve();
    SCHOOL.at = Date.now();
    var q = [
      ACC.sb.from("assignments").select("*").order("created_at", { ascending: false }).limit(60),
      ACC.sb.from("announcements").select("*").order("created_at", { ascending: false }).limit(20),
      ACC.sb.from("feedback").select("*").order("created_at", { ascending: false }).limit(100),
      ACC.sb.from("groups").select("*").order("name"),
      ACC.sb.from("submissions").select("id").eq("student_id", ACC.user.id).not("reply", "is", null).eq("seen", false)
    ];
    return Promise.all(q).then(function (r) {
      SCHOOL.hw = r[0].data || []; SCHOOL.ann = r[1].data || []; SCHOOL.fb = r[2].data || []; SCHOOL.groups = r[3].data || [];
      SCHOOL.subNew = (r[4] && r[4].data || []).length;
    }, function () {});
  }
  function isAssigned(id) {
    if (!ACC.on || !ACC.user) return false;
    return SCHOOL.hw.some(function (a) { return (a.items || []).some(function (i) { return i.id === id; }); });
  }
  /* homework items: { k: topic | reading | listening | deck | test, id } */
  function localData() {
    return { progress: state.progress, reading: Store.get("reading", {}), listening: Store.get("listening", {}), known: Store.get("known", {}), tests: Store.get("tests", {}) };
  }
  function itemDone(it, D) {
    D = D || {};
    if (it.k === "topic") return ((D.progress || {})[it.id] || 0) > 0;
    if (it.k === "reading") return (D.reading || {})[it.id] != null;
    if (it.k === "listening") return (D.listening || {})[it.id] != null;
    if (it.k === "deck") { var t = byId[it.id]; return ((D.progress || {})[it.id] || 0) > 0 || (t && ((D.known || {})[it.id] || []).length >= t.items.length); }
    if (it.k === "test") return (D.tests || {})[it.id] != null;
    return false;
  }
  function itemLabel(it) {
    var s = L();
    if (it.k === "topic" || it.k === "deck") { var t = byId[it.id]; return t ? (it.k === "deck" ? "🃏 " : "✏️ ") + t.level + " · " + tr(t.title) : it.id; }
    if (it.k === "reading") { var x = textById[it.id]; return x ? "📚 " + x.level + " · " + x.title.ru : it.id; }
    if (it.k === "listening") { var l = listenById[it.id]; return l ? "🎧 " + l.level + " · " + l.title.ru : it.id; }
    if (it.k === "test") return "🏆 " + s.testsTitle + " · " + it.id;
    return it.id;
  }
  function itemHref(it) {
    return it.k === "topic" ? "#/topic/" + it.id : it.k === "deck" ? "#/cards/" + it.id : it.k === "reading" ? "#/reading/" + it.id : it.k === "listening" ? "#/listening/" + it.id : "#/tests/" + it.id;
  }
  function dueLabel(d) {
    if (!d) return "";
    var s = L(), late = new Date(d) < new Date();
    return '<span class="tag' + (late ? " late" : "") + '">⏰ ' + esc(s.hwDue) + " " + esc(fmtDate(d)) + '</span>';
  }
  function groupName(id) { var g = SCHOOL.groups.filter(function (x) { return x.id === id; })[0]; return g ? g.name : L().hwAll; }

  /* the block on the student's home page */
  function schoolBlock() {
    var s = L(), D = localData(), html = "";
    var weekAgo = Date.now() - 7 * 864e5;
    SCHOOL.ann.slice(0, 3).forEach(function (a) {
      html += '<div class="ann">📢 <span>' + esc(a.body) + '</span><small>' + esc(fmtDate(a.created_at)) + '</small></div>';
    });
    var unseen = SCHOOL.fb.filter(function (f) { return !f.seen; }).length;
    if (SCHOOL.subNew) html += '<a class="ann fb-btn" href="#/send">✉️ <span>' + esc(s.sendNewReply) + '</span><b class="dot"></b></a>';
    if (SCHOOL.fb.length) html += '<button class="ann fb-btn" id="fbOpen">💬 <span>' + esc(unseen ? s.fbNew.replace("{n}", unseen) : s.fbAll) + '</span>' + (unseen ? '<b class="dot"></b>' : "") + '</button>';
    var hws = SCHOOL.hw.filter(function (a) {
      var done = a.items.every(function (i) { return itemDone(i, D); });
      return !done || !a.due_at || new Date(a.due_at).getTime() > weekAgo;
    });
    if (hws.length) {
      html += '<h2 class="section-title">📝 ' + esc(s.hwTitle) + '</h2><div class="hw-list">' + hws.map(function (a) {
        var n = a.items.filter(function (i) { return itemDone(i, D); }).length;
        return '<div class="hw-card' + (n === a.items.length ? " done" : "") + '"><div class="hw-top"><b>' + esc(a.title) + '</b>' + dueLabel(a.due_at) + '</div>' +
          (a.note ? '<p class="muted small">' + esc(a.note) + '</p>' : "") + '<div class="bar"><i style="width:' + Math.round(n / Math.max(1, a.items.length) * 100) + '%"></i></div>' +
          '<ul class="hw-items">' + a.items.map(function (i) {
            var d = itemDone(i, D);
            return '<li class="' + (d ? "ok" : "") + '">' + (d ? "✅" : "⬜") + ' <a href="' + itemHref(i) + '">' + esc(itemLabel(i)) + '</a></li>';
          }).join("") + '</ul><div class="muted small">' + n + " / " + a.items.length + " " + esc(s.hwDone) + '</div></div>';
      }).join("") + '</div>';
    }
    return html ? '<div class="school">' + html + '</div>' : "";
  }
  function injectSchool() {
    if (!ACC.on || !ACC.user || isTeacher()) return;
    var put = function () {
      if (!/^#?\/?$/.test(location.hash.replace(/^#\/level\/.*/, ""))) { /* only on the home page */ }
      var old = app.querySelector(".school"); if (old) old.remove();
      var hero = app.querySelector(".hero"); if (!hero) return;
      hero.insertAdjacentHTML("afterend", schoolBlock());
      var fo = document.getElementById("fbOpen"); if (fo) fo.onclick = showFeedback;
    };
    put(); loadSchool(false).then(put);
  }
  function showFeedback() {
    var s = L(), bg = document.createElement("div");
    bg.className = "modal-bg";
    bg.innerHTML = '<div class="modal wide"><h2>💬 ' + esc(s.fbTitle) + '</h2><div class="fb-list">' + SCHOOL.fb.map(function (f) {
      var lv = f.ref.replace("test:", ""), run = Store.get("testrun:" + lv, null), w = run && run.parts && run.parts[4] && run.parts[4].text;
      return '<div class="fb-item"><div class="muted small">' + esc(s.tWriting) + " · " + esc(lv) + " · " + esc(fmtDate(f.created_at)) + '</div>' +
        (w ? '<details><summary>' + esc(s.tYourText) + '</summary><p class="tp-writing">' + esc(w) + '</p></details>' : "") + '<p class="fb-body">' + esc(f.body) + '</p></div>';
    }).join("") + '</div><div class="btn-row" style="justify-content:center"><button class="btn" id="fbClose">OK</button></div></div>';
    document.body.appendChild(bg);
    var ids = SCHOOL.fb.filter(function (f) { return !f.seen; }).map(function (f) { return f.id; });
    if (ids.length) ACC.sb.from("feedback").update({ seen: true }).in("id", ids).then(function () { SCHOOL.fb.forEach(function (f) { f.seen = true; }); });
    function close() { bg.remove(); injectSchool(); }
    bg.querySelector("#fbClose").onclick = close;
    bg.addEventListener("click", function (e) { if (e.target === bg) close(); });
  }

  /* ---------- teacher panel ---------- */
  function fmtDate(d) { if (!d) return "—"; var x = new Date(d); return x.toLocaleDateString(state.lang === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "short", year: "numeric" }); }
  function copyText(t, b) {
    var s = L(), ok = function () { var o = b.textContent; b.textContent = "✓ " + s.tpCopied; setTimeout(function () { b.textContent = o; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, ok); else ok();
  }
  function groupOptions(sel, withAll, allLabel) {
    var s = L();
    return (withAll ? '<option value="">' + esc(allLabel || s.hwAll) + '</option>' : "") + SCHOOL.groups.map(function (g) {
      return '<option value="' + g.id + '"' + (sel === g.id ? " selected" : "") + '>' + esc(g.name) + '</option>';
    }).join("");
  }
  function studentData(st) { var d = st.data || {}; return { progress: d.progress || {}, reading: d.reading || {}, listening: d.listening || {}, known: d.known || {}, tests: d.tests || {} }; }
  function download(name, obj) {
    var blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" }), a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function renderTeacherPanel(tab) {
    var s = L();
    if (!ACC.on || !isTeacher()) return h('<div class="panel center"><h2>🔒 ' + esc(s.tpOnlyTeacher) + '</h2><a class="btn" href="#/">' + esc(s.toTopics) + '</a></div>');
    tab = tab || "students";
    var tabs = [["students", "🎓 " + s.tpStudents], ["groups", "👥 " + s.tpGroups], ["homework", "📝 " + s.hwTitle], ["works", "✉️ " + s.tpWorks], ["news", "📢 " + s.tpNews], ["backup", "💾 " + s.tpBackup]];
    var on = Store.get("teacher", false);
    h('<section class="hero hero-small hero-tests"><div><h1>👩‍🏫 ' + esc(s.tpTitle) + '</h1><p>' + esc(ACC.user.email) + '</p></div>' +
      '<button class="btn small ' + (on ? "" : "light") + '" id="tpUnlock">' + (on ? "🔓 " + esc(s.tpUnlockOn) : "🔒 " + esc(s.tpUnlock)) + '</button></section>' +
      '<div class="tp-tabs">' + tabs.map(function (t) { return '<a href="#/teacher-panel/' + t[0] + '" class="' + (t[0] === tab ? "on" : "") + '">' + esc(t[1]) + '</a>'; }).join("") + '</div>' +
      '<div id="tpBody" class="panel muted">' + esc(s.aLoading) + '</div>');
    document.getElementById("tpUnlock").onclick = function () { Store.set("teacher", !Store.get("teacher", false)); renderTeacherPanel(tab); };
    var q = [ACC.sb.rpc("teacher_students"), ACC.sb.from("groups").select("*").order("name"), ACC.sb.from("invites").select("*").order("created_at", { ascending: false }),
      ACC.sb.from("assignments").select("*").order("created_at", { ascending: false }), ACC.sb.from("announcements").select("*").order("created_at", { ascending: false }),
      ACC.sb.from("feedback").select("*").order("created_at", { ascending: false })];
    Promise.all(q).then(function (r) {
      var err = r.filter(function (x) { return x.error; })[0];
      var body = document.getElementById("tpBody"); if (!body) return;
      if (err) { body.textContent = authError(err.error); return; }
      var T = { students: r[0].data || [], groups: r[1].data || [], invites: r[2].data || [], hw: r[3].data || [], ann: r[4].data || [], fb: r[5].data || [] };
      SCHOOL.groups = T.groups;
      body.className = "panel";
      var redo = function () { renderTeacherPanel(tab); };
      ({ students: tpStudents, groups: tpGroups, homework: tpHomework, works: tpWorks, news: tpNews, backup: tpBackup })[tab](body, T, redo);
    }, function (e) { var b = document.getElementById("tpBody"); if (b) b.textContent = authError(e); });
  }

  function tpStudents(body, T, redo) {
    var s = L(), filter = Store.get("tpFilter", "");
    var list = T.students.filter(function (st) { return !filter || (filter === "none" ? !st.group_id : st.group_id === filter); });
    var html = '<div class="tp-head"><h2>🎓 ' + esc(s.tpStudents) + ' <span class="muted">(' + list.length + ')</span></h2><label class="tp-filter">' + esc(s.tpGroup) + ': <select id="tpFilter"><option value="">' + esc(s.tpAllGroups) + '</option>' +
      groupOptions(filter, false) + '<option value="none"' + (filter === "none" ? " selected" : "") + '>' + esc(s.tpNoGroup) + '</option></select></label></div>';
    html += tpSourceStats(T.students);
    if (!list.length) html += '<div class="empty">' + avState("think", "empty-av") + '<p class="muted">' + esc(s.tpNoStudents) + '</p></div>';
    html += '<div class="tp-students">' + list.map(function (st) {
      var d = studentData(st), pr = d.progress, kn = d.known, ts = d.tests;
      var words = Object.keys(kn).reduce(function (a, k) { return a + (kn[k] || []).length; }, 0);
      var avg = Object.keys(pr).length ? Math.round(Object.keys(pr).reduce(function (a, k) { return a + pr[k]; }, 0) / Object.keys(pr).length) : 0;
      var streak = streakOf(st.data && st.data.activity);
      var tests = LEVELS.filter(function (lv) { return ts[lv] != null; }).map(function (lv) { return '<span class="tag' + (ts[lv] >= 66 ? " ok" : "") + '">' + lv + ": " + ts[lv] + '%</span>'; }).join(" ") || "—";
      var writings = LEVELS.map(function (lv) {
        var run = st.data && st.data["testrun:" + lv], w = run && run.parts && run.parts[4];
        if (!w || !w.text) return "";
        var fbs = T.fb.filter(function (f) { return f.student_id === st.id && f.ref === "test:" + lv; });
        return '<details><summary>✍️ ' + lv + (fbs.length ? " · 💬 " + fbs.length : "") + '</summary><p class="tp-writing">' + esc(w.text) + '</p>' +
          fbs.map(function (f) { return '<div class="fb-item mine"><p class="fb-body">' + esc(f.body) + '</p><div class="muted small">' + esc(fmtDate(f.created_at)) + ' · <button class="linkbtn" data-delfb="' + f.id + '">' + esc(s.tpDelete) + '</button></div></div>'; }).join("") +
          '<textarea class="fb-in" data-fbfor="' + st.id + '" data-lv="' + lv + '" placeholder="' + esc(s.fbPlaceholder) + '"></textarea><button class="btn small" data-sendfb="' + st.id + '" data-lv="' + lv + '">' + esc(s.fbSend) + '</button></details>';
      }).join("");
      return '<div class="tp-student' + (st.banned ? " banned" : "") + '" data-sid="' + st.id + '"><div class="tp-s-head"><b>' + esc(st.display_name || "—") + ' ' + tpAccessTag(st) + (st.banned ? ' <span class="tag late">⛔ ' + esc(s.tpBlocked) + '</span>' : "") + '</b><span class="muted">' + esc(st.email) + '</span></div>' +
        '<label class="small">' + esc(s.tpGroup) + ': <select data-setgroup="' + st.id + '"><option value="">' + esc(s.tpNoGroup) + '</option>' + groupOptions(st.group_id, false) + '</select></label>' +
        '<div class="muted small">' + esc(s.tpJoined) + ": " + esc(fmtDate(st.joined)) + " · " + esc(s.tpLast) + ": " + esc(fmtDate(st.updated_at || st.last_sign_in)) + (streak ? " · 🔥 " + streak : "") + (st.data && st.data.xp ? " · ⭐ " + st.data.xp : "") + '</div>' +
        '<div class="tp-stats"><span><b>' + Object.keys(pr).length + '</b> ' + esc(s.tpTopics) + (avg ? " (" + avg + "%)" : "") + '</span><span><b>' + Object.keys(d.reading).length + '</b> ' + esc(s.tpTexts) + '</span>' +
        '<span><b>' + Object.keys(d.listening).length + '</b> ' + esc(s.tpListens) + '</span><span><b>' + words + '</b> ' + esc(s.tpWords) + '</span></div>' +
        '<div class="small">🏆 ' + esc(s.tpTestsDone) + ': ' + tests + '</div>' + (writings ? '<div class="tp-writings">' + writings + '</div>' : "") +
        '<div class="tp-actions">' + (st.access !== "full" ? '<button class="btn small" data-acc="' + st.id + '" data-a="full">' + esc(s.tpGiveFull) + '</button><button class="btn small light" data-acc="' + st.id + '" data-a="trial">' + esc(s.tpGiveTrial) + '</button>' : "") +
        '<button class="btn small light" data-block="' + st.id + '" data-on="' + (st.banned ? 0 : 1) + '">' + esc(st.banned ? s.tpUnblock : s.tpBlock) + '</button>' +
        '<button class="btn small ghost danger" data-delst="' + st.id + '" data-name="' + esc(st.display_name || st.email) + '">🗑 ' + esc(s.tpDeleteSt) + '</button></div></div>';
    }).join("") + '</div>';
    body.innerHTML = html;
    document.getElementById("tpFilter").onchange = function () { Store.set("tpFilter", this.value); redo(); };
    body.querySelectorAll("[data-setgroup]").forEach(function (sel) {
      sel.onchange = function () { ACC.sb.rpc("teacher_set_group", { p_student: sel.dataset.setgroup, p_group: sel.value || null }).then(function (r) { if (r.error) alert(authError(r.error)); }); };
    });
    body.querySelectorAll("[data-sendfb]").forEach(function (b) {
      b.onclick = function () {
        var ta = body.querySelector('[data-fbfor="' + b.dataset.sendfb + '"][data-lv="' + b.dataset.lv + '"]'), v = ta.value.trim(); if (!v) return;
        b.disabled = true;
        ACC.sb.from("feedback").insert({ student_id: b.dataset.sendfb, ref: "test:" + b.dataset.lv, body: v.slice(0, 3000) }).then(function (r) { if (r.error) { b.disabled = false; return alert(authError(r.error)); } redo(); });
      };
    });
    ACC.sb.from("access_requests").select("student_id").then(function (r) {
      var rq = (r && r.data) || []; if (!rq.length) return;
      rq.forEach(function (q) {
        var card = body.querySelector('[data-sid="' + q.student_id + '"]'); if (!card) return;
        card.classList.add("asks"); var b = card.querySelector(".tp-s-head b"); if (b) b.insertAdjacentHTML("beforeend", ' <span class="tag req">' + esc(s.tpReq) + '</span>');
        card.parentNode.insertBefore(card, card.parentNode.firstChild);
      });
      var head = body.querySelector(".tp-head"); if (head) head.insertAdjacentHTML("afterend", '<div class="tp-reqs">' + esc(s.tpReqN.replace("{n}", rq.length)) + '</div>');
    });
    body.querySelectorAll("[data-acc]").forEach(function (b) {
      b.onclick = function () { b.disabled = true; ACC.sb.rpc("teacher_set_access", { p_id: b.dataset.acc, p_access: b.dataset.a, p_days: 7 }).then(function (r) { if (r.error) alert(authError(r.error)); redo(); }); };
    });
    body.querySelectorAll("[data-delfb]").forEach(function (b) { b.onclick = function () { ACC.sb.from("feedback").delete().eq("id", b.dataset.delfb).then(redo); }; });
    body.querySelectorAll("[data-block]").forEach(function (b) {
      b.onclick = function () {
        var block = b.dataset.on === "1"; if (block && !confirm(s.tpBlockConfirm)) return;
        ACC.sb.rpc("teacher_block_student", { p_student: b.dataset.block, p_block: block }).then(function (r) { if (r.error) alert(authError(r.error)); redo(); });
      };
    });
    body.querySelectorAll("[data-delst]").forEach(function (b) {
      b.onclick = function () {
        var name = b.dataset.name, typed = prompt(s.tpDeleteConfirm.replace("{n}", name));
        if (typed == null) return;
        var nn = function (x) { return String(x).toLowerCase().replace(/\s+/g, " ").trim(); };
        if (nn(typed) !== nn(name)) return alert(state.lang === "ru" ? "Имя введено не так, как в аккаунте. Аккаунт НЕ удалён." : "The name doesn't match. The account was NOT deleted.");
        ACC.sb.rpc("teacher_delete_student", { p_student: b.dataset.delst }).then(function (r) { if (r.error) alert(authError(r.error)); redo(); });
      };
    });
  }

  function tpGroups(body, T, redo) {
    var s = L();
    var html = '<h2>👥 ' + esc(s.tpGroups) + '</h2><div class="tp-form"><label>' + esc(s.tpGroupName) + '<input id="tpGName" maxlength="60"></label><button class="btn" id="tpGAdd">➕ ' + esc(s.tpGroupAdd) + '</button></div>' +
      '<div class="tp-groups">' + (T.groups.length ? T.groups.map(function (g) {
        var n = T.students.filter(function (st) { return st.group_id === g.id; }).length;
        return '<div class="tp-group"><b>' + esc(g.name) + '</b><span class="muted">' + n + " " + esc(s.tpStudentsN) + '</span><button class="btn small ghost" data-delg="' + g.id + '">' + esc(s.tpDelete) + '</button></div>';
      }).join("") : '<p class="muted">' + esc(s.tpNoGroups) + '</p>') + '</div>' +
      '<h2 style="margin-top:26px">🎟️ ' + esc(s.tpCodes) + '</h2><div class="tp-form"><label>' + esc(s.tpGroup) + '<select id="tpCGroup"><option value="">' + esc(s.tpNoGroup) + '</option>' + groupOptions("", false) + '</select></label>' +
      '<label>' + esc(s.tpUses) + '<input id="tpUses" type="number" min="1" max="100" value="1"></label><label>' + esc(s.tpDays) + '<input id="tpDays" type="number" min="1" max="90" value="14"></label>' +
      '<label>' + esc(s.tpNote) + '<input id="tpNote" maxlength="80"></label><button class="btn" id="tpCreate">➕ ' + esc(s.tpNewCode) + '</button></div><div id="tpNew"></div>';
    if (T.invites.length) html += '<div class="tt-wrap"><table class="tt"><thead><tr><th>' + esc(s.tpCode) + '</th><th>' + esc(s.tpGroup) + '</th><th>' + esc(s.tpNote) + '</th><th>' + esc(s.tpUsed) + '</th><th>' + esc(s.tpExpires) + '</th><th></th></tr></thead><tbody>' +
      T.invites.map(function (c) {
        var st = new Date(c.expires_at) < new Date() ? s.tpExpired : c.uses >= c.max_uses ? s.tpFull : s.tpActive;
        return '<tr><td><code>' + esc(c.code) + '</code></td><td>' + esc(c.group_id ? groupName(c.group_id) : "—") + '</td><td>' + esc(c.note) + '</td><td>' + c.uses + " / " + c.max_uses + '</td><td>' + esc(fmtDate(c.expires_at)) + ' <span class="tag">' + esc(st) + '</span></td>' +
          '<td class="nowrap"><button class="btn small light" data-copy="' + esc(c.code) + '">' + esc(s.tpCopy) + '</button> <button class="btn small ghost" data-del="' + esc(c.code) + '">' + esc(s.tpDelete) + '</button></td></tr>';
      }).join("") + '</tbody></table></div>';
    body.innerHTML = html;
    document.getElementById("tpGAdd").onclick = function () {
      var n = document.getElementById("tpGName").value.trim(); if (!n) return;
      ACC.sb.from("groups").insert({ name: n.slice(0, 60) }).then(function (r) { if (r.error) alert(authError(r.error)); redo(); });
    };
    body.querySelectorAll("[data-delg]").forEach(function (b) { b.onclick = function () { if (confirm(s.tpGroupDelConfirm)) ACC.sb.from("groups").delete().eq("id", b.dataset.delg).then(redo); }; });
    body.querySelectorAll("[data-copy]").forEach(function (b) { b.onclick = function () { copyText(b.dataset.copy, b); }; });
    body.querySelectorAll("[data-del]").forEach(function (b) { b.onclick = function () { if (confirm(s.tpDelConfirm)) ACC.sb.from("invites").delete().eq("code", b.dataset.del).then(redo); }; });
    document.getElementById("tpCreate").onclick = function () {
      var bt = this; bt.disabled = true;
      ACC.sb.rpc("create_invite", { p_uses: +document.getElementById("tpUses").value || 1, p_days: +document.getElementById("tpDays").value || 14,
        p_note: document.getElementById("tpNote").value.trim(), p_group: document.getElementById("tpCGroup").value || null }).then(function (r) {
        bt.disabled = false;
        var box = document.getElementById("tpNew");
        if (r.error) { box.innerHTML = '<p class="auth-msg bad">' + esc(authError(r.error)) + '</p>'; return; }
        box.innerHTML = '<div class="tp-newcode"><span>' + esc(s.tpGive) + '</span><code>' + esc(r.data) + '</code><button class="btn small" id="tpCopyNew">📋 ' + esc(s.tpCopy) + '</button></div>';
        document.getElementById("tpCopyNew").onclick = function () { copyText(r.data, this); };
      });
    };
  }

  function tpHomework(body, T, redo) {
    var s = L(), picked = [];
    var kinds = [["topic", "✏️ " + s.navPractice], ["reading", "📚 " + s.navReading], ["listening", "🎧 " + s.navListen], ["deck", "🃏 " + s.navCards], ["test", "🏆 " + s.navTests]];
    function optionsFor(k) {
      var byLv = {};
      var add = function (lv, id, label) { (byLv[lv] = byLv[lv] || []).push('<option value="' + id + '">' + esc(label) + '</option>'); };
      if (k === "topic") topics.filter(function (t) { return !t.isCards; }).forEach(function (t) { add(t.level === "CASES" ? s.navCases : t.level, t.id, tr(t.title)); });
      if (k === "deck") topics.filter(function (t) { return t.isCards; }).forEach(function (t) { add(t.level, t.id, tr(t.title)); });
      if (k === "reading") texts.forEach(function (x) { add(x.level, x.id, x.title.ru + " — " + x.title.en); });
      if (k === "listening") listens.forEach(function (x) { add(x.level, x.id, x.title.ru + " — " + x.title.en); });
      if (k === "test") LEVELS.forEach(function (lv) { add(lv, lv, s.testsTitle + " " + lv); });
      return Object.keys(byLv).map(function (lv) { return '<optgroup label="' + esc(lv) + '">' + byLv[lv].join("") + '</optgroup>'; }).join("");
    }
    var html = '<h2>📝 ' + esc(s.hwNew) + '</h2><div class="tp-form hw-form"><label>' + esc(s.hwName) + '<input id="hwTitle" maxlength="120" placeholder="' + esc(s.hwNamePh) + '"></label>' +
      '<label>' + esc(s.tpGroup) + '<select id="hwGroup">' + groupOptions("", true, s.hwAll) + '</select></label><label>' + esc(s.hwDue) + '<input id="hwDue" type="date"></label>' +
      '<label class="span2">' + esc(s.hwNote) + '<input id="hwNote" maxlength="500"></label></div>' +
      '<div class="tp-form hw-pick"><label>' + esc(s.hwKind) + '<select id="hwKind">' + kinds.map(function (k) { return '<option value="' + k[0] + '">' + esc(k[1]) + '</option>'; }).join("") + '</select></label>' +
      '<label class="span2">' + esc(s.hwItem) + '<select id="hwItem"></select></label><button class="btn light" id="hwAdd">➕ ' + esc(s.hwAdd) + '</button></div>' +
      '<div id="hwPicked" class="hw-picked"></div><div class="btn-row"><button class="btn" id="hwCreate">📨 ' + esc(s.hwCreate) + '</button><span id="hwMsg" class="muted"></span></div>' +
      '<h2 style="margin-top:28px">' + esc(s.hwGiven) + '</h2>';
    html += T.hw.length ? T.hw.map(function (a) {
      var studs = T.students.filter(function (st) { return !a.group_id || st.group_id === a.group_id; });
      var rows = studs.map(function (st) {
        var D = studentData(st), n = a.items.filter(function (i) { return itemDone(i, D); }).length;
        return '<tr><td>' + esc(st.display_name || st.email) + '</td>' + a.items.map(function (i) { return '<td class="c">' + (itemDone(i, D) ? "✅" : "⬜") + '</td>'; }).join("") + '<td class="c"><b>' + n + "/" + a.items.length + '</b></td></tr>';
      }).join("");
      return '<div class="hw-card teacher"><div class="hw-top"><b>' + esc(a.title) + '</b><span class="tag">👥 ' + esc(a.group_id ? groupName(a.group_id) : s.hwAll) + '</span>' + dueLabel(a.due_at) +
        '<button class="btn small ghost" data-delhw="' + a.id + '">' + esc(s.tpDelete) + '</button></div>' + (a.note ? '<p class="muted small">' + esc(a.note) + '</p>' : "") +
        '<div class="tt-wrap"><table class="tt hw-table"><thead><tr><th>' + esc(s.tpStudents) + '</th>' + a.items.map(function (i, k) { return '<th title="' + esc(itemLabel(i)) + '">' + (k + 1) + '</th>'; }).join("") + '<th>✓</th></tr></thead><tbody>' +
        (rows || '<tr><td colspan="' + (a.items.length + 2) + '" class="muted">' + esc(s.tpNoStudents) + '</td></tr>') + '</tbody></table></div>' +
        '<ol class="hw-legend">' + a.items.map(function (i) { return '<li>' + esc(itemLabel(i)) + '</li>'; }).join("") + '</ol></div>';
    }).join("") : '<p class="muted">' + esc(s.hwNone) + '</p>';
    body.innerHTML = html;
    var kindSel = document.getElementById("hwKind"), itemSel = document.getElementById("hwItem");
    function fill() { itemSel.innerHTML = optionsFor(kindSel.value); }
    kindSel.onchange = fill; fill();
    function drawPicked() {
      document.getElementById("hwPicked").innerHTML = picked.length ? picked.map(function (i, k) { return '<span class="chip">' + esc(itemLabel(i)) + ' <button data-unpick="' + k + '">×</button></span>'; }).join("") : '<span class="muted small">' + esc(s.hwEmpty) + '</span>';
      document.querySelectorAll("[data-unpick]").forEach(function (b) { b.onclick = function () { picked.splice(+b.dataset.unpick, 1); drawPicked(); }; });
    }
    drawPicked();
    document.getElementById("hwAdd").onclick = function () {
      var it = { k: kindSel.value, id: itemSel.value };
      if (it.id && !picked.some(function (p) { return p.k === it.k && p.id === it.id; }) && picked.length < 30) picked.push(it);
      drawPicked();
    };
    document.getElementById("hwCreate").onclick = function () {
      var t = document.getElementById("hwTitle").value.trim(), msg = document.getElementById("hwMsg");
      if (!t || !picked.length) { msg.textContent = s.hwNeed; return; }
      var due = document.getElementById("hwDue").value;
      ACC.sb.from("assignments").insert({ title: t.slice(0, 120), note: document.getElementById("hwNote").value.trim().slice(0, 500), items: picked,
        group_id: document.getElementById("hwGroup").value || null, due_at: due ? new Date(due + "T23:59:00").toISOString() : null }).then(function (r) {
        if (r.error) { msg.textContent = authError(r.error); return; }
        redo();
      });
    };
    body.querySelectorAll("[data-delhw]").forEach(function (b) { b.onclick = function () { if (confirm(s.hwDelConfirm)) ACC.sb.from("assignments").delete().eq("id", b.dataset.delhw).then(redo); }; });
  }

  function tpNews(body, T, redo) {
    var s = L();
    body.innerHTML = '<h2>📢 ' + esc(s.tpNews) + '</h2><p class="muted small">' + esc(s.tpNewsHint) + '</p><textarea id="annBody" class="fb-in" maxlength="1000" placeholder="' + esc(s.tpNewsPh) + '"></textarea>' +
      '<div class="tp-form"><label>' + esc(s.tpGroup) + '<select id="annGroup">' + groupOptions("", true, s.hwAll) + '</select></label><button class="btn" id="annPost">📢 ' + esc(s.tpPost) + '</button></div>' +
      (T.ann.length ? T.ann.map(function (a) {
        return '<div class="ann"><span>' + esc(a.body) + '</span><small>👥 ' + esc(a.group_id ? groupName(a.group_id) : s.hwAll) + " · " + esc(fmtDate(a.created_at)) + '</small><button class="btn small ghost" data-delann="' + a.id + '">' + esc(s.tpDelete) + '</button></div>';
      }).join("") : '<p class="muted">—</p>');
    document.getElementById("annPost").onclick = function () {
      var v = document.getElementById("annBody").value.trim(); if (!v) return;
      ACC.sb.from("announcements").insert({ body: v.slice(0, 1000), group_id: document.getElementById("annGroup").value || null }).then(function (r) { if (r.error) alert(authError(r.error)); redo(); });
    };
    body.querySelectorAll("[data-delann]").forEach(function (b) { b.onclick = function () { ACC.sb.from("announcements").delete().eq("id", b.dataset.delann).then(redo); }; });
  }

  function tpBackup(body, T) {
    var s = L();
    body.innerHTML = '<h2>💾 ' + esc(s.tpBackup) + '</h2><p>' + esc(s.tpBackupText) + '</p><button class="btn" id="bkGo">⬇️ ' + esc(s.tpBackupBtn) + '</button>' +
      '<p class="muted small" style="margin-top:14px">' + esc(s.tpBackupNote) + '</p>';
    document.getElementById("bkGo").onclick = function () {
      var d = new Date(), stamp = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      download("learn-with-amina-backup-" + stamp + ".json", { exported_at: d.toISOString(), students: T.students, groups: T.groups, invites: T.invites, homework: T.hw, announcements: T.ann, comments: T.fb });
    };
  }

  /* ---------- daily activity (for streaks) ---------- */
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function streakOf(act) {
    act = act || {}; var n = 0, d = new Date();
    if (!act[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (act[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ---------- motivation: XP, streak, badges, word of the day, my progress ---------- */
  function xp() { return Store.get("xp", 0); }
  function award(ok, pts) {
    var act = Store.get("activity", {}), k = dayKey(), isNewDay = !act[k];
    act[k] = (act[k] || 0) + 1; Store.set("activity", act);
    var gained = pts != null ? pts : ok ? 10 : 2;
    Store.set("xp", xp() + gained); addXpDay(gained);
    renderStatsChip();
    if (isNewDay && streakOf(act) > 1) setTimeout(function () { Buddy.say("🔥 " + L().streakUp.replace("{n}", streakOf(act)), true, 4000); }, 600);
    clearTimeout(award.t); award.t = setTimeout(checkBadges, 900);
  }
  function bestStreak() {
    var act = Store.get("activity", {}), days = Object.keys(act).sort(), best = 0, cur = 0, prev = null;
    days.forEach(function (d) {
      var t = new Date(d + "T12:00:00").getTime();
      cur = prev != null && Math.round((t - prev) / 864e5) === 1 ? cur + 1 : 1; prev = t; if (cur > best) best = cur;
    });
    return best;
  }
  function knownTotal() { var kn = Store.get("known", {}); return Object.keys(kn).reduce(function (a, k) { return a + (kn[k] || []).length; }, 0); }
  /* every badge: id, icon, en/ru name, en/ru requirement, test function */
  var BADGES = [
    ["first", "🌱", "First step", "Первый шаг", "Answer your first question", "Ответьте на первый вопрос", function (c) { return c.answers >= 1; }],
    ["xp500", "⭐", "500 XP", "500 очков", "Earn 500 XP", "Наберите 500 очков", function (c) { return c.xp >= 500; }],
    ["xp2000", "🌟", "2,000 XP", "2000 очков", "Earn 2,000 XP", "Наберите 2000 очков", function (c) { return c.xp >= 2000; }],
    ["xp10000", "💫", "10,000 XP", "10 000 очков", "Earn 10,000 XP", "Наберите 10 000 очков", function (c) { return c.xp >= 10000; }],
    ["streak3", "🔥", "3 days in a row", "3 дня подряд", "Practise 3 days in a row", "Занимайтесь 3 дня подряд", function (c) { return c.best >= 3; }],
    ["streak7", "🔥", "A full week", "Целая неделя", "Practise 7 days in a row", "Занимайтесь 7 дней подряд", function (c) { return c.best >= 7; }],
    ["streak30", "🏔️", "30-day streak", "30 дней подряд", "Practise 30 days in a row", "Занимайтесь 30 дней подряд", function (c) { return c.best >= 30; }],
    ["words50", "🃏", "50 words", "50 слов", "Learn 50 words in Flashcards", "Выучите 50 слов в карточках", function (c) { return c.words >= 50; }],
    ["words200", "📇", "200 words", "200 слов", "Learn 200 words", "Выучите 200 слов", function (c) { return c.words >= 200; }],
    ["words500", "🗃️", "500 words", "500 слов", "Learn 500 words", "Выучите 500 слов", function (c) { return c.words >= 500; }],
    ["read5", "📖", "Bookworm", "Книжный червь", "Finish 5 reading texts", "Прочитайте 5 текстов", function (c) { return c.read >= 5; }],
    ["read20", "📚", "Reader", "Читатель", "Finish 20 reading texts", "Прочитайте 20 текстов", function (c) { return c.read >= 20; }],
    ["listen5", "🎧", "Good ears", "Хороший слух", "Finish 5 listenings", "Выполните 5 аудирований", function (c) { return c.listen >= 5; }],
    ["listen20", "🎼", "Great listener", "Отличный слушатель", "Finish 20 listenings", "Выполните 20 аудирований", function (c) { return c.listen >= 20; }],
    ["topics10", "✏️", "Hard worker", "Трудяга", "Get 80%+ in 10 practice topics", "Наберите 80%+ в 10 темах", function (c) { return c.topics >= 10; }],
    ["topics40", "🏅", "Grammar pro", "Знаток грамматики", "Get 80%+ in 40 practice topics", "Наберите 80%+ в 40 темах", function (c) { return c.topics >= 40; }],
    ["cases", "🎨", "Master of cases", "Мастер падежей", "Get 80%+ in every topic of the Cases section", "Наберите 80%+ во всех темах раздела «Падежи»", function (c) { return c.cases; }],
    ["test1", "🏆", "Test passed", "Тест сдан", "Pass any level test (66%+)", "Сдайте любой итоговый тест (66%+)", function (c) { return c.tests >= 1; }],
    ["test6", "👑", "All levels", "Все уровни", "Pass all six level tests", "Сдайте все шесть итоговых тестов", function (c) { return c.tests >= 6; }],
    ["trainer20", "🎯", "Trainer fan", "Любитель тренажёров", "Finish 20 rounds in Trainers", "Пройдите 20 раундов в тренажёрах", function (c) { return c.trainers >= 20; }]
  ];
  function badgeCtx() {
    var tests = Store.get("tests", {});
    return {
      answers: Object.keys(Store.get("activity", {})).reduce(function (a, k) { return a + Store.get("activity", {})[k]; }, 0),
      xp: xp(), best: bestStreak(), words: knownTotal(),
      read: Object.keys(Store.get("reading", {})).length, listen: Object.keys(Store.get("listening", {})).length,
      topics: topics.filter(function (t) { return !t.isCards && best(t.id) >= 80; }).length,
      cases: topics.filter(isCaseSec).every(function (t) { return best(t.id) >= 80; }),
      tests: Object.keys(tests).filter(function (k) { return tests[k] >= 66; }).length,
      trainers: Store.get("trainerRounds", 0)
    };
  }
  function checkBadges(silent) {
    var have = Store.get("badges", {}), c = badgeCtx(), fresh = [];
    BADGES.forEach(function (b) { if (!have[b[0]] && b[6](c)) { have[b[0]] = Date.now(); fresh.push(b); } });
    if (fresh.length) { Store.set("badges", have); if (!silent) Buddy.say("🏅 " + L().newBadge + ": " + fresh.map(function (b) { return b[1] + " " + (state.lang === "ru" ? b[3] : b[2]); }).join(", "), true, 6000); }
  }
  function renderStatsChip() {
    var el = document.getElementById("statsChip"); if (!el) return;
    if (ACC.on && !ACC.user) { el.style.display = "none"; return; }
    el.style.display = "";
    var st = streakOf(Store.get("activity", {}));
    el.innerHTML = '<span title="' + esc(L().streak) + '">🔥 ' + st + '</span><span title="XP">⭐ ' + xp() + '</span>';
  }

  /* word of the day: the same word for everybody on a given day, from the level they are on */
  function wordOfDay() {
    var decks = levelDecks(state.level); if (!decks.length) decks = topics.filter(function (t) { return t.isCards; });
    var all = []; decks.forEach(function (t) { t.items.forEach(function (c) { all.push(c); }); });
    var k = dayKey(), hsh = 0; for (var i = 0; i < k.length; i++) hsh = (hsh * 31 + k.charCodeAt(i)) >>> 0;
    return all[hsh % all.length];
  }
  function wotdBlock() {
    var s = L(), c = wordOfDay(); if (!c) return "";
    return '<div class="wotd"><div class="wotd-label">✨ ' + esc(s.wotd) + " · " + state.level + '</div><div class="wotd-main">' + sayBtn(c.f) + '<div><b>' + esc(c.f) + '</b><span>' + esc(c.b) + '</span></div></div>' +
      (c.x ? '<div class="wotd-ex">' + sayBtn(c.x, "small") + '<div><i>' + esc(c.x) + '</i><small>' + esc(c.xe) + '</small></div></div>' : "") + '</div>';
  }

  var meLv = null;
  function ring(p, size, inner, cls) { return '<div class="ring ' + (cls || "") + '" style="--p:' + p + ';--sz:' + size + 'px"><div>' + inner + '</div></div>'; }
  function renderMe() {
    var s = L(), act = Store.get("activity", {}), xd = Store.get("xpDay", {}), c = badgeCtx(), have = Store.get("badges", {}), loc = state.lang === "ru" ? "ru-RU" : "en-GB";
    var lvStat = {}; LEVELS.forEach(function (lv) { var p = pathHTML(lv); lvStat[lv] = { d: p.done, n: p.total, pct: p.total ? Math.round(p.done / p.total * 100) : 0, test: Store.get("tests", {})[lv] }; });
    var cur = state.level, totD = 0, totN = 0; LEVELS.forEach(function (lv) { totD += lvStat[lv].d; totN += lvStat[lv].n; });
    if (!meLv) meLv = cur;
    /* 1. level map */
    var map = '<div class="lvmap">' + LEVELS.map(function (lv) {
      var x = lvStat[lv], done = x.n && x.d === x.n && (x.test || 0) >= TEST_PASS;
      return '<a class="lvm' + (lv === cur ? " cur" : "") + (done ? " done" : "") + '" href="#/course/' + lv + '">' + ring(done ? 100 : x.pct, 74, done ? "✓" : "<b>" + lv + "</b>") +
        '<b class="lvm-n">' + lv + '</b><small>' + esc(s.meLessons.replace("{d}", x.d).replace("{n}", x.n)) + '</small>' +
        (x.test != null ? '<span class="tag' + (x.test >= TEST_PASS ? " ok" : "") + '">' + esc(s.meTest) + " " + x.test + '%</span>' : '<span class="lvm-t">' + (lv === cur ? esc(s.meHere) : "") + '</span>') + '</a>';
    }).join("") + '</div>';
    /* 2. this week: XP per day */
    var wk = [], wmax = Store.get("goal", 50), wsum = 0;
    for (var i = 6; i >= 0; i--) { var d = new Date(); d.setDate(d.getDate() - i); var v = xd[dayKey(d)] || 0; wsum += v; if (v > wmax) wmax = v; wk.push([d, v]); }
    var goal = Store.get("goal", 50), BH = 120;
    var week = '<div class="wk-chart"><div class="wk-goal" style="bottom:' + (24 + Math.round(goal / wmax * BH)) + 'px"><span>' + esc(s.meGoal) + " " + goal + '</span></div>' + wk.map(function (x, k) {
      return '<div class="wk-col' + (k === 6 ? " today" : "") + (x[1] >= goal ? " hit" : "") + '"><em>' + (x[1] || "") + '</em><i style="height:' + (x[1] ? Math.max(4, Math.round(x[1] / wmax * BH)) : 0) + 'px"></i><span>' + esc(x[0].toLocaleDateString(loc, { weekday: "short" })) + '</span></div>';
    }).join("") + '</div>';
    /* 3. calendar: last 5 weeks of activity */
    var cal = '<div class="cal">', start = new Date(); start.setDate(start.getDate() - 34);
    var amax = 1; Object.keys(act).forEach(function (k) { if (act[k] > amax) amax = act[k]; });
    for (var j = 0; j < 35; j++) { var dd = new Date(start); dd.setDate(start.getDate() + j); var n = act[dayKey(dd)] || 0, lvl = n ? Math.min(4, 1 + Math.floor(n / amax * 3.99)) : 0;
      cal += '<i class="c' + lvl + (j === 34 ? " today" : "") + '" title="' + esc(fmtDate(dd)) + ": " + n + '"></i>'; }
    cal += '</div><div class="cal-leg"><span>' + esc(s.meLess) + '</span><i class="c0"></i><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><span>' + esc(s.meMore) + '</span></div>';
    /* 4. skills of one level */
    var rt = texts.filter(function (x) { return x.level === meLv; }), rd = rt.filter(function (x) { return Store.get("reading", {})[x.id] != null; }).length;
    var lt = listens.filter(function (x) { return x.level === meLv; }), ld = lt.filter(function (x) { return Store.get("listening", {})[x.id] != null; }).length;
    var dk = levelDecks(meLv), wt = dk.reduce(function (a, t) { return a + t.items.length; }, 0), wkn = dk.reduce(function (a, t) { return a + knownOf(t).length; }, 0);
    function bar(ic, label, pct, note, cls) { return '<div class="sk"><div class="sk-top"><span class="sk-ic ' + cls + '">' + ic + '</span><b>' + esc(label) + '</b><small>' + esc(note) + '</small></div><div class="sk-bar ' + cls + '"><i style="width:' + pct + '%"></i></div></div>'; }
    var skills = '<div class="sk-lv">' + LEVELS.map(function (lv) { return '<button type="button" class="chip-btn' + (lv === meLv ? " on" : "") + '" data-mlv="' + lv + '">' + lv + '</button>'; }).join("") + '</div><div class="sk-grid">' +
      bar("✏️", s.meGrammar, levelPct(meLv), levelPct(meLv) + "%", "g") +
      bar("📚", s.navReading, rt.length ? Math.round(rd / rt.length * 100) : 0, rd + " / " + rt.length, "r") +
      bar("🎧", s.navListen, lt.length ? Math.round(ld / lt.length * 100) : 0, ld + " / " + lt.length, "l") +
      bar("🃏", s.meWords, wt ? Math.round(wkn / wt * 100) : 0, wkn + " / " + wt, "w") + '</div>';
    /* 5. badges: earned first */
    var sorted = BADGES.slice().sort(function (x, y) { return (have[y[0]] ? 1 : 0) - (have[x[0]] ? 1 : 0); });
    var badges = '<div class="badges">' + sorted.map(function (bd) {
      var got = have[bd[0]];
      return '<div class="badge' + (got ? " got" : "") + '"><div class="b-ic">' + bd[1] + '</div><b>' + esc(state.lang === "ru" ? bd[3] : bd[2]) + '</b><small>' + esc(got ? fmtDate(got) : (state.lang === "ru" ? bd[5] : bd[4])) + '</small></div>';
    }).join("") + '</div>';
    var allPct = totN ? Math.round(totD / totN * 100) : 0;
    h('<section class="me-hero"><div class="me-hero-txt"><small>' + esc(s.meTitle) + '</small><h1>' + esc(state.name || s.meYou) + '</h1><p>' + esc(s.meNow.replace("{lv}", cur)) + " · " + esc(s.meCourse.replace("{d}", totD).replace("{n}", totN)) + '</p>' +
      '<a class="btn white" href="#/next">' + esc(s.meContinue) + ' →</a></div>' + ring(allPct, 120, "<b>" + allPct + "%</b><small>" + esc(s.meOfCourse) + "</small>", "big") + '</section>' + bookBlock() +
      '<div class="me-stats"><div class="me-stat"><b>🔥 ' + streakOf(act) + '</b><span>' + esc(s.streak) + '</span></div><div class="me-stat"><b>🏔️ ' + c.best + '</b><span>' + esc(s.bestStreak) + '</span></div>' +
      '<div class="me-stat"><b>⭐ ' + c.xp + '</b><span>XP</span></div><div class="me-stat"><b>✍️ ' + c.answers + '</b><span>' + esc(s.answersTotal) + '</span></div>' +
      '<div class="me-stat"><b>🃏 ' + c.words + '</b><span>' + esc(s.tpWords) + '</span></div><div class="me-stat"><b>🏅 ' + Object.keys(have).length + " / " + BADGES.length + '</b><span>' + esc(s.badges) + '</span></div></div>' +
      '<div class="panel"><h2>' + esc(s.mePath) + '</h2><p class="muted">' + esc(s.mePathSub) + '</p>' + map + '</div>' +
      '<div class="me-row"><div class="panel"><div class="me-ph"><h2>' + esc(s.meWeek) + '</h2><span class="tag">' + wsum + ' XP</span></div>' + week + '</div>' +
      '<div class="panel"><div class="me-ph"><h2>' + esc(s.meCal) + '</h2><span class="tag">' + Object.keys(act).filter(function (k) { return act[k]; }).length + " " + esc(s.meDays) + '</span></div>' + cal + '</div></div>' +
      '<div class="panel"><h2>' + esc(s.meSkills) + '</h2>' + skills + '</div>' +
      '<div class="panel"><h2>🏅 ' + esc(s.badges) + '</h2>' + badges + '</div>' +
      goalPicker() + '<div class="panel"><h2>🧭 ' + esc(s.plTitle) + '</h2><p class="muted">' + (Store.get("placement", null) ? esc(s.plLast) + ": <b>" + Store.get("placement").level + "</b> · " + esc(fmtDate(Store.get("placement").at)) : esc(s.plBanner)) + '</p><a class="btn light" href="#/placement">▶ ' + esc(s.plStart) + '</a></div>');
    app.querySelectorAll("[data-goal]").forEach(function (b) { b.onclick = function () { Store.set("goal", +b.dataset.goal); var y = window.scrollY; renderMe(); window.scrollTo(0, y); }; });
    app.querySelectorAll("[data-mlv]").forEach(function (b) { b.onclick = function () { meLv = b.dataset.mlv; var y = window.scrollY; renderMe(); window.scrollTo(0, y); }; });
  }

  /* ---------- TRAINERS: dictation, speaking, find the mistake, stress, pairs, tables, dialogues ---------- */
  Object.assign(STR.en, {
    menu: "Menu", searchPh: "Search topics…", searchNone: "Nothing found", navTrainers: "Trainers", trTitle: "Trainers", trSub: "Short games and drills: write what you hear, speak into the microphone, find mistakes, put the stress, match pairs, fill in tables and talk your way through real-life dialogues.",
    trDict: "Dictation", trDictD: "Listen to a sentence and write it down. Use the Russian keyboard if you need it.",
    trSpeak: "Speaking", trSpeakD: "Read the sentence aloud into the microphone — the site checks what it heard.",
    trMist: "Find the mistake", trMistD: "Every sentence has ONE wrong word. Click it.",
    trStress: "Stress", trStressD: "Click the vowel that is stressed.",
    trPairs: "Pairs", trPairsD: "Match Russian words with their translations as fast as you can.",
    trTables: "Tables", trTablesD: "Decline nouns and conjugate verbs — fill in the whole table.",
    trDial: "Dialogues", trDialD: "Choose the right reply and get through a real-life situation.",
    trBack: "All trainers", trPlay: "Listen", trSlow: "Slowly", trCheck: "Check", trNext: "Next", trAgain: "Play again", trDone: "Round finished!",
    trWriteHere: "Write what you hear…", trYourText: "You wrote", trCorrect: "Correct answer", trSay: "Press the microphone and read the sentence aloud.",
    trMic: "🎤 Start speaking", trListening: "🎙 Listening… speak now", trHeard: "I heard", trNoMic: "Your browser can't recognise speech. Use Chrome, Edge or Safari — or practise aloud and rate yourself.",
    trMicErr: "The microphone is not available. Allow microphone access in the browser and try again.", trSelfOk: "👍 I said it well", trSelfBad: "🔁 I need more practice",
    trTryAgain: "Try again", trScore: "Score", trMistakes: "mistakes", trTime: "time", trNouns: "Nouns", trVerbs: "Verbs",
    trSg: "Singular", trPl: "Plural", trPres: "Present tense", trPast: "Past tense", trInf: "Infinitive", trNewWord: "Another word",
    trStart: "Start", trChoose: "Choose a reply:", trRound: "Round", trDialAll: "All dialogues", trLevelNote: "Content for level", trOf: "of"
  });
  Object.assign(STR.ru, {
    menu: "Меню", searchPh: "Поиск по темам…", searchNone: "Ничего не найдено", navTrainers: "Тренажёры", trTitle: "Тренажёры", trSub: "Короткие игры и упражнения: записывайте то, что слышите, говорите в микрофон, ищите ошибки, ставьте ударение, собирайте пары, заполняйте таблицы и проходите жизненные диалоги.",
    trDict: "Диктант", trDictD: "Послушайте предложение и запишите его. Если нужно, откройте русскую клавиатуру.",
    trSpeak: "Говорение", trSpeakD: "Прочитайте предложение вслух в микрофон — сайт проверит, что услышал.",
    trMist: "Найди ошибку", trMistD: "В каждом предложении ОДНО неправильное слово. Нажмите на него.",
    trStress: "Ударение", trStressD: "Нажмите на ударную гласную.",
    trPairs: "Пары", trPairsD: "Соедините русские слова с переводом как можно быстрее.",
    trTables: "Таблицы", trTablesD: "Склоняйте существительные и спрягайте глаголы — заполните всю таблицу.",
    trDial: "Диалоги", trDialD: "Выбирайте правильную реплику и пройдите жизненную ситуацию.",
    trBack: "Все тренажёры", trPlay: "Слушать", trSlow: "Медленно", trCheck: "Проверить", trNext: "Дальше", trAgain: "Ещё раз", trDone: "Раунд завершён!",
    trWriteHere: "Запишите, что слышите…", trYourText: "Вы написали", trCorrect: "Правильно", trSay: "Нажмите на микрофон и прочитайте предложение вслух.",
    trMic: "🎤 Говорить", trListening: "🎙 Слушаю… говорите", trHeard: "Я услышал(а)", trNoMic: "Ваш браузер не умеет распознавать речь. Откройте сайт в Chrome, Edge или Safari — или скажите вслух и оцените себя сами.",
    trMicErr: "Микрофон недоступен. Разрешите доступ к микрофону в браузере и попробуйте снова.", trSelfOk: "👍 Получилось хорошо", trSelfBad: "🔁 Нужно ещё потренироваться",
    trTryAgain: "Попробуйте ещё", trScore: "Результат", trMistakes: "ошибок", trTime: "время", trNouns: "Существительные", trVerbs: "Глаголы",
    trSg: "Единственное число", trPl: "Множественное число", trPres: "Настоящее время", trPast: "Прошедшее время", trInf: "Инфинитив", trNewWord: "Другое слово",
    trStart: "Начать", trChoose: "Выберите ответ:", trRound: "Раунд", trDialAll: "Все диалоги", trLevelNote: "Задания уровня", trOf: "из"
  });

  var TR = RWA.trainers || {};
  var TR_KINDS = [
    ["dictation", "✍️", "trDict", "trDictD"], ["speaking", "🎤", "trSpeak", "trSpeakD"], ["mistake", "🔍", "trMist", "trMistD"],
    ["stress", "🎵", "trStress", "trStressD"], ["pairs", "🧩", "trPairs", "trPairsD"], ["tables", "📋", "trTables", "trTablesD"], ["dialogues", "💬", "trDial", "trDialD"],
    ["twisters", "👅", "twTitle", "twSub"], ["crossword", "🔠", "cwTitle", "cwSub"]
  ];
  var CASE_RU = ["Именительный (кто? что?)", "Родительный (кого? чего?)", "Дательный (кому? чему?)", "Винительный (кого? что?)", "Творительный (кем? чем?)", "Предложный (о ком? о чём?)"];
  var PRON = ["я", "ты", "он / она", "мы", "вы", "они"], PAST_P = ["он", "она", "оно", "они"];
  var TRS = null; /* the running trainer round */

  function trLevelIdx(lv) { return LEVELS.indexOf(lv); }
  function trWords(s) { return norm(s).split(" ").filter(Boolean); }
  /* longest common subsequence → which words of the target were matched */
  function trAlign(target, got) {
    var a = trWords(target), b = trWords(got), n = a.length, m = b.length, d = [], i, j;
    for (i = 0; i <= n; i++) { d.push([]); for (j = 0; j <= m; j++) d[i].push(0); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    var hitA = [], hitB = []; i = 0; j = 0;
    while (i < n && j < m) { if (a[i] === b[j]) { hitA[i] = 1; hitB[j] = 1; i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; }
    return { a: a, b: b, hitA: hitA, hitB: hitB, score: n ? d[0][0] / Math.max(n, m) : 0 };
  }
  /* show the target sentence with each word green (you got it) or red (missed) */
  function trDiffHtml(target, al) {
    var k = 0;
    return target.split(/\s+/).map(function (w) {
      var nw = trWords(w); if (!nw.length) return esc(w);
      var ok = nw.every(function () { return al.hitA[k++]; });
      return '<span class="' + (ok ? "w-ok" : "w-bad") + '">' + esc(w) + '</span>';
    }).join(" ");
  }
  function trGotHtml(al) { return al.b.map(function (w, j) { return '<span class="' + (al.hitB[j] ? "w-ok" : "w-bad") + '">' + esc(w) + '</span>'; }).join(" "); }

  function trHead(kind) {
    var k = TR_KINDS.filter(function (x) { return x[0] === kind; })[0], s = L();
    return '<a class="back" href="#/trainers/level/' + state.level + '">← ' + esc(s.trBack) + '</a>' +
      '<div class="topic-head tr-head"><div class="icon">' + k[1] + '</div><div><span class="tag">' + state.level + " · " + esc(s.navTrainers) + '</span><h1>' + esc(s[k[2]]) + '</h1><p class="muted">' + esc(s[k[3]]) + '</p></div></div>';
  }
  function trProgress() { return '<div class="tr-prog"><span>' + (TRS.i + 1) + " / " + TRS.items.length + '</span><div class="bar"><i style="width:' + Math.round(TRS.i / TRS.items.length * 100) + '%"></i></div><span>✅ ' + TRS.ok + '</span></div>'; }

  function renderTrainersHome() {
    var s = L(), lv = state.level;
    var html = '<section class="hero hero-small hero-trainers"><div><h1>🎯 ' + esc(s.trTitle) + '</h1><p>' + esc(s.trSub) + '</p></div></section>' +
      '<h2 class="section-title">' + esc(s.chooseLevel) + '</h2>' + levelTabs("#/trainers/level/") +
      '<div class="level-head"><div><h2>' + lv + " · " + esc(tr(LEVEL_NAMES[lv])) + '</h2><p>' + esc(s.trLevelNote) + " " + lv + '</p></div></div><div class="grid">';
    TR_KINDS.forEach(function (k) {
      var done = (Store.get("trainerBest", {})[k[0] + ":" + lv]);
      html += '<a class="card tr-card" href="#/trainers/' + k[0] + '"><div class="icon">' + k[1] + '</div><h3>' + esc(s[k[2]]) + '</h3><p class="muted">' + esc(s[k[3]]) + '</p>' +
        (done != null ? '<div class="best">' + esc(s.best) + ": " + done + '%</div>' : "") + '</a>';
    });
    h(html + '</div>');
  }

  /* finish a round: XP, counter for the «Trainer fan» badge, best score per trainer and level */
  function trFinish(kind, ok, total, extra) {
    var s = L(), pct = total ? Math.round(ok / total * 100) : 0;
    Store.set("trainerRounds", Store.get("trainerRounds", 0) + 1);
    var bestAll = Store.get("trainerBest", {}), key = kind + ":" + state.level;
    if (bestAll[key] == null || pct > bestAll[key]) { bestAll[key] = pct; Store.set("trainerBest", bestAll); }
    checkBadges();
    var html = trHead(kind) + '<div class="panel center tr-result">' + avState(moodFor(pct), "res-av") + '<h2>' + esc(s.trDone) + '</h2>' +
      '<p class="score">' + esc(s.trScore) + ": <b>" + ok + " / " + total + '</b> (' + pct + '%)</p>' + (extra || "") +
      '<div class="btn-row center"><button class="btn" id="trAgain">🔁 ' + esc(s.trAgain) + '</button><a class="btn light" href="#/trainers/level/' + state.level + '">' + esc(s.trBack) + '</a></div></div>';
    h(html);
    document.getElementById("trAgain").onclick = function () { route(); };
    if (pct >= 80) Buddy.say(pct === 100 ? "🌟 Отлично!" : "👏 Молодец!", true, 3000);
  }

  /* ---- dictation ---- */
  function startDictation() {
    var pool = (TR.SENT || {})[state.level] || [];
    TRS = { kind: "dictation", items: shuffle(pool).slice(0, 5), i: 0, ok: 0 };
    drawDictation();
  }
  function drawDictation() {
    var s = L(), it = TRS.items[TRS.i];
    h(trHead("dictation") + '<div class="panel tr-box">' + trProgress() +
      '<div class="btn-row tr-play"><button class="btn" id="dPlay">🔊 ' + esc(s.trPlay) + '</button><button class="btn light" id="dSlow">🐢 ' + esc(s.trSlow) + '</button></div>' +
      '<textarea class="answer-input t-write tr-dict" id="dIn" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(s.trWriteHere) + '"></textarea>' +
      kbToggleBtn() + '<div id="dRes"></div><div class="btn-row"><button class="btn" id="dCheck">' + esc(s.trCheck) + '</button></div></div>');
    var inp = document.getElementById("dIn");
    document.getElementById("dPlay").onclick = function () { speak(it[0], 0.85); inp.focus(); };
    document.getElementById("dSlow").onclick = function () { speak(it[0], 0.55); inp.focus(); };
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); document.getElementById("dCheck").click(); } });
    setTimeout(function () { speak(it[0], 0.85); }, 400);
    var checked = false;
    document.getElementById("dCheck").onclick = function () {
      if (checked) return next();
      if (!inp.value.trim()) { inp.focus(); return; }
      checked = true; inp.readOnly = true;
      var al = trAlign(it[0], inp.value), ok = al.score === 1;
      if (ok) TRS.ok++;
      award(ok);
      inp.classList.add(ok ? "ok" : "bad");
      document.getElementById("dRes").innerHTML = '<div class="feedback ' + (ok ? "ok" : "bad") + '">' + (ok ? "✅ " : "") +
        '<div class="tr-line"><small>' + esc(s.trCorrect) + ':</small> ' + trDiffHtml(it[0], al) + ' ' + sayBtn(it[0], "small") + '</div>' +
        (ok ? "" : '<div class="tr-line"><small>' + esc(s.trYourText) + ':</small> ' + trGotHtml(al) + '</div>') +
        '<div class="tr-line muted"><i>' + esc(it[1]) + '</i></div></div>';
      this.textContent = TRS.i + 1 < TRS.items.length ? L().trNext + " →" : L().trDone;
    };
    function next() { TRS.i++; if (TRS.i < TRS.items.length) drawDictation(); else trFinish("dictation", TRS.ok, TRS.items.length); }
  }

  /* ---- speaking (speech recognition) ---- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function startSpeaking() {
    var pool = (TR.SENT || {})[state.level] || [];
    TRS = { kind: "speaking", items: shuffle(pool).slice(0, 5), i: 0, ok: 0 };
    drawSpeaking();
  }
  function drawSpeaking() {
    var s = L(), it = TRS.items[TRS.i], rec = null, answered = false;
    h(trHead(TRS.kind) + '<div class="panel tr-box">' + trProgress() +
      '<p class="muted">' + esc(s.trSay) + '</p><div class="tr-sentence">' + esc(it[0]) + ' ' + sayBtn(it[0]) + '</div><p class="muted tr-en"><i>' + esc(it[1]) + '</i></p>' +
      (SR ? '<div class="btn-row center"><button class="btn mic" id="sMic">' + esc(s.trMic) + '</button></div>'
          : '<div class="feedback">' + esc(s.trNoMic) + '</div><div class="btn-row center"><button class="btn" id="sSelfOk">' + esc(s.trSelfOk) + '</button><button class="btn light" id="sSelfBad">' + esc(s.trSelfBad) + '</button></div>') +
      '<div id="sRes"></div><div class="btn-row"><button class="btn" id="sNext" style="display:none">' + esc(TRS.i + 1 < TRS.items.length ? s.trNext + " →" : s.trDone) + '</button></div></div>');
    var nextBtn = document.getElementById("sNext");
    nextBtn.onclick = function () { if (rec) try { rec.abort(); } catch (e) {} TRS.i++; if (TRS.i < TRS.items.length) drawSpeaking(); else trFinish(TRS.kind, TRS.ok, TRS.items.length); };
    function done(ok) { if (answered) return; answered = true; if (ok) TRS.ok++; award(ok); nextBtn.style.display = ""; }
    if (!SR) {
      document.getElementById("sSelfOk").onclick = function () { done(true); nextBtn.click(); };
      document.getElementById("sSelfBad").onclick = function () { done(false); nextBtn.click(); };
      return;
    }
    var mic = document.getElementById("sMic"), res = document.getElementById("sRes"), tries = 0;
    mic.onclick = function () {
      if (rec) { try { rec.stop(); } catch (e) {} return; }
      speechSynthesis && speechSynthesis.cancel();
      rec = new SR(); rec.lang = "ru-RU"; rec.interimResults = false; rec.maxAlternatives = 3;
      mic.textContent = L().trListening; mic.classList.add("on");
      var got = false;
      rec.onresult = function (e) {
        got = true;
        var alts = [], r0 = e.results[0];
        for (var k = 0; k < r0.length; k++) alts.push(r0[k].transcript);
        var bestAl = null, bestTxt = "";
        alts.forEach(function (t) { var al = trAlign(it[0], t); if (!bestAl || al.score > bestAl.score) { bestAl = al; bestTxt = t; } });
        var pct = Math.round(bestAl.score * 100), ok = pct >= 80; tries++;
        res.innerHTML = '<div class="feedback ' + (ok ? "ok" : "bad") + '"><div class="tr-line"><small>' + esc(L().trHeard) + ':</small> ' + trGotHtml(bestAl) + ' <b>(' + pct + '%)</b></div>' +
          '<div class="tr-line"><small>' + esc(L().trCorrect) + ':</small> ' + trDiffHtml(it[0], bestAl) + '</div>' + (ok ? "" : '<div class="tr-line">🔁 ' + esc(L().trTryAgain) + '</div>') + '</div>';
        if (ok || tries >= 3) done(ok);
      };
      rec.onerror = function (e) { if (e.error === "not-allowed" || e.error === "service-not-allowed" || e.error === "audio-capture") res.innerHTML = '<div class="feedback bad">' + esc(L().trMicErr) + '</div>'; };
      rec.onend = function () { rec = null; mic.textContent = L().trMic; mic.classList.remove("on"); if (!got && !res.innerHTML) res.innerHTML = '<div class="feedback">🔁 ' + esc(L().trTryAgain) + '</div>'; };
      try { rec.start(); } catch (e) { rec = null; res.innerHTML = '<div class="feedback bad">' + esc(L().trMicErr) + '</div>'; }
    };
  }

  /* ---- find the mistake ---- */
  function startMistake() {
    var pool = (TR.MISTAKES || {})[state.level] || [];
    TRS = { kind: "mistake", items: shuffle(pool).slice(0, 6), i: 0, ok: 0 };
    drawMistake();
  }
  function drawMistake() {
    var s = L(), it = TRS.items[TRS.i], toks = it[0].split(/\s+/), bad = it[1].split(/\s+/).map(norm), pos = -1;
    /* the wrong word(s): the LAST place where the sequence occurs */
    for (var k = 0; k + bad.length <= toks.length; k++) {
      var m = true; for (var q = 0; q < bad.length; q++) if (norm(toks[k + q]) !== bad[q]) m = false;
      if (m) pos = k;
    }
    var html = trHead("mistake") + '<div class="panel tr-box">' + trProgress() + '<div class="tr-words">' +
      toks.map(function (w, k) { return '<button class="tr-word" data-k="' + k + '">' + esc(w) + '</button>'; }).join(" ") + '</div><div id="mRes"></div>' +
      '<div class="btn-row"><button class="btn" id="mNext" style="display:none">' + esc(TRS.i + 1 < TRS.items.length ? s.trNext + " →" : s.trDone) + '</button></div></div>';
    h(html);
    var answered = false;
    app.querySelectorAll(".tr-word").forEach(function (b) {
      b.onclick = function () {
        if (answered) return; answered = true;
        var k = +b.dataset.k, ok = k >= pos && k < pos + bad.length;
        if (ok) TRS.ok++; award(ok);
        app.querySelectorAll(".tr-word").forEach(function (x) { var kk = +x.dataset.k; x.disabled = true; if (kk >= pos && kk < pos + bad.length) x.classList.add("wrongword"); });
        if (!ok) b.classList.add("missed");
        var fix = it[2] === "—" ? (state.lang === "ru" ? "убрать это слово" : "remove this word") : it[2];
        document.getElementById("mRes").innerHTML = '<div class="feedback ' + (ok ? "ok" : "bad") + '">' + (ok ? "✅ " : "❌ ") +
          '<b><s>' + esc(it[1]) + '</s> → ' + esc(fix) + '</b><div class="tr-line">' + esc(it[3]) + '</div></div>';
        document.getElementById("mNext").style.display = "";
      };
    });
    document.getElementById("mNext").onclick = function () { TRS.i++; if (TRS.i < TRS.items.length) drawMistake(); else trFinish("mistake", TRS.ok, TRS.items.length); };
  }

  /* ---- stress ---- */
  var VOWELS = "аеёиоуыэюя";
  function stressInfo(w) {
    var low = w.toLowerCase(), idx = -1, n = 0;
    for (var k = 0; k < w.length; k++) { if (VOWELS.indexOf(low[k]) > -1) { n++; if (w[k] !== low[k]) idx = k; } }
    return { word: low, idx: idx, vowels: n };
  }
  function startStress() {
    var li = trLevelIdx(state.level), all = (TR.STRESS || []).filter(function (x) { return stressInfo(x[0]).vowels > 1 && trLevelIdx(x[2]) <= li; });
    var mine = shuffle(all.filter(function (x) { return x[2] === state.level; })), rest = shuffle(all.filter(function (x) { return x[2] !== state.level; }));
    TRS = { kind: "stress", items: mine.slice(0, 6).concat(rest, mine.slice(6)).slice(0, 10), i: 0, ok: 0 };
    drawStress();
  }
  function drawStress() {
    var s = L(), it = TRS.items[TRS.i], si = stressInfo(it[0]), answered = false;
    var letters = si.word.split("").map(function (ch, k) {
      return VOWELS.indexOf(ch) > -1 ? '<button class="tr-vowel" data-k="' + k + '">' + esc(ch) + '</button>' : '<span>' + esc(ch) + '</span>';
    }).join("");
    h(trHead("stress") + '<div class="panel tr-box">' + trProgress() + '<div class="tr-stress">' + letters + '</div><p class="muted center"><i>' + esc(it[1]) + '</i></p><div id="stRes"></div>' +
      '<div class="btn-row"><button class="btn" id="stNext" style="display:none">' + esc(TRS.i + 1 < TRS.items.length ? s.trNext + " →" : s.trDone) + '</button></div></div>');
    var accented = si.word.slice(0, si.idx + 1) + "́" + si.word.slice(si.idx + 1);
    app.querySelectorAll(".tr-vowel").forEach(function (b) {
      b.onclick = function () {
        if (answered) return; answered = true;
        var ok = +b.dataset.k === si.idx; if (ok) TRS.ok++; award(ok);
        app.querySelectorAll(".tr-vowel").forEach(function (x) { x.disabled = true; if (+x.dataset.k === si.idx) x.classList.add("right"); });
        if (!ok) b.classList.add("missed");
        document.getElementById("stRes").innerHTML = '<div class="feedback ' + (ok ? "ok" : "bad") + ' center">' + (ok ? "✅ " : "❌ ") + '<b class="tr-acc">' + esc(accented) + '</b> ' + sayBtn(si.word, "small") + '</div>';
        document.getElementById("stNext").style.display = "";
      };
    });
    document.getElementById("stNext").onclick = function () { TRS.i++; if (TRS.i < TRS.items.length) drawStress(); else trFinish("stress", TRS.ok, TRS.items.length); };
  }

  /* ---- pairs ---- */
  function startPairs() {
    var cards = [];
    levelDecks(state.level).forEach(function (t) { t.items.forEach(function (c) { if (c.f && c.b) cards.push([c.f, c.b]); }); });
    var seenF = {}, seenB = {}, pick = [];
    shuffle(cards).forEach(function (c) { if (pick.length < 6 && !seenF[c[0]] && !seenB[c[1]]) { seenF[c[0]] = seenB[c[1]] = 1; pick.push(c); } });
    TRS = { kind: "pairs", items: pick, left: shuffle(pick.map(function (c, k) { return k; })), right: shuffle(pick.map(function (c, k) { return k; })), done: [], miss: 0, sel: null, t0: Date.now() };
    drawPairs();
  }
  function drawPairs() {
    var s = L();
    var col = function (side, order) {
      return '<div class="pairs-col">' + order.map(function (k) {
        var txt = TRS.items[k][side === "l" ? 0 : 1], done = TRS.done.indexOf(k) > -1, sel = TRS.sel && TRS.sel.side === side && TRS.sel.k === k;
        return '<button class="pair' + (done ? " done" : "") + (sel ? " sel" : "") + '" data-side="' + side + '" data-k="' + k + '"' + (done ? " disabled" : "") + '>' + esc(txt) + '</button>';
      }).join("") + '</div>';
    };
    h(trHead("pairs") + '<div class="panel tr-box"><div class="tr-prog"><span>🧩 ' + TRS.done.length + " / " + TRS.items.length + '</span><div class="bar"><i style="width:' + Math.round(TRS.done.length / TRS.items.length * 100) + '%"></i></div><span>❌ ' + TRS.miss + '</span></div>' +
      '<div class="pairs">' + col("l", TRS.left) + col("r", TRS.right) + '</div></div>');
    app.querySelectorAll(".pair").forEach(function (b) {
      b.onclick = function () {
        var side = b.dataset.side, k = +b.dataset.k;
        if (side === "l") speak(TRS.items[k][0], 0.9);
        if (!TRS.sel || TRS.sel.side === side) { TRS.sel = { side: side, k: k }; return drawPairs(); }
        if (TRS.sel.k === k) { TRS.done.push(k); award(true, 5); TRS.sel = null; }
        else {
          TRS.miss++; var other = app.querySelector('.pair[data-side="' + TRS.sel.side + '"][data-k="' + TRS.sel.k + '"]');
          b.classList.add("wrong"); other && other.classList.add("wrong"); TRS.sel = null;
          setTimeout(drawPairs, 450); return;
        }
        if (TRS.done.length === TRS.items.length) {
          var sec = Math.round((Date.now() - TRS.t0) / 1000), n = TRS.items.length;
          return trFinish("pairs", Math.max(0, n - TRS.miss), n, '<p class="muted">⏱ ' + esc(L().trTime) + ": " + sec + " s · ❌ " + TRS.miss + " " + esc(L().trMistakes) + '</p>');
        }
        drawPairs();
      };
    });
  }

  /* ---- tables: noun declension & verb conjugation ---- */
  function startTables(mode) {
    var bank = RWA.bank || { nouns: [], verbs: [] }, li = trLevelIdx(state.level);
    mode = mode || (TRS && TRS.kind === "tables" ? TRS.mode : "nouns");
    var cells = [], title = "", sub = "";
    if (mode === "nouns") {
      var n = shuffle(bank.nouns)[0];
      title = n.nom; sub = { m: "мужской род", f: "женский род", n: "средний род" }[n.g] || "";
      n.sg.forEach(function (f, k) { cells.push({ grp: "sg", label: CASE_RU[k], a: f, given: k === 0 }); });
      if (li >= 2 && n.pl) n.pl.forEach(function (f, k) { cells.push({ grp: "pl", label: CASE_RU[k], a: f, given: false }); });
    } else {
      var v = shuffle(bank.verbs)[0];
      title = v.inf; sub = L().trInf;
      v.pres.forEach(function (f, k) { cells.push({ grp: "pres", label: PRON[k], a: f }); });
      if (li >= 1) v.past.forEach(function (f, k) { cells.push({ grp: "past", label: PAST_P[k], a: f }); });
    }
    TRS = { kind: "tables", mode: mode, cells: cells, title: title, sub: sub };
    drawTables();
  }
  function drawTables() {
    var s = L(), grpName = { sg: s.trSg, pl: s.trPl, pres: s.trPres, past: s.trPast }, cur = null, html = "";
    TRS.cells.forEach(function (c, k) {
      if (c.grp !== cur) { if (cur) html += "</tbody></table>"; cur = c.grp; html += '<table class="tt tr-table"><thead><tr><th colspan="2">' + esc(grpName[c.grp]) + '</th></tr></thead><tbody>'; }
      html += '<tr><td>' + esc(c.label) + '</td><td>' + (c.given ? '<b>' + esc(c.a) + '</b>' : '<input class="answer-input" data-k="' + k + '" autocomplete="off" autocapitalize="off" spellcheck="false">') + '<span class="tr-fix" id="fix' + k + '"></span></td></tr>';
    });
    html += "</tbody></table>";
    h(trHead("tables") + '<div class="panel tr-box"><div class="tabs-mini"><button class="' + (TRS.mode === "nouns" ? "on" : "") + '" data-mode="nouns">' + esc(s.trNouns) + '</button><button class="' + (TRS.mode === "verbs" ? "on" : "") + '" data-mode="verbs">' + esc(s.trVerbs) + '</button></div>' +
      '<h2 class="tr-word-title">' + esc(TRS.title) + ' ' + sayBtn(TRS.title, "small") + ' <small class="muted">' + esc(TRS.sub) + '</small></h2>' + html + kbToggleBtn() +
      '<div id="tRes"></div><div class="btn-row"><button class="btn" id="tCheck">' + esc(s.trCheck) + '</button><button class="btn light" id="tNew">🔄 ' + esc(s.trNewWord) + '</button></div></div>');
    app.querySelectorAll("[data-mode]").forEach(function (b) { b.onclick = function () { startTables(b.dataset.mode); }; });
    document.getElementById("tNew").onclick = function () { startTables(TRS.mode); };
    var inputs = app.querySelectorAll(".tr-table input");
    inputs.forEach(function (inp, idx) { inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); if (inputs[idx + 1]) inputs[idx + 1].focus(); else document.getElementById("tCheck").click(); } }); });
    if (inputs[0] && window.innerWidth > 900) inputs[0].focus();
    var checked = false;
    document.getElementById("tCheck").onclick = function () {
      if (checked) return startTables(TRS.mode);
      checked = true; var ok = 0, total = 0;
      inputs.forEach(function (inp) {
        var c = TRS.cells[+inp.dataset.k], good = norm(inp.value) === norm(c.a); total++;
        if (good) ok++; inp.readOnly = true; inp.classList.add(good ? "ok" : "bad");
        if (!good) document.getElementById("fix" + inp.dataset.k).textContent = "→ " + c.a;
      });
      award(ok === total, ok === total ? 15 : Math.round(ok / total * 8));
      Store.set("trainerRounds", Store.get("trainerRounds", 0) + 1);
      var bestAll = Store.get("trainerBest", {}), key = "tables:" + state.level, pct = Math.round(ok / total * 100);
      if (bestAll[key] == null || pct > bestAll[key]) { bestAll[key] = pct; Store.set("trainerBest", bestAll); }
      checkBadges();
      document.getElementById("tRes").innerHTML = '<div class="feedback ' + (ok === total ? "ok" : "bad") + '">' + (ok === total ? "🎉 " : "") + esc(L().trScore) + ": <b>" + ok + " / " + total + '</b></div>';
      this.textContent = L().trNewWord + " →";
    };
  }

  /* ---- dialogues ---- */
  function renderDialoguesHome() {
    var s = L(), ds = (TR.DIALOGUES || []).filter(function (d) { return d.level === state.level; });
    var bestAll = Store.get("trainerBest", {});
    var html = trHead("dialogues") + '<div class="grid">';
    ds.forEach(function (d) {
      var b = bestAll["dlg:" + d.id];
      html += '<a class="card" href="#/trainers/dialogue/' + d.id + '"><div class="icon">' + d.icon + '</div><h3>' + esc(d.title.ru) + '</h3><p class="muted">' + esc(d.title.en) + '</p>' +
        (b != null ? '<div class="best">' + esc(s.best) + ": " + b + '%</div>' : "") + '</a>';
    });
    h(html + '</div>');
  }
  function startDialogue(d) { TRS = { kind: "dialogues", d: d, step: 0, ok: 0, log: [], missed: false, picked: [] }; drawDialogue(); }
  function drawDialogue() {
    var s = L(), d = TRS.d, st = d.steps[TRS.step];
    var chat = TRS.log.map(function (m) { return '<div class="bubble ' + m[0] + '">' + esc(m[1]) + (m[0] === "npc" ? " " + sayBtn(m[1], "small") : "") + '</div>'; }).join("");
    var end = TRS.step >= d.steps.length;
    var html = '<a class="back" href="#/trainers/dialogues">← ' + esc(s.trDialAll) + '</a><div class="topic-head tr-head"><div class="icon">' + d.icon + '</div><div><span class="tag">' + d.level + " · " + esc(s.trDial) + '</span><h1>' + esc(d.title.ru) + '</h1><p class="muted">' + esc(tr(d.scene)) + '</p></div></div>' +
      '<div class="panel tr-box"><div class="chat">' + chat + (end ? "" : '<div class="bubble npc">' + esc(st.npc) + " " + sayBtn(st.npc, "small") + '</div>') + '</div>';
    if (!end) {
      if (!TRS.order) TRS.order = shuffle(st.options.map(function (o, k) { return k; }));
      html += '<p class="muted">' + esc(s.trChoose) + '</p><div class="dlg-opts">' + TRS.order.map(function (k) {
        var p = TRS.picked.indexOf(k) > -1;
        return '<button class="dlg-opt' + (p ? " bad" : "") + '" data-k="' + k + '"' + (p ? " disabled" : "") + '>' + esc(st.options[k][0]) + '</button>';
      }).join("") + '</div><div id="dlgFb"></div>';
    }
    h(html + '</div>');
    if (end) {
      var n = d.steps.length, bestAll = Store.get("trainerBest", {}), pct = Math.round(TRS.ok / n * 100);
      if (bestAll["dlg:" + d.id] == null || pct > bestAll["dlg:" + d.id]) { bestAll["dlg:" + d.id] = pct; Store.set("trainerBest", bestAll); }
      return trFinish("dialogues", TRS.ok, n, '<p class="tr-end">' + esc(tr(d.end)) + '</p>');
    }
    if (!TRS.spoken) { TRS.spoken = true; setTimeout(function () { speak(st.npc, 0.9); }, 300); }
    app.querySelectorAll(".dlg-opt").forEach(function (b) {
      b.onclick = function () {
        var k = +b.dataset.k, o = st.options[k];
        if (o[1]) {
          if (!TRS.missed) TRS.ok++; award(!TRS.missed);
          TRS.log.push(["npc", st.npc]); TRS.log.push(["me", o[0]]);
          b.classList.add("ok"); app.querySelectorAll(".dlg-opt").forEach(function (x) { x.disabled = true; });
          document.getElementById("dlgFb").innerHTML = '<div class="feedback ok">✅ ' + esc(o[2]) + '</div><div class="btn-row"><button class="btn" id="dlgNext">' + esc(L().trNext) + ' →</button></div>';
          document.getElementById("dlgNext").onclick = function () { TRS.step++; TRS.missed = false; TRS.picked = []; TRS.order = null; TRS.spoken = false; drawDialogue(); };
        } else {
          TRS.missed = true; TRS.picked.push(k); b.classList.add("bad"); b.disabled = true;
          document.getElementById("dlgFb").innerHTML = '<div class="feedback bad">❌ ' + esc(o[2]) + ' ' + esc(L().trTryAgain) + '.</div>';
        }
      };
    });
  }

  function routeTrainers(parts) {
    TRS = null;
    if (parts[1] === "level" && LEVELS.indexOf(parts[2]) > -1) { state.level = parts[2]; Store.set("level", state.level); return renderTrainersHome(); }
    if (parts[1] === "dictation") return startDictation();
    if (parts[1] === "speaking") return startSpeaking();
    if (parts[1] === "mistake") return startMistake();
    if (parts[1] === "stress") return startStress();
    if (parts[1] === "pairs") return startPairs();
    if (parts[1] === "tables") return startTables("nouns");
    if (parts[1] === "dialogues") return renderDialoguesHome();
    if (parts[1] === "twisters") return startTwisters();
    if (parts[1] === "crossword") return startCrossword();
    if (parts[1] === "dialogue") {
      var d = (TR.DIALOGUES || []).filter(function (x) { return x.id === parts[2]; })[0];
      if (d) { state.level = d.level; return startDialogue(d); }
    }
    renderTrainersHome();
  }

  /* ---------- search: topics, theory, flashcards, reading, listening, dialogues ---------- */
  function searchIndex() {
    var s = L(), out = [];
    topics.forEach(function (t) {
      var where = t.isCards ? "🃏 " + s.navCards : t.level === "CASES" ? "🎨 " + s.navCases : "✏️ " + s.navPractice;
      out.push({ icon: t.icon, ru: t.title.ru, en: t.title.en, lv: t.level === "CASES" ? "" : t.level, where: where, href: t.isCards ? "#/cards/" + t.id : "#/topic/" + t.id });
    });
    (RWA.texts || []).forEach(function (x) { out.push({ icon: x.icon, ru: x.title.ru, en: x.title.en, lv: x.level, where: "📚 " + s.navReading, href: "#/reading/" + x.id }); });
    (RWA.listen || []).forEach(function (x) { out.push({ icon: x.icon, ru: x.title.ru, en: x.title.en, lv: x.level, where: "🎧 " + s.navListen, href: "#/listening/" + x.id }); });
    ((RWA.trainers || {}).DIALOGUES || []).forEach(function (x) { out.push({ icon: x.icon, ru: x.title.ru, en: x.title.en, lv: x.level, where: "💬 " + s.trDial, href: "#/trainers/dialogue/" + x.id }); });
    return out;
  }
  function searchNorm(q) { return String(q || "").toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9 ]+/g, " ").replace(/\s+/g, " ").trim(); }
  function runSearch(q) {
    var words = searchNorm(q).split(" ").filter(Boolean);
    if (!words.length) return [];
    var res = [];
    searchIndex().forEach(function (it) {
      var hay = searchNorm(it.ru + " " + it.en + " " + it.lv), title = searchNorm(it.ru + " " + it.en);
      if (!words.every(function (w) { return hay.indexOf(w) > -1; })) return;
      var score = (it.where.indexOf("✏️") === 0 ? 0 : 2) + (title.split(" ").some(function (x) { return x.indexOf(words[0]) === 0; }) ? 0 : 1);
      res.push([score, it]);
    });
    return res.sort(function (a, b) { return a[0] - b[0]; }).slice(0, 12).map(function (r) { return r[1]; });
  }
  function bindSearch(inp) {
    var box = inp.parentNode.querySelector(".search-res"), sel = -1;
    function close() { box.innerHTML = ""; box.classList.remove("open"); sel = -1; }
    function draw() {
      var list = runSearch(inp.value), s = L();
      sel = -1;
      if (!inp.value.trim()) return close();
      box.innerHTML = list.length ? list.map(function (it) {
        var main = state.lang === "ru" ? it.ru : it.en, sub = state.lang === "ru" ? it.en : it.ru;
        return '<a href="' + it.href + '"><span class="s-ic">' + (it.icon || "•") + '</span><span class="s-t"><b>' + esc(main) + '</b><small>' + esc(sub) + '</small></span><span class="s-w">' + (it.lv ? '<i>' + it.lv + '</i>' : "") + esc(it.where) + '</span></a>';
      }).join("") : '<div class="s-none">' + esc(s.searchNone) + '</div>';
      box.classList.add("open");
    }
    inp.addEventListener("input", draw);
    inp.addEventListener("focus", function () { if (inp.value.trim()) draw(); });
    inp.addEventListener("keydown", function (e) {
      var links = box.querySelectorAll("a");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); if (!links.length) return;
        sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
        links.forEach(function (a, i) { a.classList.toggle("on", i === sel); });
      } else if (e.key === "Enter") {
        var a = links[sel > -1 ? sel : 0]; if (a) { location.hash = a.getAttribute("href"); done(); }
      } else if (e.key === "Escape") { close(); inp.blur(); }
    });
    box.addEventListener("mousedown", function (e) { if (e.target.closest("a")) e.preventDefault(); });
    box.addEventListener("click", function (e) { if (e.target.closest("a")) done(); });
    function done() { inp.value = ""; close(); inp.blur(); document.body.classList.remove("nav-open"); }
    inp.addEventListener("blur", function () { setTimeout(close, 150); });
  }
  document.querySelectorAll(".site-search").forEach(bindSearch);

  /* ---------- side menu: open/close on phones, keep it under the header on computers ---------- */
  (function () {
    function setOpen(on) { document.body.classList.toggle("nav-open", on); }
    var mb = document.getElementById("menuBtn"), nc = document.getElementById("navClose"), dim = document.getElementById("navDim"), nav = document.getElementById("mainnav");
    if (mb) mb.addEventListener("click", function () { setOpen(!document.body.classList.contains("nav-open")); });
    if (nc) nc.addEventListener("click", function () { setOpen(false); });
    if (dim) dim.addEventListener("click", function () { setOpen(false); });
    if (nav) nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    function fitTop() { var tb = document.querySelector(".topbar"); if (tb) document.documentElement.style.setProperty("--tbh", tb.offsetHeight + "px"); }
    window.addEventListener("resize", fitTop); window.addEventListener("load", fitTop); setTimeout(fitTop, 0);
  })();

  /* ======================================================================
     NEW: spaced review, daily goal, placement test, work for the teacher,
     tongue twisters, crosswords, culture, printing, booking a lesson
     ====================================================================== */
  Object.assign(STR.en, {
    navSend: "Write & Speak", navCulture: "Culture",
    revTitle: "Review today", revSub: "Words you know come back after 1, 3, 7, 21 and 60 days, so they stay in your memory.",
    revDue: "{n} words to review today", revNone: "Nothing to review today ✓", revNext: "Next review: {d}", revStart: "Review now",
    goalTitle: "Today's goal", goalSet: "Daily goal", goalDone: "🎯 Goal reached! Great work today.", goalXp: "XP today",
    plTitle: "Find your level", plSub: "About 5 minutes: questions get harder until you find your level. No pressure — just answer what you know.",
    plStart: "Start the test", plBanner: "Not sure which level to start with? Take a 5-minute placement test.", plResult: "Your level", plGoLevel: "Start level {lv}",
    plStartA1: "Start from the beginning — A1", plQ: "Question", plDontKnow: "I don't know", plRetake: "Take it again", plLast: "Last result",
    plExplain: "You answered at least 4 of 6 questions correctly at every level up to {lv}.",
    sendTitle: "Write & Speak", sendSub: "Write a text or record your voice — your teacher will read or listen and reply.",
    sendWrite: "Writing", sendSpeak: "Speaking", sendMine: "My work", sendNone: "You haven't sent anything yet.",
    sendBtn: "Send to my teacher", sendSent: "Sent! Your teacher will reply soon.", sendWords: "words", sendMin: "at least",
    sendRec: "⏺ Record", sendStop: "⏹ Stop", sendReRec: "🔁 Record again", sendSec: "sec", sendRecHint: "Up to 3 minutes. Record, listen, then send.",
    sendWaiting: "⏳ Waiting for a reply", sendReplied: "💬 Teacher's reply", sendLogin: "Log in to send work to your teacher.",
    sendNoRec: "Your browser can't record audio. Try Chrome or Safari.", sendYour: "Your text", sendDel: "Delete", sendNewReply: "New reply from your teacher on your work",
    sendSpeakSec: "about {n} sec", sendFree: "Free topic", sendFreeD: "Write or record anything you like: a question, a story, a diary entry.",
    tpWorks: "Student work", tpWorksNone: "No work yet.", tpOnlyNew: "Only without a reply", tpReplyPh: "Write a reply…", tpReplySend: "Reply", tpReplied: "Replied",
    twTitle: "Tongue twisters", twSub: "Say the tongue twister into the microphone — fast and clearly!",
    cwTitle: "Crossword", cwSub: "Fill in the crossword with Russian words from your flashcards.", cwAcross: "Across", cwDown: "Down", cwCheck: "Check", cwShow: "Show answers", cwNew: "New crossword",
    cwSolved: "Solved {a} of {b} words", cwFew: "Not enough words for a crossword at this level.",
    culTitle: "Culture", culSub: "Short stories about Russian life, traditions, food and books — in simple English with key Russian words.", culWords: "Key words", culAll: "All articles", culAllLv: "All", culRead: "Read", culReadN: "{d} of {n} read", culNext: "Next article",
    lvlBookBtn: "Whole level (PDF)", lvlBookTitle: "Whole level", bookWords: "Word lists", bookCover: "Theory and exercises for the whole level.", bookContents: "Contents",
    printBtn: "Print / PDF", printSheet: "Worksheet", printKey: "Answer key", printName: "Name", printDate: "Date", printHint: "In the print window choose “Save as PDF” to get a file.",
    bookTitle: "Book a lesson with Amina", bookSub: "Want to speak Russian with a teacher? Book a personal lesson.", bookBtn: "Book a lesson"
  });
  Object.assign(STR.ru, {
    navSend: "Письмо и речь", navCulture: "Культура",
    revTitle: "Повторить сегодня", revSub: "Выученные слова возвращаются через 1, 3, 7, 21 и 60 дней, чтобы остаться в памяти.",
    revDue: "Слов на повторение сегодня: {n}", revNone: "На сегодня всё повторено ✓", revNext: "Следующее повторение: {d}", revStart: "Повторить",
    goalTitle: "Цель на сегодня", goalSet: "Цель на день", goalDone: "🎯 Цель на сегодня выполнена! Отличная работа.", goalXp: "очков сегодня",
    plTitle: "Узнайте свой уровень", plSub: "Около 5 минут: вопросы усложняются, пока не найдётся ваш уровень. Отвечайте только то, что знаете.",
    plStart: "Начать тест", plBanner: "Не знаете, с какого уровня начать? Пройдите тест на 5 минут.", plResult: "Ваш уровень", plGoLevel: "Начать уровень {lv}",
    plStartA1: "Начать с самого начала — A1", plQ: "Вопрос", plDontKnow: "Не знаю", plRetake: "Пройти ещё раз", plLast: "Последний результат",
    plExplain: "Вы ответили правильно минимум на 4 из 6 вопросов на каждом уровне до {lv}.",
    sendTitle: "Письмо и речь", sendSub: "Напишите текст или запишите голос — преподаватель прочитает или послушает и ответит.",
    sendWrite: "Письмо", sendSpeak: "Говорение", sendMine: "Мои работы", sendNone: "Вы ещё ничего не отправили.",
    sendBtn: "Отправить преподавателю", sendSent: "Отправлено! Преподаватель скоро ответит.", sendWords: "слов", sendMin: "минимум",
    sendRec: "⏺ Записать", sendStop: "⏹ Стоп", sendReRec: "🔁 Записать заново", sendSec: "сек", sendRecHint: "До 3 минут. Запишите, послушайте и отправьте.",
    sendWaiting: "⏳ Ждёт ответа", sendReplied: "💬 Ответ преподавателя", sendLogin: "Войдите в аккаунт, чтобы отправлять работы преподавателю.",
    sendNoRec: "Ваш браузер не умеет записывать звук. Попробуйте Chrome или Safari.", sendYour: "Ваш текст", sendDel: "Удалить", sendNewReply: "Новый ответ преподавателя на вашу работу",
    sendSpeakSec: "примерно {n} сек", sendFree: "Свободная тема", sendFreeD: "Напишите или запишите что угодно: вопрос, историю, дневник.",
    tpWorks: "Работы студентов", tpWorksNone: "Работ пока нет.", tpOnlyNew: "Только без ответа", tpReplyPh: "Напишите ответ…", tpReplySend: "Ответить", tpReplied: "Отвечено",
    twTitle: "Скороговорки", twSub: "Скажите скороговорку в микрофон — быстро и чётко!",
    cwTitle: "Кроссворд", cwSub: "Заполните кроссворд русскими словами из ваших карточек.", cwAcross: "По горизонтали", cwDown: "По вертикали", cwCheck: "Проверить", cwShow: "Показать ответы", cwNew: "Новый кроссворд",
    cwSolved: "Разгадано {a} из {b} слов", cwFew: "Для кроссворда на этом уровне мало слов.",
    culTitle: "Культура", culSub: "Короткие рассказы о русской жизни, традициях, еде и книгах — на простом английском с ключевыми русскими словами.", culWords: "Ключевые слова", culAll: "Все статьи", culAllLv: "Все", culRead: "Прочитано", culReadN: "Прочитано {d} из {n}", culNext: "Следующая статья",
    lvlBookBtn: "Весь уровень (PDF)", lvlBookTitle: "Весь уровень", bookWords: "Списки слов", bookCover: "Теория и упражнения всего уровня.", bookContents: "Содержание",
    printBtn: "Печать / PDF", printSheet: "Рабочий лист", printKey: "Ответы", printName: "Имя", printDate: "Дата", printHint: "В окне печати выберите «Сохранить как PDF», чтобы получить файл.",
    bookTitle: "Записаться на урок с Аминой", bookSub: "Хотите поговорить по-русски с преподавателем? Запишитесь на личный урок.", bookBtn: "Записаться"
  });

  /* ---------- 3. spaced review of flashcards ---------- */
  var SRS_DAYS = [1, 3, 7, 21, 60];
  function srsKey(t, k) { return t.id + ":" + k; }
  function srsUpdate(t, k, yes) {
    var srs = Store.get("srs", {}), key = srsKey(t, k);
    if (yes) {
      var e = srs[key] || { b: -1 }, b = Math.min(e.b + 1, SRS_DAYS.length - 1);
      srs[key] = { b: b, d: Date.now() + SRS_DAYS[b] * 864e5 };
    } else delete srs[key];
    Store.set("srs", srs);
  }
  /* every known word gets a review date; old known words without one are spread over the next week */
  function srsAll() {
    var srs = Store.get("srs", {}), changed = false, out = [];
    topics.forEach(function (t) {
      if (!t.isCards) return;
      knownOf(t).forEach(function (k) {
        var key = srsKey(t, k);
        if (!srs[key]) { srs[key] = { b: 0, d: Date.now() + Math.floor(Math.random() * 7) * 864e5 }; changed = true; }
        out.push({ t: t, k: k, e: srs[key] });
      });
    });
    if (changed) Store.set("srs", srs);
    return out;
  }
  function srsDue() { var now = Date.now(); return srsAll().filter(function (x) { return x.e.d <= now; }); }
  function reviewBlock() {
    var s = L(), due = srsDue(), all = srsAll();
    if (!all.length) return "";
    var next = all.filter(function (x) { return x.e.d > Date.now(); }).sort(function (a, b) { return a.e.d - b.e.d; })[0];
    return '<div class="review-box' + (due.length ? " due" : "") + '">' + (due.length ? '<div class="rv-ic">🔁</div>' : avState("happy", "rv-av")) + '<div class="rv-t"><b>' + esc(s.revTitle) + '</b><span>' +
      esc(due.length ? s.revDue.replace("{n}", due.length) : s.revNone + (next ? " · " + s.revNext.replace("{d}", fmtDate(next.e.d)) : "")) + '</span></div>' +
      (due.length ? '<a class="btn" href="#/cards/review">' + esc(s.revStart) + ' →</a>' : "") + '</div>';
  }
  function startReview() {
    var due = shuffle(srsDue()).slice(0, 30);
    if (!due.length) { location.replace("#/cards"); return; }
    var pairs = due.map(function (x) { return [x.t, x.k]; });
    var t = { id: "review", level: state.level, icon: "🔁", isCards: true, title: { en: STR.en.revTitle, ru: STR.ru.revTitle }, src: pairs, items: pairs.map(function (p) { return p[0].items[p[1]]; }) };
    var idx = t.items.map(function (c, k) { return k; });
    state.run = { flash: true, topic: t, deck: idx, total: idx.length };
    renderFlash();
  }

  /* ---------- 4a. daily goal ---------- */
  function xpToday() { return Store.get("xpDay", {})[dayKey()] || 0; }
  function addXpDay(pts) {
    var m = Store.get("xpDay", {}), k = dayKey(), before = m[k] || 0;
    m[k] = before + pts;
    /* keep the last 60 days only */
    var keys = Object.keys(m).sort(); while (keys.length > 60) delete m[keys.shift()];
    Store.set("xpDay", m);
    var g = Store.get("goal", 50);
    if (before < g && m[k] >= g) setTimeout(function () { Buddy.say(L().goalDone, true, 5000); }, 400);
  }
  function goalBlock() {
    var s = L(), g = Store.get("goal", 50), x = xpToday(), p = Math.min(100, Math.round(x / g * 100));
    return '<div class="goal-box' + (x >= g ? " done" : "") + '"><div class="goal-ring" style="background:conic-gradient(var(--coral) ' + p + '%, var(--coral-100) 0)"><div>' + (x >= g ? "🎯" : p + "%") + '</div></div>' +
      '<div><b>' + esc(s.goalTitle) + '</b><span>' + x + " / " + g + " " + esc(s.goalXp) + '</span></div><a class="linkbtn" href="#/me">⚙︎</a></div>';
  }
  function goalPicker() {
    var s = L(), g = Store.get("goal", 50);
    return '<div class="panel"><h2>🎯 ' + esc(s.goalSet) + '</h2><div class="mix-sets">' + [20, 50, 100, 150].map(function (n) {
      return '<button class="mix-n' + (g === n ? " on" : "") + '" data-goal="' + n + '">' + n + ' XP</button>';
    }).join("") + '</div><p class="muted small" style="margin-top:10px">' + xpToday() + " " + esc(s.goalXp) + '</p></div>';
  }

  /* ---------- 4b. placement test ---------- */
  var PL = null;
  function plItems(lv) {
    var pool = [];
    levelTopics(lv).forEach(function (t) {
      if (isCaseSec(t)) return;
      t.items.forEach(function (it) { if ((it.t === "mc" || it.t === "in") && /[а-яё]/i.test(it.q) && !/^Choose|^Is a comma|^Which|^How is/.test(it.q)) pool.push({ it: it, t: t }); });
    });
    return shuffle(pool).slice(0, 6);
  }
  function renderPlacementIntro() {
    var s = L(), last = Store.get("placement", null);
    h('<section class="hero hero-small hero-tests"><div><h1>🧭 ' + esc(s.plTitle) + '</h1><p>' + esc(s.plSub) + '</p></div></section>' +
      '<div class="panel center"><div class="pl-levels">' + LEVELS.map(function (lv) { return '<span>' + lv + '</span>'; }).join("") + '</div>' +
      (last ? '<p class="muted">' + esc(s.plLast) + ': <b>' + last.level + '</b> · ' + esc(fmtDate(last.at)) + '</p>' : "") +
      '<button class="btn" id="plGo">▶ ' + esc(s.plStart) + '</button></div>');
    document.getElementById("plGo").onclick = function () { PL = { li: 0, qs: plItems("A1"), i: 0, ok: 0, passed: -1 }; drawPlacement(); };
  }
  function drawPlacement() {
    setBuddy(false);
    var s = L(), lv = LEVELS[PL.li], q = PL.qs[PL.i], it = q.it;
    var opts = it.t === "mc" ? shuffle(it.o.slice()) : null;
    h('<div class="panel tr-box pl-run"><div class="tr-prog"><span>' + lv + '</span><div class="bar"><i style="width:' + Math.round((PL.li * 6 + PL.i) / 36 * 100) + '%"></i></div><span>' + (PL.i + 1) + ' / 6</span></div>' +
      (q.t.ins ? '<p class="ins">' + esc(tr(q.t.ins)) + '</p>' : "") + '<h2 class="q">' + withGap(it.q) + '</h2>' +
      (opts ? '<div class="opts">' + opts.map(function (o) { return '<button class="opt" data-v="' + esc(o) + '">' + esc(o) + '</button>'; }).join("") + '</div>'
            : '<div class="answer-row"><input class="answer-input" id="plIn" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn" id="plOk">' + esc(s.trCheck) + '</button></div>' + kbToggleBtn()) +
      '<div class="btn-row"><button class="btn ghost" id="plSkip">' + esc(s.plDontKnow) + '</button></div></div>');
    function answer(ok) {
      if (ok) PL.ok++;
      PL.i++;
      if (PL.i < 6) return drawPlacement();
      if (PL.ok >= 4) PL.passed = PL.li;
      if (PL.ok >= 4 && PL.li < LEVELS.length - 1) { PL.li++; PL.i = 0; PL.ok = 0; PL.qs = plItems(LEVELS[PL.li]); return drawPlacement(); }
      finishPlacement();
    }
    app.querySelectorAll(".opt").forEach(function (b) { b.onclick = function () { answer(b.dataset.v === it.o[0]); }; });
    var inp = document.getElementById("plIn");
    if (inp) {
      var go = function () { if (!inp.value.trim()) return inp.focus(); answer([].concat(it.a).some(function (a) { return norm(a) === norm(inp.value); })); };
      document.getElementById("plOk").onclick = go;
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
      if (window.innerWidth > 900) inp.focus();
    }
    document.getElementById("plSkip").onclick = function () { answer(false); };
  }
  function finishPlacement() {
    var s = L(), lv = PL.passed < 0 ? "A1" : LEVELS[Math.min(PL.passed + 1, LEVELS.length - 1)];
    var passedLv = PL.passed < 0 ? null : LEVELS[PL.passed];
    /* recommend the level after the last one passed (or C2 if everything was passed) */
    if (PL.passed === LEVELS.length - 1) lv = "C2";
    Store.set("placement", { level: lv, passed: passedLv, at: Date.now() });
    award(true, 30);
    h('<div class="panel center tr-result">' + avState("cheer", "res-av") + '<h2>' + esc(s.plResult) + ': <span class="pl-big">' + lv + '</span></h2>' +
      '<p class="muted">' + esc(tr(LEVEL_NAMES[lv])) + '</p>' + (passedLv ? '<p class="muted small">' + esc(s.plExplain.replace("{lv}", passedLv)) + '</p>' : "") +
      '<div class="btn-row center"><a class="btn" id="plLevel" href="#/start/' + lv + '">' + esc(passedLv ? s.plGoLevel.replace("{lv}", lv) : s.plStartA1) + ' →</a><a class="btn light" href="#/placement">🔁 ' + esc(s.plRetake) + '</a></div></div>');
    PL = null;
  }
  function placementBanner() {
    if (Store.get("placement", null)) return "";
    var s = L();
    return '<a class="pl-banner" href="#/placement"><span>🧭</span><div><b>' + esc(s.plTitle) + '</b><small>' + esc(s.plBanner) + '</small></div><i>→</i></a>';
  }

  /* ---------- 9. booking a lesson ---------- */
  function bookBlock() {
    if (!CFG.bookingUrl) return "";
    var s = L();
    return '<a class="book-box" href="' + esc(CFG.bookingUrl) + '" target="_blank" rel="noopener"><div class="book-av">' + (window.RWA_AVATAR ? RWA_AVATAR({ crop: "bust" }) : "👩‍🏫") + '</div>' +
      '<div><b>' + esc(s.bookTitle) + '</b><small>' + esc(s.bookSub) + '</small></div><span class="btn small">' + esc(s.bookBtn) + ' ↗</span></a>';
  }

  /* extra blocks on the home page and in Flashcards */
  function injectHomeExtras() {
    var hero = app.querySelector(".hero"); if (!hero || app.querySelector(".home-extras")) return;
    hero.insertAdjacentHTML("afterend", '<div class="home-extras">' + placementBanner() + '<div class="home-row">' + goalBlock() + reviewBlock() + '</div>' + bookBlock() + '</div>');
  }

  /* ---------- 2. work for the teacher: writing & voice ---------- */
  var SEND = { list: null, at: 0 };
  var WS_ALL = {}; Object.keys(RWA.WS || {}).forEach(function (lv) { RWA.WS[lv].forEach(function (w) { WS_ALL[w[0]] = { id: w[0], kind: w[1], ru: w[2], en: w[3], min: w[4], level: lv }; }); });
  ["write", "speak"].forEach(function (k) { WS_ALL["free-" + k] = { id: "free-" + k, kind: k, ru: STR.ru.sendFree, en: STR.en.sendFree, min: 0, level: "", free: true }; });
  function loadMyWork() {
    if (!ACC.on || !ACC.user) return Promise.resolve([]);
    return ACC.sb.from("submissions").select("*").eq("student_id", ACC.user.id).order("created_at", { ascending: false }).limit(100)
      .then(function (r) { SEND.list = r.data || []; SEND.at = Date.now(); return SEND.list; }, function () { return []; });
  }
  function workItem(w, teacher) {
    var s = L(), p = WS_ALL[w.ref];
    return '<div class="work' + (w.reply ? " replied" : "") + '"><div class="work-top"><b>' + (w.kind === "audio" ? "🎤 " : "✍️ ") + esc(p ? (p.level ? p.level + " · " : "") + p.ru : w.prompt) + '</b><small>' + esc(fmtDate(w.created_at)) + '</small></div>' +
      (w.body ? '<p class="work-text">' + esc(w.body) + '</p>' : "") +
      (w.audio_path ? '<audio controls preload="none" data-audio="' + esc(w.audio_path) + '"></audio>' : "") +
      (w.reply ? '<div class="work-reply"><b>' + esc(s.sendReplied) + ':</b><p>' + esc(w.reply) + '</p></div>' : (teacher ? "" : '<div class="muted small">' + esc(s.sendWaiting) + ' · <button class="linkbtn" data-delwork="' + w.id + '" data-path="' + esc(w.audio_path || "") + '">' + esc(s.sendDel) + '</button></div>')) + '</div>';
  }
  /* audio files are private: load a short-lived link when the player is shown */
  function wireAudio(root) {
    root.querySelectorAll("audio[data-audio]").forEach(function (a) {
      ACC.sb.storage.from("voice").createSignedUrl(a.dataset.audio, 3600).then(function (r) { if (r.data && r.data.signedUrl) a.src = r.data.signedUrl; });
    });
  }
  function sendGuest() {
    var s = L();
    return '<div class="send-guest">' + avState("happy", "sg-av") + '<div class="sg-t"><h3>' + esc(s.sgTitle) + '</h3><p>' + esc(s.sgText) + '</p>' +
      (ACC.on ? '<div class="btn-row"><a class="btn coral" href="#/join">' + esc(s.pwTry) + '</a><a class="btn light" href="#/login">' + esc(s.aLogin) + '</a><a class="btn ghost" href="#/signup">' + esc(s.sgSignup) + '</a></div>' : "") + '</div></div>';
  }
  function renderSendHome() {
    var s = L(), lv = state.level, ws = (RWA.WS || {})[lv] || [];
    var card = function (w) { return '<a class="card ws-card" href="#/send/' + w[0] + '"><div class="icon">' + (w[1] === "write" ? "✍️" : "🎤") + '</div><h3>' + esc(w[2]) + '</h3><p class="muted">' + esc(w[3]) + '</p><span class="tag">' + (w[1] === "write" ? esc(s.sendMin) + " " + w[4] + " " + esc(s.sendWords) : esc(s.sendSpeakSec.replace("{n}", w[4]))) + '</span></a>'; };
    var html = '<section class="hero hero-small hero-send"><div><h1>✉️ ' + esc(s.sendTitle) + '</h1><p>' + esc(s.sendSub) + '</p></div></section>' +
      '<div id="myWork"></div>' + levelTabs("#/send/level/") +
      '<h2 class="section-title">✍️ ' + esc(s.sendWrite) + " · " + lv + '</h2><div class="grid">' + ws.filter(function (w) { return w[1] === "write"; }).map(card).join("") +
      '<a class="card ws-card free" href="#/send/free-write"><div class="icon">📝</div><h3>' + esc(s.sendFree) + '</h3><p class="muted">' + esc(s.sendFreeD) + '</p></a></div>' +
      '<h2 class="section-title">🎤 ' + esc(s.sendSpeak) + " · " + lv + '</h2><div class="grid">' + ws.filter(function (w) { return w[1] === "speak"; }).map(card).join("") +
      '<a class="card ws-card free" href="#/send/free-speak"><div class="icon">🎙️</div><h3>' + esc(s.sendFree) + '</h3><p class="muted">' + esc(s.sendFreeD) + '</p></a></div>';
    h(html);
    var box = document.getElementById("myWork");
    if (!ACC.on || !ACC.user) { box.innerHTML = sendGuest(); return; }
    loadMyWork().then(function (list) {
      if (!document.getElementById("myWork")) return;
      box.innerHTML = '<details class="panel my-work"' + (list.some(function (w) { return w.reply && !w.seen; }) ? " open" : "") + '><summary><h2>📂 ' + esc(s.sendMine) + ' <span class="muted">(' + list.length + ')</span>' +
        (list.some(function (w) { return w.reply && !w.seen; }) ? ' <b class="dot"></b>' : "") + '</h2></summary>' +
        (list.length ? list.map(function (w) { return workItem(w, false); }).join("") : '<div class="empty">' + avState("think", "empty-av") + '<p class="muted">' + esc(s.sendNone) + '</p></div>') + '</details>';
      wireAudio(box);
      box.querySelectorAll("[data-delwork]").forEach(function (b) {
        b.onclick = function () {
          if (!confirm(s.sendDel + "?")) return;
          ACC.sb.from("submissions").delete().eq("id", b.dataset.delwork).then(function () {
            if (b.dataset.path) ACC.sb.storage.from("voice").remove([b.dataset.path]);
            renderSendHome();
          });
        };
      });
      var det = box.querySelector("details");
      var markSeen = function () { if (det.open && list.some(function (w) { return w.reply && !w.seen; })) ACC.sb.rpc("mark_submissions_seen").then(function () { list.forEach(function (w) { w.seen = true; }); SCHOOL.subNew = 0; }); };
      det.addEventListener("toggle", markSeen); markSeen();
    });
  }
  var REC = null;
  function stopRec() { if (REC && REC.mr && REC.mr.state === "recording") REC.mr.stop(); if (REC && REC.stream) REC.stream.getTracks().forEach(function (t) { t.stop(); }); clearInterval(REC && REC.timer); }
  function renderSendTask(p) {
    var s = L();
    stopRec(); REC = null;
    var back = '<a class="back" href="#/send' + (p.level ? "/level/" + p.level : "") + '">← ' + esc(s.sendTitle) + '</a>';
    var head = '<div class="topic-head"><div class="icon">' + (p.kind === "write" ? "✍️" : "🎤") + '</div><div><span class="tag">' + (p.level || "✨") + " · " + esc(p.kind === "write" ? s.sendWrite : s.sendSpeak) + '</span><h1>' + esc(p.free ? tr({ en: p.en, ru: p.ru }) : p.ru) + '</h1>' +
      (p.free ? '<p class="muted">' + esc(s.sendFreeD) + '</p>' : '<p class="muted">' + esc(p.en) + '</p>') + '</div></div>';
    if (!ACC.on || !ACC.user) return h(back + '<div class="panel">' + head + '</div>' + sendGuest());
    if (p.kind === "write") {
      var draftKey = "draft:" + p.id;
      h(back + '<div class="panel">' + head + '<textarea class="t-write ws-text" id="wsText" rows="10" spellcheck="false" placeholder="' + esc(s.sendYour) + '…"></textarea>' + kbToggleBtn() +
        '<div class="ws-foot"><span class="muted" id="wsCount">0 ' + esc(s.sendWords) + '</span><button class="btn" id="wsSend">📨 ' + esc(s.sendBtn) + '</button></div><div id="wsMsg"></div></div>');
      var ta = document.getElementById("wsText"), cnt = document.getElementById("wsCount");
      ta.value = Store.get(draftKey, "") || "";
      var upd = function () { var n = (ta.value.match(/[A-Za-zА-Яа-яЁё0-9-]+/g) || []).length; cnt.textContent = n + " " + s.sendWords + (p.min ? " / " + s.sendMin + " " + p.min : ""); cnt.className = p.min && n < p.min ? "muted" : "ok-text"; Store.set(draftKey, ta.value); };
      ta.addEventListener("input", upd); upd();
      document.getElementById("wsSend").onclick = function () {
        var v = ta.value.trim(); if (!v) return ta.focus();
        var b = this; b.disabled = true;
        ACC.sb.from("submissions").insert({ kind: "text", ref: p.id, prompt: (p.ru || "").slice(0, 600), body: v.slice(0, 6000) }).then(function (r) {
          if (r.error) { b.disabled = false; return document.getElementById("wsMsg").innerHTML = '<p class="feedback bad">' + esc(authError(r.error)) + '</p>'; }
          Store.set(draftKey, ""); award(true, 30);
          document.getElementById("wsMsg").innerHTML = '<p class="feedback ok">✅ ' + esc(s.sendSent) + '</p>';
          setTimeout(function () { location.hash = "#/send" + (p.level ? "/level/" + p.level : ""); }, 1400);
        });
      };
      return;
    }
    var can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    h(back + '<div class="panel">' + head + (can ? '<p class="muted small">' + esc(s.sendRecHint) + '</p><div class="rec-box"><button class="btn mic" id="recBtn">' + esc(s.sendRec) + '</button><span class="rec-time" id="recTime">0 ' + esc(s.sendSec) + '</span></div>' +
      '<audio id="recPlay" controls style="display:none"></audio><div class="btn-row"><button class="btn" id="recSend" disabled>📨 ' + esc(s.sendBtn) + '</button></div><div id="wsMsg"></div>'
      : '<p class="feedback bad">' + esc(s.sendNoRec) + '</p>') + '</div>');
    if (!can) return;
    var btn = document.getElementById("recBtn"), tm = document.getElementById("recTime"), play = document.getElementById("recPlay"), send = document.getElementById("recSend");
    btn.onclick = function () {
      if (REC && REC.mr && REC.mr.state === "recording") { stopRec(); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        var type = ["audio/webm", "audio/mp4", "audio/ogg"].filter(function (t) { return MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t); })[0] || "";
        var mr = type ? new MediaRecorder(stream, { mimeType: type }) : new MediaRecorder(stream), chunks = [], t0 = Date.now();
        REC = { mr: mr, stream: stream, blob: null };
        mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        mr.onstop = function () {
          clearInterval(REC.timer);
          REC.blob = new Blob(chunks, { type: mr.mimeType || type || "audio/webm" });
          play.src = URL.createObjectURL(REC.blob); play.style.display = "";
          btn.textContent = s.sendReRec; btn.classList.remove("on"); send.disabled = false;
        };
        mr.start();
        btn.textContent = s.sendStop; btn.classList.add("on"); send.disabled = true; play.style.display = "none";
        REC.timer = setInterval(function () { var sec = Math.round((Date.now() - t0) / 1000); tm.textContent = sec + " " + s.sendSec; if (sec >= 180) stopRec(); }, 250);
      }, function () { document.getElementById("wsMsg").innerHTML = '<p class="feedback bad">' + esc(s.trMicErr) + '</p>'; });
    };
    send.onclick = function () {
      if (!REC || !REC.blob) return;
      send.disabled = true;
      var mt = (REC.blob.type || "audio/webm").split(";")[0], ext = /mp4|aac|m4a/.test(mt) ? "m4a" : /ogg/.test(mt) ? "ogg" : "webm";
      var path = ACC.user.id + "/" + p.id + "-" + Date.now() + "." + ext;
      ACC.sb.storage.from("voice").upload(path, REC.blob, { contentType: mt, upsert: false }).then(function (r) {
        if (r.error) throw r.error;
        return ACC.sb.from("submissions").insert({ kind: "audio", ref: p.id, prompt: (p.ru || "").slice(0, 600), audio_path: path });
      }).then(function (r) {
        if (r && r.error) throw r.error;
        award(true, 30); REC = null;
        document.getElementById("wsMsg").innerHTML = '<p class="feedback ok">✅ ' + esc(s.sendSent) + '</p>';
        setTimeout(function () { location.hash = "#/send" + (p.level ? "/level/" + p.level : ""); }, 1400);
      }).catch(function (e) { send.disabled = false; document.getElementById("wsMsg").innerHTML = '<p class="feedback bad">' + esc(authError(e)) + '</p>'; });
    };
  }
  function routeSend(parts) {
    if (parts[1] === "level" && LEVELS.indexOf(parts[2]) > -1) { state.level = parts[2]; Store.set("level", state.level); return renderSendHome(); }
    if (WS_ALL[parts[1]]) return renderSendTask(WS_ALL[parts[1]]);
    renderSendHome();
  }
  /* teacher: all student work */
  function tpWorks(body, T, redo) {
    var s = L(), onlyNew = Store.get("tpOnlyNew", true);
    body.innerHTML = '<p class="muted">' + esc(s.aLoading) + '</p>';
    ACC.sb.from("submissions").select("*").order("created_at", { ascending: false }).limit(200).then(function (r) {
      if (r.error) { body.textContent = authError(r.error); return; }
      var names = {}; T.students.forEach(function (st) { names[st.id] = st.display_name || st.email; });
      var list = (r.data || []).filter(function (w) { return !onlyNew || !w.reply; });
      body.innerHTML = '<div class="tp-head"><h2>✉️ ' + esc(s.tpWorks) + ' <span class="muted">(' + list.length + ')</span></h2><label class="tp-filter"><input type="checkbox" id="tpOnlyNew"' + (onlyNew ? " checked" : "") + '> ' + esc(s.tpOnlyNew) + '</label></div>' +
        (list.length ? list.map(function (w) {
          return '<div class="tp-work"><div class="tp-s-head"><b>' + esc(names[w.student_id] || "—") + '</b>' + (w.reply ? '<span class="tag ok">✓ ' + esc(s.tpReplied) + '</span>' : "") + '</div>' + workItem(w, true) +
            '<textarea class="fb-in" data-replyfor="' + w.id + '" placeholder="' + esc(s.tpReplyPh) + '">' + esc(w.reply || "") + '</textarea>' +
            '<div class="btn-row"><button class="btn small" data-reply="' + w.id + '">' + esc(s.tpReplySend) + '</button><button class="btn small ghost danger" data-delw="' + w.id + '" data-path="' + esc(w.audio_path || "") + '">🗑 ' + esc(s.tpDelete) + '</button></div></div>';
        }).join("") : '<div class="empty">' + avState("happy", "empty-av") + '<p class="muted">' + esc(s.tpWorksNone) + '</p></div>');
      wireAudio(body);
      document.getElementById("tpOnlyNew").onchange = function () { Store.set("tpOnlyNew", this.checked); tpWorks(body, T, redo); };
      body.querySelectorAll("[data-reply]").forEach(function (b) {
        b.onclick = function () {
          var v = body.querySelector('[data-replyfor="' + b.dataset.reply + '"]').value.trim(); if (!v) return;
          b.disabled = true;
          ACC.sb.rpc("teacher_reply_submission", { p_id: b.dataset.reply, p_reply: v }).then(function (r) { if (r.error) { b.disabled = false; return alert(authError(r.error)); } tpWorks(body, T, redo); });
        };
      });
      body.querySelectorAll("[data-delw]").forEach(function (b) {
        b.onclick = function () {
          if (!confirm(s.tpDelete + "?")) return;
          ACC.sb.from("submissions").delete().eq("id", b.dataset.delw).then(function () { if (b.dataset.path) ACC.sb.storage.from("voice").remove([b.dataset.path]); tpWorks(body, T, redo); });
        };
      });
    });
  }

  /* ---------- 7a. tongue twisters (uses the speaking trainer) ---------- */
  function startTwisters() {
    var li = LEVELS.indexOf(state.level);
    var pool = (RWA.TWISTERS || []).filter(function (t) { return LEVELS.indexOf(t[2]) <= li; });
    TRS = { kind: "twisters", items: shuffle(pool).slice(0, 5).map(function (t) { return [t[0], t[1]]; }), i: 0, ok: 0 };
    drawSpeaking();
  }

  /* ---------- 7b. crossword from flashcard words ---------- */
  function buildCrossword(words, maxD) {
    var grid = {}, placed = [], bb = null;
    function fits(len, x, y, dir) {
      if (!bb) return true;
      var x2 = dir === "a" ? x + len - 1 : x, y2 = dir === "a" ? y : y + len - 1;
      return Math.max(bb[2], x2) - Math.min(bb[0], x) < maxD && Math.max(bb[3], y2) - Math.min(bb[1], y) < maxD;
    }
    function at(x, y) { return grid[x + "," + y]; }
    function canPlace(w, x, y, dir) {
      var dx = dir === "a" ? 1 : 0, dy = dir === "a" ? 0 : 1, hits = 0;
      if (at(x - dx, y - dy) || at(x + dx * w.length, y + dy * w.length)) return -1;
      for (var i = 0; i < w.length; i++) {
        var cx = x + dx * i, cy = y + dy * i, c = at(cx, cy);
        if (c) { if (c.ch !== w[i]) return -1; hits++; continue; }
        if (at(cx + dy, cy + dx) || at(cx - dy, cy - dx)) return -1; /* no side neighbours */
      }
      return hits;
    }
    function put(wd, x, y, dir) {
      var w = wd.w, dx = dir === "a" ? 1 : 0, dy = dir === "a" ? 0 : 1;
      for (var i = 0; i < w.length; i++) { var k = (x + dx * i) + "," + (y + dy * i); grid[k] = grid[k] || { ch: w[i] }; }
      placed.push({ w: w, clue: wd.clue, x: x, y: y, dir: dir });
      var x2 = x + dx * (w.length - 1), y2 = y + dy * (w.length - 1);
      bb = bb ? [Math.min(bb[0], x), Math.min(bb[1], y), Math.max(bb[2], x2), Math.max(bb[3], y2)] : [x, y, x2, y2];
    }
    words.forEach(function (wd, n) {
      if (!placed.length) return put(wd, 0, 0, "a");
      var bestP = null, w = wd.w;
      placed.forEach(function (p) {
        for (var i = 0; i < p.w.length; i++) for (var j = 0; j < w.length; j++) {
          if (p.w[i] !== w[j]) continue;
          var dir = p.dir === "a" ? "d" : "a";
          var x = p.dir === "a" ? p.x + i : p.x - j, y = p.dir === "a" ? p.y - j : p.y + i;
          var sc = canPlace(w, x, y, dir);
          if (sc > 0 && fits(w.length, x, y, dir) && (!bestP || sc > bestP.sc)) bestP = { x: x, y: y, dir: dir, sc: sc };
        }
      });
      if (bestP) put(wd, bestP.x, bestP.y, bestP.dir);
    });
    var xs = Object.keys(grid).map(function (k) { return +k.split(",")[0]; }), ys = Object.keys(grid).map(function (k) { return +k.split(",")[1]; });
    var minX = Math.min.apply(null, xs), minY = Math.min.apply(null, ys);
    placed.forEach(function (p) { p.x -= minX; p.y -= minY; });
    var g2 = {}; Object.keys(grid).forEach(function (k) { var a = k.split(","); g2[(a[0] - minX) + "," + (a[1] - minY)] = grid[k]; });
    var starts = placed.slice().sort(function (a, b) { return a.y - b.y || a.x - b.x; }), num = 0, numAt = {};
    starts.forEach(function (p) { var k = p.x + "," + p.y; if (!numAt[k]) numAt[k] = ++num; p.n = numAt[k]; });
    return { grid: g2, words: placed, w: Math.max.apply(null, xs) - minX + 1, h: Math.max.apply(null, ys) - minY + 1, numAt: numAt };
  }
  function startCrossword() {
    var s = L(), cand = [], seen = {};
    levelDecks(state.level).forEach(function (t) { t.items.forEach(function (c) {
      var w = String(c.f || "").toLowerCase().replace(/ё/g, "е");
      if (/^[а-я]{3,10}$/.test(w) && !seen[w]) { seen[w] = 1; cand.push({ w: w, clue: c.b, orig: c.f }); }
    }); });
    if (cand.length < 6) return h(trHead("crossword") + '<div class="panel">' + esc(s.cwFew) + '</div>');
    var bestCw = null, maxD = window.innerWidth < 600 ? 11 : 15;
    for (var tries = 0; tries < 40; tries++) {
      var pick = shuffle(cand.filter(function (c) { return c.w.length <= maxD; })).slice(0, 14).sort(function (a, b) { return b.w.length - a.w.length; });
      var cw = buildCrossword(pick, maxD);
      if (cw.w <= maxD && cw.h <= maxD && (!bestCw || cw.words.length > bestCw.words.length)) bestCw = cw;
      if (bestCw && bestCw.words.length >= 9) break;
    }
    if (!bestCw) return h(trHead("crossword") + '<div class="panel">' + esc(s.cwFew) + '</div>');
    TRS = { kind: "crossword", cw: bestCw };
    drawCrossword();
  }
  function drawCrossword() {
    var s = L(), cw = TRS.cw, cell = "";
    for (var y = 0; y < cw.h; y++) for (var x = 0; x < cw.w; x++) {
      var g = cw.grid[x + "," + y], n = cw.numAt[x + "," + y];
      cell += g ? '<div class="cw-c">' + (n ? '<i>' + n + '</i>' : "") + '<input class="answer-input cw-in" maxlength="1" data-x="' + x + '" data-y="' + y + '" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' : '<div class="cw-e"></div>';
    }
    var clues = function (dir) { return cw.words.filter(function (w) { return w.dir === dir; }).sort(function (a, b) { return a.n - b.n; }).map(function (w) { return '<li data-cl="' + w.n + w.dir + '"><b>' + w.n + '.</b> ' + esc(w.clue) + ' <small class="muted">(' + w.w.length + ')</small></li>'; }).join(""); };
    h(trHead("crossword") + '<div class="panel cw-wrap" style="--cw:min(38px, calc((100vw - 90px) / ' + cw.w + '))"><div class="cw-grid" style="grid-template-columns:repeat(' + cw.w + ', var(--cw))">' + cell + '</div>' +
      '<div class="cw-clues"><div><h3>→ ' + esc(s.cwAcross) + '</h3><ol>' + clues("a") + '</ol></div><div><h3>↓ ' + esc(s.cwDown) + '</h3><ol>' + clues("d") + '</ol></div></div>' +
      kbToggleBtn() + '<div id="cwRes"></div><div class="btn-row"><button class="btn" id="cwCheck">' + esc(s.cwCheck) + '</button><button class="btn light" id="cwShow">' + esc(s.cwShow) + '</button><button class="btn ghost" id="cwNew">🔄 ' + esc(s.cwNew) + '</button></div></div>');
    var dir = "a";
    var inputAt = function (x, y) { return app.querySelector('.cw-in[data-x="' + x + '"][data-y="' + y + '"]'); };
    app.querySelectorAll(".cw-in").forEach(function (inp) {
      inp.addEventListener("focus", function () {
        var x = +inp.dataset.x, y = +inp.dataset.y;
        if (!inputAt(x + 1, y) && !inputAt(x - 1, y)) dir = "d"; else if (!inputAt(x, y + 1) && !inputAt(x, y - 1)) dir = "a";
      });
      inp.addEventListener("input", function () {
        var v = inp.value.replace(/[^А-Яа-яЁё]/g, ""); inp.value = v.slice(-1).toLowerCase(); inp.classList.remove("ok", "bad");
        if (inp.value) { var x = +inp.dataset.x, y = +inp.dataset.y, nx = inputAt(dir === "a" ? x + 1 : x, dir === "a" ? y : y + 1); if (nx) nx.focus(); }
      });
      inp.addEventListener("keydown", function (e) {
        var x = +inp.dataset.x, y = +inp.dataset.y, m = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
        if (m) { var t = inputAt(x + m[0], y + m[1]); if (t) { dir = m[0] ? "a" : "d"; t.focus(); } e.preventDefault(); }
        if (e.key === "Backspace" && !inp.value) { var p = inputAt(dir === "a" ? x - 1 : x, dir === "a" ? y : y - 1); if (p) { p.focus(); p.value = ""; } e.preventDefault(); }
      });
    });
    var checked = false;
    function wordOk(w) {
      var dx = w.dir === "a" ? 1 : 0, dy = w.dir === "a" ? 0 : 1;
      for (var i = 0; i < w.w.length; i++) { var c = inputAt(w.x + dx * i, w.y + dy * i); if (!c || norm(c.value) !== w.w[i]) return false; }
      return true;
    }
    document.getElementById("cwCheck").onclick = function () {
      var good = 0;
      app.querySelectorAll(".cw-in").forEach(function (c) { var g = cw.grid[c.dataset.x + "," + c.dataset.y]; c.classList.remove("ok", "bad"); if (c.value) c.classList.add(norm(c.value) === g.ch ? "ok" : "bad"); });
      cw.words.forEach(function (w) { var ok = wordOk(w); if (ok) good++; var li = app.querySelector('[data-cl="' + w.n + w.dir + '"]'); if (li) li.classList.toggle("done", ok); });
      document.getElementById("cwRes").innerHTML = '<p class="feedback ' + (good === cw.words.length ? "ok" : "") + '">' + esc(s.cwSolved.replace("{a}", good).replace("{b}", cw.words.length)) + '</p>';
      if (!checked && good) { checked = true; award(good === cw.words.length, good * 3); }
      if (good === cw.words.length) { Store.set("trainerRounds", Store.get("trainerRounds", 0) + 1); checkBadges(); Buddy.say("🧩 " + L().trDone, true, 3000); }
    };
    document.getElementById("cwShow").onclick = function () {
      app.querySelectorAll(".cw-in").forEach(function (c) { var g = cw.grid[c.dataset.x + "," + c.dataset.y]; if (norm(c.value) !== g.ch) { c.value = g.ch; c.classList.add("shown"); } });
    };
    document.getElementById("cwNew").onclick = startCrossword;
  }

  /* ---------- 7c. culture ---------- */
  var culLv = "all";
  function culArt(a) { var art = (RWA.CULTURE_ART || {})[a.id]; return art ? '<div class="cul-art">' + art + "</div>" : '<div class="cul-art cul-art-ic"><div class="icon">' + a.icon + "</div></div>"; }
  function renderCultureHome() {
    var s = L(), all = RWA.CULTURE || [], read = Store.get("culRead", {});
    var lvs = LEVELS.filter(function (lv) { return all.some(function (a) { return a.level === lv; }); });
    var list = all.filter(function (a) { return culLv === "all" || a.level === culLv; });
    h('<section class="hero hero-small hero-culture"><div><h1>' + esc(s.culTitle) + '</h1><p>' + esc(s.culSub) + '</p></div></section>' +
      '<div class="cul-filter">' + ["all"].concat(lvs).map(function (lv) {
        var n = lv === "all" ? all.length : all.filter(function (a) { return a.level === lv; }).length;
        return '<button type="button" class="chip-btn' + (culLv === lv ? " on" : "") + '" data-cl="' + lv + '">' + (lv === "all" ? esc(s.culAllLv) : lv) + ' <small>' + n + '</small></button>';
      }).join("") + '<span class="cul-count">' + esc(s.culReadN.replace("{d}", all.filter(function (a) { return read[a.id]; }).length).replace("{n}", all.length)) + '</span></div>' +
      '<div class="cul-grid">' + list.map(function (a) {
        return '<a class="cul-card" href="#/culture/' + a.id + '">' + culArt(a) + '<div class="cul-body"><div class="cul-meta"><span class="tag">' + a.level + '</span>' + (read[a.id] ? '<span class="cul-done">✓ ' + esc(s.culRead) + '</span>' : "") + '</div><h3>' + esc(tr(a.title)) + '</h3><p class="muted">' + esc(state.lang === "ru" ? a.title.en : a.title.ru) + '</p></div></a>';
      }).join("") + '</div>');
    app.querySelectorAll("[data-cl]").forEach(function (b) { b.onclick = function () { culLv = b.dataset.cl; var y = window.scrollY; renderCultureHome(); window.scrollTo(0, y); }; });
  }
  function renderCulture(a) {
    var s = L();
    var read = Store.get("culRead", {}); if (!read[a.id]) { read[a.id] = Date.now(); Store.set("culRead", read); }
    var all = RWA.CULTURE || [], i = all.indexOf(a), nx = all[(i + 1) % all.length];
    h('<a class="back" href="#/culture">← ' + esc(s.culAll) + '</a><article class="panel th culture"><div class="cul-hero">' + culArt(a) + '</div><div class="topic-head cul-head"><div><span class="tag">' + a.level + " · " + esc(s.culTitle) + '</span><h1>' + esc(a.title.en) + '</h1><p class="muted">' + esc(a.title.ru) + '</p></div></div>' +
      a.body.map(function (p) { return '<p>' + p + '</p>'; }).join("") +
      '<h3>📌 ' + esc(s.culWords) + '</h3><div class="cul-words">' + a.words.map(function (w) { return '<div>' + sayBtn(w[0], "small") + '<b>' + esc(w[0]) + '</b><span>' + esc(w[1]) + '</span></div>'; }).join("") + '</div>' +
      '</article>' + (nx && nx !== a ? '<a class="cul-next" href="#/culture/' + nx.id + '">' + culArt(nx) + '<div><small>' + esc(s.culNext) + '</small><b>' + esc(tr(nx.title)) + '</b></div><span>→</span></a>' : ""));
    /* bold Russian words in the text can be heard */
    app.querySelectorAll(".culture p b").forEach(function (b) { if (/[а-яё]/i.test(b.textContent)) { b.classList.add("say-word"); b.title = "🔊"; b.onclick = function () { speak(b.textContent, 0.85); }; } });
  }

  /* ---------- 8. printing ---------- */
  document.addEventListener("click", function (e) { if (e.target.closest("[data-print]")) window.print(); });
  /* worksheet pieces reused by the single sheet and the level book */
  function wsRows(t) {
    var letters = "abcdef", items = t.items.filter(function (it) { return it.t === "mc" || it.t === "in" || it.t === "order"; });
    return {
      items: items,
      ex: items.map(function (it) {
        if (it.t === "order") return '<li><span class="ws-q">' + shuffle(it.s.replace(/[.!?,]/g, "").split(/\s+/)).map(esc).join(" / ") + '</span>' + (it.tr ? ' <small class="muted">(' + esc(it.tr) + ')</small>' : "") + '<div class="ws-line"></div></li>';
        var q = '<li><span class="ws-q">' + esc(it.q).replace(/___/g, '<span class="ws-gap"></span>') + '</span>';
        if (it.t === "mc") q += '<div class="ws-opts">' + shuffle(it.o.slice()).map(function (o, j) { return '<span>' + letters[j] + ') ' + esc(o) + '</span>'; }).join("") + '</div>';
        else if (it.q.indexOf("___") < 0) q += '<div class="ws-line"></div>';
        return q + '</li>';
      }).join(""),
      key: items.map(function (it) { return '<li>' + esc(it.t === "order" ? it.s : it.t === "mc" ? it.o[0] : [].concat(it.a)[0]) + '</li>'; }).join("")
    };
  }
  function renderBook(lv) {
    var s = L(), o = Store.get("bookOpts2", { theory: true, ex: true, key: false, words: false });
    var list = lv === "CASES" ? topics.filter(isCaseSec) : levelTopics(lv);
    var decks = lv === "CASES" ? [] : levelDecks(lv);
    var title = lv === "CASES" ? s.navCases : lv + " · " + tr(LEVEL_NAMES[lv]);
    var opt = function (k, label) { return '<label class="bk-opt"><input type="checkbox" data-bo="' + k + '"' + (o[k] ? " checked" : "") + '> ' + esc(label) + '</label>'; };
    var html = '<div class="no-print"><a class="back" href="' + (lv === "CASES" ? "#/cases" : "#/theory/level/" + lv) + '">← ' + esc(s.navTheory) + '</a><div class="panel print-bar"><div><b>📥 ' + esc(s.lvlBookTitle) + " · " + esc(title) + '</b><div class="bk-opts">' +
      opt("theory", s.navTheory) + opt("ex", s.printSheet) + opt("key", s.printKey) + (decks.length ? opt("words", s.bookWords) : "") + '</div><small class="muted">' + esc(s.printHint) + '</small></div><button class="btn" data-print>🖨 ' + esc(s.printBtn) + '</button></div></div>';
    html += '<article class="book"><section class="bk-cover"><div class="bk-brand">Study with Amina · Russian</div><h1>' + esc(title) + '</h1><p>' + esc(s.bookCover) + '</p>' +
      '<div class="ws-meta">' + esc(s.printName) + ': ______________________</div><h2>' + esc(s.bookContents) + '</h2><ol class="bk-toc">' +
      list.map(function (t) { return '<li>' + t.icon + " " + esc(tr(t.title)) + '</li>'; }).join("") + (o.words && decks.length ? '<li>🃏 ' + esc(s.bookWords) + '</li>' : "") + (o.key && o.ex ? '<li>✅ ' + esc(s.printKey) + '</li>' : "") + '</ol></section>';
    var keys = "";
    list.forEach(function (t, i) {
      var w = wsRows(t);
      html += '<section class="bk-topic"><header class="bk-h"><small>' + (i + 1) + " · " + esc(lv === "CASES" ? s.navCases : lv) + '</small><h1>' + t.icon + " " + esc(tr(t.title)) + '</h1></header>';
      if (o.theory) html += '<div class="th bk-th"><div class="box short"><span>✨</span><div><b>' + esc(s.inShort) + ':</b> ' + esc(tr(t.tip)) + '</div></div>' + (RWA.theory[t.id] || "") + '</div>';
      if (o.ex && w.items.length) html += '<div class="bk-ex"><h3>✏️ ' + esc(s.printSheet) + (t.ins ? ' — <span class="ws-ins">' + esc(tr(t.ins)) + '</span>' : "") + '</h3><ol class="ws-list">' + w.ex + '</ol></div>';
      html += '</section>';
      if (o.key && o.ex && w.items.length) keys += '<div class="bk-key-t"><h3>' + (i + 1) + ". " + esc(tr(t.title)) + '</h3><ol>' + w.key + '</ol></div>';
    });
    if (o.words && decks.length) html += '<section class="bk-topic"><header class="bk-h"><h1>🃏 ' + esc(s.bookWords) + '</h1></header>' + decks.map(function (t) {
      return '<div class="bk-deck"><h3>' + t.icon + " " + esc(tr(t.title)) + '</h3><table class="tt"><tbody>' + t.items.map(function (c) { return '<tr><td><b>' + esc(c.f) + '</b></td><td>' + esc(c.b) + '</td></tr>'; }).join("") + '</tbody></table></div>';
    }).join("") + '</section>';
    if (keys) html += '<section class="bk-topic bk-keys"><header class="bk-h"><h1>✅ ' + esc(s.printKey) + '</h1></header><div class="bk-key-cols">' + keys + '</div></section>';
    h(html + '</article>');
    app.querySelectorAll("[data-bo]").forEach(function (c) { c.onchange = function () { o[c.dataset.bo] = c.checked; Store.set("bookOpts2", o); renderBook(lv); }; });
    /* the option is saved under a new key so everyone starts without answers */
  }
  function renderWorksheet(t) {
    var s = L(), items = t.items.filter(function (it) { return it.t === "mc" || it.t === "in" || it.t === "order"; });
    var letters = "abcdef";
    var row = function (it, i) {
      if (it.t === "order") return '<li><span class="ws-q">' + shuffle(it.s.replace(/[.!?,]/g, "").split(/\s+/)).map(esc).join(" / ") + '</span>' + (it.tr ? ' <small class="muted">(' + esc(it.tr) + ')</small>' : "") + '<div class="ws-line"></div></li>';
      var q = '<li><span class="ws-q">' + esc(it.q).replace(/___/g, '<span class="ws-gap"></span>') + '</span>';
      if (it.t === "mc") q += '<div class="ws-opts">' + shuffle(it.o.slice()).map(function (o, j) { return '<span>' + letters[j] + ') ' + esc(o) + '</span>'; }).join("") + '</div>';
      else if (it.q.indexOf("___") < 0) q += '<div class="ws-line"></div>';
      return q + '</li>';
    };
    var key = items.map(function (it, i) { return '<li>' + esc(it.t === "order" ? it.s : it.t === "mc" ? it.o[0] : [].concat(it.a)[0]) + (it.en && it.t !== "order" ? ' <small>— ' + esc(it.en) + '</small>' : "") + '</li>'; }).join("");
    h('<div class="no-print"><a class="back" href="#/topic/' + t.id + '">← ' + esc(tr(t.title)) + '</a><div class="panel print-bar"><div><label class="bk-opt"><input type="checkbox" id="wsKeyOpt"' + (Store.get("wsKey", false) ? " checked" : "") + '> ' + esc(s.printKey) + '</label><br><small class="muted">' + esc(s.printHint) + '</small></div><button class="btn" data-print>🖨 ' + esc(s.printBtn) + '</button></div></div>' +
      '<article class="worksheet"><header><div><small>Study with Amina · Russian ' + t.level + '</small><h1>' + t.icon + " " + esc(tr(t.title)) + '</h1></div><div class="ws-meta">' + esc(s.printName) + ': ________________<br>' + esc(s.printDate) + ': ____________</div></header>' +
      (t.ins ? '<p class="ws-ins">' + esc(tr(t.ins)) + '</p>' : "") + '<ol class="ws-list">' + items.map(row).join("") + '</ol>' +
      (Store.get("wsKey", false) ? '<section class="ws-key"><h2>✅ ' + esc(s.printKey) + '</h2><ol>' + key + '</ol></section>' : "") + '</article>');
    var wk = document.getElementById("wsKeyOpt"); if (wk) wk.onchange = function () { Store.set("wsKey", wk.checked); renderWorksheet(t); };
  }

  /* ---------- routing ---------- */
  /* the avatar in the corner shows only on the main/menu pages, not inside exercises, theory or texts */
  function setBuddy(on) { document.body.classList.toggle("no-buddy", !on); }
  function route() {
    state.run = null;
    renderHeader();
    var hash = location.hash.replace(/^#\/?/, "");
    var parts = hash.split("/");
    setBuddy((!parts[1] || parts[1] === "level") && ["", "course", "start", "practice", "level", "mistakes", "next"].indexOf(parts[0]) < 0);
    if (typeof stopRec === "function") stopRec();
    if (Buddy) Buddy.hide();   /* an old message should not hang over the new page */
    if (ACC.on) {
      if (!ACC.sb) return h('<div class="panel center"><h2>⚠️</h2><p>' + esc(L().eNet) + '</p></div>');
      if (!ACC.ready) return h('<div class="panel center muted">' + avState("think", "load-av") + esc(L().aLoading) + '</div>');
      if (ACC.recovery) return renderAuth("newpass");
      if (!ACC.user) {
        if (parts[0] === "signup" || parts[0] === "forgot") return renderAuth(parts[0]);
        if (CFG.requireLogin === true || parts[0] === "login") return renderAuth("login");
      }
      if (parts[0] === "teacher-panel") return renderTeacherPanel(parts[1]);
      if (parts[0] === "join") return renderJoin();
    }
    if (parts[0] === "privacy") return renderPrivacy();
    if (parts[0] === "premium") return renderPaywall();
    if (lockedRoute(parts)) return renderPaywall();
    if (parts[0] === "topic" && byId[parts[1]] && byId[parts[1]].isCards) { location.replace("#/cards/" + parts[1]); return; }
    if (parts[0] === "topic" && byId[parts[1]]) return renderTopic(byId[parts[1]]);
    if (parts[0] === "cases") return renderCasesHub();
    if (parts[0] === "teacher") {
      if (ACC.on) { location.replace(isTeacher() ? "#/teacher-panel" : "#/"); return; }
      var on = !Store.get("teacher", false); Store.set("teacher", on);
      location.replace("#/"); setTimeout(function () { Buddy.say(on ? L().teacherOn : L().teacherOff, true, 6000); }, 300); return;
    }
    if (parts[0] === "me") return renderMe();
    if (parts[0] === "placement") return renderPlacementIntro();
    if (parts[0] === "send") return routeSend(parts);
    if (parts[0] === "culture") { var ca = (RWA.CULTURE || []).filter(function (a) { return a.id === parts[1]; })[0]; return ca ? renderCulture(ca) : renderCultureHome(); }
    if (parts[0] === "print" && byId[parts[1]] && !byId[parts[1]].isCards) return renderWorksheet(byId[parts[1]]);
    if (parts[0] === "book" && canBook() && (LEVELS.indexOf(parts[1]) > -1 || parts[1] === "CASES")) return renderBook(parts[1]);
    if (parts[0] === "trainers") return routeTrainers(parts);
    if (parts[0] === "tests") {
      if (LEVELS.indexOf(parts[1]) > -1 && (RWA.tests || {})[parts[1]]) return parts[2] === "run" ? renderTestRun(parts[1]) : renderTestIntro(parts[1]);
      return renderTestsHome();
    }
    if (parts[0] === "listening") {
      if (parts[1] === "level" && LEVELS.indexOf(parts[2]) > -1) { state.level = parts[2]; Store.set("level", state.level); }
      else if (listenById[parts[1]]) {
        var lx = listenById[parts[1]], lj = listens.filter(function (x) { return x.level === lx.level; }).indexOf(lx);
        if (lj >= openCount("listening", lx.level) && !isAssigned(lx.id)) return renderLocked("#/listening/level/" + lx.level);
        return renderListen(lx);
      }
      return renderListenHome();
    }
    if (parts[0] === "cards") {
      if (parts[1] === "level" && LEVELS.indexOf(parts[2]) > -1) { state.level = parts[2]; Store.set("level", state.level); }
      else if (parts[1] === "review") return startReview();
      else if (parts[1] === "mix" && LEVELS.indexOf(parts[2]) > -1) { state.level = parts[2]; Store.set("level", state.level); return renderMix(parts[2]); }
      else if (byId[parts[1]] && byId[parts[1]].isCards) return renderDeck(byId[parts[1]]);
      return renderCardsHome();
    }
    if (parts[0] === "reading") {
      if (parts[1] === "level" && LEVELS.indexOf(parts[2]) > -1) { state.level = parts[2]; Store.set("level", state.level); }
      else if (textById[parts[1]]) {
        var tx = textById[parts[1]], li = texts.filter(function (x) { return x.level === tx.level; }).indexOf(tx);
        if (li >= openCount("reading", tx.level) && !isAssigned(tx.id)) return renderLocked("#/reading/level/" + tx.level);
        return renderText(tx);
      }
      return renderReadingHome();
    }
    if (parts[0] === "theory") {
      if (parts[1] === "level" && LEVELS.indexOf(parts[2]) > -1) { state.level = parts[2]; Store.set("level", state.level); }
      else if (byId[parts[1]]) return renderTheory(byId[parts[1]]);
      return renderTheoryHome();
    }
    if (parts[0] === "mistakes") return renderMistakes();
    if (parts[0] === "start" && LEVELS.indexOf(parts[1]) > -1) { startLevel(parts[1]); location.replace("#/"); return; }
    if (parts[0] === "course" && LEVELS.indexOf(parts[1]) > -1) { startLevel(parts[1]); return renderDashboard(); }
    if (parts[0] === "next") { var nx = nextStep(state.level); location.replace(nx ? nx.st.href : "#/"); return; }
    if ((parts[0] === "level" || parts[0] === "practice") && LEVELS.indexOf(parts[1]) > -1) { state.level = parts[1]; Store.set("level", state.level); }
    if (parts[0] === "level" || parts[0] === "practice") return renderPractice();
    if (isStarted()) renderDashboard(); else renderLanding();
  }
  window.addEventListener("hashchange", route);

  /* ---------- home ---------- */
  /* ---------- welcome page, dashboard with the course path, mistakes notebook ---------- */
  Object.assign(STR.en, {
    navHome: "Home", navMe: "Progress", navGrpLearn: "Learn", navGrpSkills: "Skills", navGrpMore: "More",
    lnKicker: "Study with Amina · Russian A1–C2",
    lnTitle: "Learn Russian with Amina",
    lnSub: "A clear path from your first word to fluent Russian: short rules, practice with instant feedback, words, reading and listening — made by a real teacher.",
    lnFind: "Find my level", lnFindT: "5 min test", lnZero: "Start from zero", lnKnow: "I already know my level:",
    lnHow: "How every lesson works",
    lnSteps: [["Learn the rule", "A short explanation with tables and examples — no long lectures."],
              ["Practise", "20 exercises with instant feedback and English translations."],
              ["Learn the words", "Flashcards that come back right before you forget them."],
              ["Fix your mistakes", "Every wrong answer goes to your notebook, so you can repeat it."]],
    lnInside: "Everything in one place",
    lnT: { theory: "Short rules with tables", practice: "{n} exercises", cards: "{n} words", reading: "{n} texts with tasks",
           listening: "{n} dialogues and stories", trainers: "Dictation, speaking, crosswords", send: "Texts and voice for the teacher", culture: "Holidays, food, traditions" },
    lnAboutT: "Hi, I'm Amina!",
    lnAbout: "I'm a Russian teacher and I work with students of every level — from the first letter to fluent speech. I made this site so my students can practise between our lessons. Now you can use it too.",
    lnGo: "Start learning", lnBottom: "Ready? It takes 5 minutes to find your level.",
    dbHi: "Welcome back", dbHiName: "Welcome back, {n}", dbFirst: "Let's start", dbStart: "Start", dbCont: "Continue", dbNext: "Next step", dbLesson: "Lesson {n}",
    stRule: "Rule", stPractice: "Practice", stWords: "Words",
    crTitle: "Your {lv} course", crLessons: "{d} of {n} lessons done", crAll: "All {lv} topics", crTestT: "Final test of the level",
    crDoneLv: "Level complete! Ready for {lv}?", crAllDone: "You have finished the whole course. Amazing!", crGoNext: "Go to {lv}", crCont: "Continue the course",
    crOther: "Course level",
    misTitle: "My mistakes", misSub: "Every wrong answer lands here. Practise them until the notebook is empty.",
    misNone: "No mistakes here. When you answer something wrong, it will appear in this notebook.",
    misGo: "Practise {n} mistakes", misRule: "Repeat the rule", misBoxN: "{n} to fix", misBox0: "Nothing to fix",
    ruleBtn: "Repeat the rule", ruleClose: "Back to the exercise", misFixedNote: "Fixed — removed from your mistakes"
  });
  Object.assign(STR.ru, {
    navHome: "Главная", navMe: "Прогресс", navGrpLearn: "Учиться", navGrpSkills: "Навыки", navGrpMore: "Ещё",
    lnKicker: "Study with Amina · русский A1–C2",
    lnTitle: "Учите русский с Аминой",
    lnSub: "Понятный путь от первого слова до свободного русского: короткие правила, упражнения с проверкой, слова, чтение и аудирование — от настоящего преподавателя.",
    lnFind: "Узнать свой уровень", lnFindT: "тест на 5 минут", lnZero: "Начать с нуля", lnKnow: "Я знаю свой уровень:",
    lnHow: "Как устроен каждый урок",
    lnSteps: [["Правило", "Короткое объяснение с таблицами и примерами — без длинных лекций."],
              ["Практика", "20 упражнений с мгновенной проверкой и переводом на английский."],
              ["Слова", "Карточки возвращаются как раз тогда, когда вы начинаете их забывать."],
              ["Работа над ошибками", "Каждая ошибка попадает в тетрадь, чтобы её можно было повторить."]],
    lnInside: "Всё в одном месте",
    lnT: { theory: "Короткие правила с таблицами", practice: "{n} упражнений", cards: "{n} слов", reading: "{n} текстов с заданиями",
           listening: "{n} диалогов и историй", trainers: "Диктант, говорение, кроссворды", send: "Тексты и голос для преподавателя", culture: "Праздники, еда, традиции" },
    lnAboutT: "Привет, я Амина!",
    lnAbout: "Я преподаю русский язык и занимаюсь со студентами любого уровня — от первой буквы до свободной речи. Я сделала этот сайт, чтобы мои ученики могли заниматься между уроками. Теперь им можете пользоваться и вы.",
    lnGo: "Начать учиться", lnBottom: "Готовы? Чтобы узнать свой уровень, нужно 5 минут.",
    dbHi: "С возвращением", dbHiName: "С возвращением, {n}", dbFirst: "Начнём", dbStart: "Начать", dbCont: "Продолжить", dbNext: "Следующий шаг", dbLesson: "Урок {n}",
    stRule: "Правило", stPractice: "Практика", stWords: "Слова",
    crTitle: "Ваш курс {lv}", crLessons: "Пройдено уроков: {d} из {n}", crAll: "Все темы {lv}", crTestT: "Итоговый тест уровня",
    crDoneLv: "Уровень пройден! Переходим на {lv}?", crAllDone: "Вы прошли весь курс. Невероятно!", crGoNext: "Перейти на {lv}", crCont: "Продолжить курс",
    crOther: "Уровень курса",
    misTitle: "Мои ошибки", misSub: "Сюда попадает каждый неправильный ответ. Повторяйте, пока тетрадь не станет пустой.",
    misNone: "Ошибок нет. Когда вы ответите неправильно, задание появится в этой тетради.",
    misGo: "Повторить ошибки: {n}", misRule: "Повторить правило", misBoxN: "Исправить: {n}", misBox0: "Исправлять нечего",
    ruleBtn: "Повторить правило", ruleClose: "Вернуться к заданию", misFixedNote: "Исправлено — убрано из ошибок"
  });

  /* the course: every grammar topic of a level is a lesson (rule → practice → words), the level test closes it */
  function courseOf(lv) {
    var g = levelTopics(lv).filter(function (t) { return !isCaseSec(t); }), d = levelDecks(lv).filter(function (t) { return !isCaseSec(t); }), out = [];
    g.forEach(function (t, i) { out.push({ n: i + 1, t: t, decks: [] }); });
    d.forEach(function (dk, j) { var k = Math.min(g.length - 1, Math.floor(j * g.length / d.length)); if (out[k]) out[k].decks.push(dk); });
    return out;
  }
  function seenRule(id) { return !!Store.get("seen", {})[id]; }
  function markSeen(id) { var m = Store.get("seen", {}); if (!m[id]) { m[id] = Date.now(); Store.set("seen", m); } }
  function deckDone(dk) { return knownOf(dk).length >= Math.ceil(dk.items.length / 2) || best(dk.id) >= 60; }
  function stepsOf(ls) {
    var s = L(), t = ls.t, out = [];
    if (RWA.theory[t.id]) out.push({ label: s.stRule, href: "#/theory/" + t.id, done: seenRule(t.id) || best(t.id) >= 60 });
    out.push({ label: s.stPractice, href: "#/topic/" + t.id, done: best(t.id) >= 60 });
    ls.decks.forEach(function (dk) { out.push({ label: s.stWords + ": " + tr(dk.title), href: "#/cards/" + dk.id, done: deckDone(dk) }); });
    return out;
  }
  var TEST_PASS = 66;
  function testDone(lv) { return !(RWA.tests || {})[lv] || (Store.get("tests", {})[lv] || 0) >= TEST_PASS; }
  function nextStep(lv) {
    var c = courseOf(lv);
    for (var i = 0; i < c.length; i++) { var st = stepsOf(c[i]); for (var j = 0; j < st.length; j++) if (!st[j].done) return { ls: c[i], st: st[j], j: j }; }
    if (!testDone(lv)) return { test: true, st: { label: L().crTestT, href: "#/tests/" + lv } };
    return null;
  }
  function isStarted() {
    return !!(Store.get("started", false) || Store.get("placement", null) || Object.keys(state.progress).length || Object.keys(Store.get("known", {})).length || (ACC.on && ACC.user));
  }
  function startLevel(lv) { state.level = lv; Store.set("level", lv); Store.set("started", true); }

  function pathHTML(lv) {
    var s = L(), c = courseOf(lv), nx = nextStep(lv), doneN = 0, html = '<ol class="path">';
    c.forEach(function (ls) {
      var st = stepsOf(ls), all = st.every(function (x) { return x.done; }), cur = nx && nx.ls && nx.ls.t === ls.t;
      if (all) doneN++;
      html += '<li class="ls' + (all ? " done" : "") + (cur ? " cur" : "") + '"><div class="ls-dot">' + (all ? "✓" : ls.n) + '</div><div class="ls-body">' +
        '<a class="ls-title" href="' + (cur ? nx.st.href : st[0].href) + '"><span class="icon">' + ls.t.icon + '</span><b>' + esc(tr(ls.t.title)) + '</b></a><div class="ls-steps">' +
        st.map(function (x, xi) { return '<a class="stp' + (x.done ? " ok" : "") + (cur && xi === nx.j ? " now" : "") + '" href="' + x.href + '">' + (x.done ? "✓ " : "") + esc(x.label) + '</a>'; }).join("") + '</div></div></li>';
    });
    if ((RWA.tests || {})[lv]) {
      var tb = Store.get("tests", {})[lv] || 0, td = tb >= TEST_PASS;
      html += '<li class="ls test' + (td ? " done" : "") + (nx && nx.test ? " cur" : "") + '"><div class="ls-dot">' + (td ? "✓" : "★") + '</div><div class="ls-body">' +
        '<a class="ls-title" href="#/tests/' + lv + '"><b>' + esc(s.crTestT) + '</b></a><div class="ls-steps"><a class="stp' + (td ? " ok" : nx && nx.test ? " now" : "") + '" href="#/tests/' + lv + '">' + (tb ? tb + "%" : lv) + '</a></div></div></li>';
    }
    return { html: html + "</ol>", done: doneN, total: c.length };
  }

  function contCard(lv) {
    var s = L(), nx = nextStep(lv);
    if (nx) {
      var first = !nx.test && nx.ls.n === 1 && nx.j === 0;
      return '<a class="cont-card" href="' + nx.st.href + '"><div class="cont-ic"><span class="icon">' + (nx.ls ? nx.ls.t.icon : "🏆") + '</span></div><div class="cont-t">' +
        '<small>' + (first ? "" : esc(s.dbCont) + " · ") + lv + (nx.ls ? " · " + esc(s.dbLesson.replace("{n}", nx.ls.n)) : "") + '</small>' +
        '<b>' + esc(nx.ls ? tr(nx.ls.t.title) : s.crTestT) + '</b><span>' + esc(s.dbNext) + ": " + esc(nx.st.label) + '</span></div>' +
        '<span class="cont-go">' + esc(first ? s.dbStart : s.dbCont) + ' →</span></a>';
    }
    var nl = LEVELS[LEVELS.indexOf(lv) + 1];
    return '<div class="cont-card fin">' + avState("cheer", "cont-av") + '<div class="cont-t"><b>' + esc(nl ? s.crDoneLv.replace("{lv}", nl) : s.crAllDone) + '</b></div>' +
      (nl ? '<a class="cont-go" href="#/course/' + nl + '">' + esc(s.crGoNext.replace("{lv}", nl)) + ' →</a>' : "") + '</div>';
  }
  function misBox() {
    var s = L(), n = errsAll().length;
    return '<a class="mis-box' + (n ? " has" : "") + '" href="#/mistakes"><span class="mb-ic">' + ICON_SVG.note + '</span><div><b>' + esc(s.misTitle) + '</b><span>' + esc(n ? s.misBoxN.replace("{n}", n) : s.misBox0) + '</span></div></a>';
  }
  var ICON_SVG = {
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 2a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h13m0 2H6a1 1 0 0 0-1 1v11.17A3 3 0 0 1 6 16h13V4M6 18a1 1 0 0 0 0 2h13v-2H6Z"/></svg>',
    note: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6m4 18H6V4h7v5h5v11M8 12h8v2H8v-2m0 4h5v2H8v-2Z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17a2 2 0 0 1-2-2c0-1.11.89-2 2-2a2 2 0 0 1 2 2 2 2 0 0 1-2 2m6 3V10H6v10h12m0-12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10c0-1.11.89-2 2-2h1V6a5 5 0 0 1 5-5 5 5 0 0 1 5 5v2h1m-6-5a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3Z"/></svg>'
  };

  function renderDashboard() {
    var s = L(), lv = state.level, p = pathHTML(lv);
    setTimeout(function () { injectSchool(); checkBadges(true); }, 0);
    var fresh = !Object.keys(state.progress).length && !Object.keys(Store.get("seen", {})).length;
    var hi = fresh ? s.dbFirst + (state.name ? ", " + state.name : "") : state.name ? s.dbHiName.replace("{n}", state.name) : s.dbHi;
    var html = '<section class="hero dash-hero"><div class="dh-main"><div class="greet">' + esc(hi) + '!</div>' + contCard(lv) + '</div></section>' +
      accessBanner() + '<div class="home-extras">' + placementBanner() + '<div class="dash-row">' + goalBlock() + reviewBlock() + misBox() + '</div></div>' +
      '<div class="level-head course-head"><div><h2>' + esc(s.crTitle.replace("{lv}", lv)) + '</h2><p>' + esc(s.crLessons.replace("{d}", p.done).replace("{n}", p.total)) + '</p></div>' +
      '<a class="btn light small" href="#/practice/' + lv + '">' + esc(s.crAll.replace("{lv}", lv)) + ' →</a></div>' +
      '<div class="lv-chips" aria-label="' + esc(s.crOther) + '">' + LEVELS.map(function (l) {
        var c = pathHTML(l); return '<a class="lv-chip' + (l === lv ? " on" : "") + '" href="#/course/' + l + '"><b>' + l + '</b><i style="width:' + (c.total ? Math.round(c.done / c.total * 100) : 0) + '%"></i></a>';
      }).join("") + '</div>' +
      '<div class="bar course-bar"><i style="width:' + (p.total ? Math.round(p.done / p.total * 100) : 0) + '%"></i></div>' + p.html +
      '<div class="dash-bottom">' + wotdBlock() + bookBlock() + '</div>';
    h(html);
  }

  Object.assign(STR.en, {
    sgTitle: "Get a personal reply from Amina", sgText: "Write a text or record your voice — Amina reads it, listens and replies with corrections. Log in or start your free 7-day trial to send your work.", sgSignup: "I have an invite code",
    lnStats: [["topics"], ["exercises"], ["words"], ["texts & audio"]],
    lnTryK: "Try it now", lnTryT: "This is what practice feels like", lnTryS: "Pick an answer — you get the check, the rule and the translation at once.",
    lnTryNext: "Next question", lnTryEnd: "That's it! Ready for a whole course like this?",
    lnTry: [["Я живу в ___ . (Москва)", ["Москве", "Москва", "Москву"], "в + Prepositional case: Москва → в Москве.", "I live in Moscow."],
            ["У меня есть ___ . (брат)", ["брат", "брата", "брату"], "у меня есть + Nominative: the thing you have doesn't change.", "I have a brother."],
            ["Вчера она ___ книгу.", ["читала", "читал", "читает"], "Past tense agrees with gender: она → -ла.", "Yesterday she was reading a book."]],
    lnWhyK: "Why here", lnWhyT: "Not just another app",
    lnWhy: [["✉️", "A real teacher", "Send a text or a voice message — Amina reads it, listens and replies."],
            ["🧭", "Your own path", "No guessing what to do next: lesson by lesson, the site leads the way."],
            ["📝", "Mistakes become lessons", "Every wrong answer is saved, with the rule one click away."],
            ["🔁", "Words that stay", "Flashcards return exactly when you start to forget them."],
            ["🌐", "Explained in English", "Every answer comes with a short explanation and a translation."],
            ["📱", "Anywhere, any device", "Russian keyboard built in, works on your phone, and it's free."]],
    lnLvK: "Levels", lnLvT: "From the first letter to C2",
    lnLv: { A1: "Say hello, talk about yourself, numbers, present tense", A2: "City, shops, travel; past and future; the cases begin",
            B1: "Verb aspect, motion verbs, plans, feelings, opinions", B2: "Participles, news, society, arguing your point",
            C1: "Style and register, idioms, business and academic Russian", C2: "Fine nuance, paronyms, literary and official Russian" },
    lnLvGo: "Start {lv}", lnTopics: "{n} topics",
    lnEndT: "Your Russian starts with one small step", lnEndS: "Take the 5-minute test and get your personal course."
  });
  Object.assign(STR.ru, {
    sgTitle: "Получите личный ответ от Амины", sgText: "Напишите текст или запишите голос — Амина прочитает, послушает и ответит с исправлениями. Чтобы отправить работу, войдите или начните бесплатную пробную неделю.", sgSignup: "У меня есть код",
    lnStats: [["тем"], ["упражнений"], ["слов"], ["текстов и аудио"]],
    lnTryK: "Попробуйте", lnTryT: "Вот так выглядит практика", lnTryS: "Выберите ответ — сразу увидите проверку, правило и перевод.",
    lnTryNext: "Следующий вопрос", lnTryEnd: "Вот и всё! Готовы к целому курсу в таком формате?",
    lnTry: [["Я живу в ___ . (Москва)", ["Москве", "Москва", "Москву"], "в + предложный падеж: Москва → в Москве.", "I live in Moscow."],
            ["У меня есть ___ . (брат)", ["брат", "брата", "брату"], "у меня есть + именительный падеж: то, что у вас есть, не меняется.", "I have a brother."],
            ["Вчера она ___ книгу.", ["читала", "читал", "читает"], "Прошедшее время согласуется с родом: она → -ла.", "Yesterday she was reading a book."]],
    lnWhyK: "Почему здесь", lnWhyT: "Не просто ещё одно приложение",
    lnWhy: [["✉️", "Живой преподаватель", "Отправьте текст или голосовое — Амина прочитает, послушает и ответит."],
            ["🧭", "Ваш личный путь", "Не нужно гадать, что делать дальше: сайт ведёт вас урок за уроком."],
            ["📝", "Ошибки — это уроки", "Каждая ошибка сохраняется, а правило открывается в один клик."],
            ["🔁", "Слова запоминаются", "Карточки возвращаются как раз тогда, когда вы начинаете их забывать."],
            ["🌐", "Объяснения на английском", "К каждому ответу — короткое объяснение и перевод."],
            ["📱", "Где угодно", "Встроенная русская клавиатура, удобно с телефона, и это бесплатно."]],
    lnLvK: "Уровни", lnLvT: "От первой буквы до C2",
    lnLv: { A1: "Приветствия, рассказ о себе, числа, настоящее время", A2: "Город, магазины, поездки; прошедшее и будущее; падежи",
            B1: "Вид глагола, глаголы движения, планы, чувства, мнения", B2: "Причастия, новости, общество, аргументы",
            C1: "Стиль и регистр, идиомы, деловой и научный русский", C2: "Тонкие оттенки, паронимы, книжный и официальный стиль" },
    lnLvGo: "Начать {lv}", lnTopics: "Тем: {n}",
    lnEndT: "Ваш русский начинается с одного шага", lnEndS: "Пройдите тест за 5 минут и получите свой курс."
  });
  function renderLanding() {
    var s = L();
    var nEx = topics.reduce(function (n, t) { return n + (t.isCards ? 0 : t.items.length); }, 0);
    var nW = topics.reduce(function (n, t) { return n + (t.isCards ? t.items.length : 0); }, 0);
    var nums = [topics.filter(function (t) { return !t.isCards; }).length, nEx, nW, texts.length + listens.length];
    var html = '<section class="land-hero"><div class="lh-text"><span class="lh-kicker">' + esc(s.lnKicker) + '</span><h1>' + esc(s.lnTitle) + '</h1><p>' + esc(s.lnSub) + '</p>' +
      '<div class="lh-cta"><a class="btn coral big" href="#/placement">' + esc(s.lnFind) + ' <small>· ' + esc(s.lnFindT) + '</small></a><a class="btn white big" href="#/start/A1">' + esc(s.lnZero) + '</a></div>' +
      '<div class="lh-know"><span>' + esc(s.lnKnow) + '</span>' + LEVELS.map(function (lv) { return '<a href="#/start/' + lv + '">' + lv + '</a>'; }).join("") + '</div>' +
      (ACC.on ? '<p class="lh-free">✓ ' + esc(s.lnFreeNote) + '</p>' : "") + '</div>' +
      '<div class="lh-av">' + (window.RWA_AVATAR ? RWA_AVATAR({ mood: "happy" }) : "") + '</div>' +
      '<div class="lh-stats">' + nums.map(function (n, i) { return '<div><b>' + n.toLocaleString("en").replace(/,/g, " ") + '</b><span>' + esc(s.lnStats[i][0]) + '</span></div>'; }).join("") + '</div></section>';
    /* try it */
    html += '<section class="land-sec try"><div class="try-text"><span class="sec-k">' + esc(s.lnTryK) + '</span><h2>' + esc(s.lnTryT) + '</h2><p>' + esc(s.lnTryS) + '</p></div><div class="try-box" id="tryBox"></div></section>';
    /* why */
    html += '<section class="land-sec"><div class="sec-head"><span class="sec-k">' + esc(s.lnWhyK) + '</span><h2>' + esc(s.lnWhyT) + '</h2></div><div class="why">' + s.lnWhy.map(function (w) {
      return '<div class="why-c"><span class="icon">' + w[0] + '</span><b>' + esc(w[1]) + '</b><p>' + esc(w[2]) + '</p></div>';
    }).join("") + '</div></section>';
    /* levels */
    html += '<section class="land-sec"><div class="sec-head"><span class="sec-k">' + esc(s.lnLvK) + '</span><h2>' + esc(s.lnLvT) + '</h2></div><div class="lv-grid">' + LEVELS.map(function (lv, i) {
      return '<a class="lv-card" href="#/start/' + lv + '" style="--k:' + i + '"><div class="lv-top"><span class="lv-badge">' + lv + '</span><small>' + esc(tr(LEVEL_NAMES[lv])) + '</small></div><p>' + esc(s.lnLv[lv]) + '</p>' +
        '<div class="lv-foot"><span>' + esc(s.lnTopics.replace("{n}", levelTopics(lv).length)) + '</span><b>' + esc(s.lnLvGo.replace("{lv}", lv)) + ' →</b></div></a>';
    }).join("") + '</div></section>';
    /* about */
    html += '<section class="about"><div class="ab-av">' + (window.RWA_AVATAR ? RWA_AVATAR({ crop: "bust", mood: "happy" }) : "") + '</div><div><h2>' + esc(s.lnAboutT) + '</h2><p>' + esc(s.lnAbout) + '</p>' +
      (CFG.bookingUrl ? '<a class="btn coral" href="' + esc(CFG.bookingUrl) + '" target="_blank" rel="noopener">' + esc(s.bookBtn) + ' ↗</a>' : "") + '</div></section>';
    html += '<section class="land-end"><h2>' + esc(s.lnEndT) + '</h2><p>' + esc(s.lnEndS) + '</p><div class="btn-row center"><a class="btn coral big" href="#/placement">' + esc(s.lnFind) + '</a><a class="btn white big" href="#/start/A1">' + esc(s.lnZero) + '</a></div></section>';
    h(html);
    var k = 0, box = document.getElementById("tryBox");
    function draw() {
      if (k >= s.lnTry.length) {
        box.innerHTML = '<div class="try-end">' + avState("cheer", "try-av") + '<p>' + esc(s.lnTryEnd) + '</p><a class="btn coral" href="#/placement">' + esc(s.lnFind) + ' →</a></div>'; return;
      }
      var q = s.lnTry[k], opts = shuffle(q[1].slice());
      box.innerHTML = '<div class="try-top"><span>' + (k + 1) + " / " + s.lnTry.length + '</span><div class="bar"><i style="width:' + Math.round(k / s.lnTry.length * 100) + '%"></i></div></div>' +
        '<div class="question">' + withGap(q[0]) + '</div><div class="options">' + opts.map(function (o) { return '<button class="opt" data-v="' + esc(o) + '">' + esc(o) + '</button>'; }).join("") + '</div><div class="try-fb"></div>';
      box.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          if (box.querySelector(".opt[disabled]")) return;
          var ok = b.dataset.v === q[1][0];
          box.querySelectorAll(".opt").forEach(function (x) { x.disabled = true; if (x.dataset.v === q[1][0]) x.classList.add("ok"); });
          if (!ok) b.classList.add("bad");
          box.querySelector(".try-fb").innerHTML = '<div class="feedback ' + (ok ? "ok" : "bad") + '"><b>' + esc(ok ? pick(s.right) : s.wrong) + '</b><span class="expl">' + esc(q[2]) + '</span><span class="trans"><i>' + esc(q[3]) + '</i></span>' +
            '<button class="btn" id="tryNext">' + esc(s.lnTryNext) + ' →</button></div>';
          document.getElementById("tryNext").onclick = function () { k++; draw(); };
        };
      });
    }
    draw();
  }

  /* ---------- mistakes notebook ---------- */
  function errsAll() { return Store.get("errs", []); }
  function errAns(it) { return it.t === "order" ? it.s : it.t === "mc" ? it.o[0] : [].concat(it.a)[0]; }
  function errQ(it) { return it.t === "order" ? (it.tr || it.s) : it.q; }
  function errKey(it) { return String(errQ(it)) + "|" + String(errAns(it)); }
  function errAdd(topic, it) {
    if (!topic || topic.isCards || it.card || topic.id === "review") return;
    var a = errsAll(), k = errKey(it), e = a.filter(function (x) { return x.k === k; })[0];
    if (e) { e.n++; e.at = Date.now(); }
    else { var copy = {}; ["t", "q", "o", "a", "s", "alts", "tr", "e", "en"].forEach(function (f) { if (it[f] != null) copy[f] = it[f]; }); a.push({ k: k, id: topic.id, it: copy, n: 1, at: Date.now() }); }
    while (a.length > 300) a.shift();
    Store.set("errs", a);
  }
  function errFixed(it) {
    var a = errsAll(), k = errKey(it), b = a.filter(function (x) { return x.k !== k; });
    if (b.length !== a.length) { Store.set("errs", b); return true; }
    return false;
  }
  function startMistakes() {
    var a = errsAll().filter(function (e) { return byId[e.id]; }).sort(function (x, y) { return y.n - x.n || x.at - y.at; }).slice(0, 20);
    if (!a.length) return;
    startRun({ title: L().misTitle, topicId: null, mode: "errs", questions: shuffle(a.map(function (e) { return { item: e.it, topic: byId[e.id] }; })) });
  }
  function renderMistakes() {
    var s = L(), a = errsAll().filter(function (e) { return byId[e.id]; });
    var html = '<section class="hero hero-small hero-mis"><div><h1>' + esc(s.misTitle) + '</h1><p>' + esc(s.misSub) + '</p></div>' +
      (a.length ? '<button class="btn white" id="misGo">' + esc(s.misGo.replace("{n}", Math.min(20, a.length))) + ' →</button>' : "") + '</section>';
    if (!a.length) {
      html += '<div class="panel center">' + avState("happy", "res-av") + '<p class="muted">' + esc(s.misNone) + '</p><a class="btn" href="#/">' + esc(s.crCont) + ' →</a></div>';
      return h(html);
    }
    var groups = [], gi = {};
    a.slice().reverse().forEach(function (e) { if (!(e.id in gi)) { gi[e.id] = groups.length; groups.push({ t: byId[e.id], list: [] }); } groups[gi[e.id]].list.push(e); });
    groups.forEach(function (g) {
      html += '<div class="panel mis-grp"><div class="mis-h"><span class="icon">' + g.t.icon + '</span><div><b>' + esc(tr(g.t.title)) + '</b><small>' + g.t.level + '</small></div>' +
        (RWA.theory[g.t.id] ? '<button class="btn light small" data-rule="' + g.t.id + '">' + esc(s.misRule) + '</button>' : "") + '</div><ul class="mis-list">' +
        g.list.map(function (e) {
          return '<li><div>' + withGap(errQ(e.it)) + ' <span class="good">→ ' + esc(errAns(e.it)) + '</span>' + (e.n > 1 ? ' <span class="tag">×' + e.n + '</span>' : "") + '</div>' +
            '<button class="mis-x" data-del="' + esc(e.k) + '" aria-label="remove">×</button></li>';
        }).join("") + '</ul></div>';
    });
    h(html);
    document.getElementById("misGo").onclick = startMistakes;
    app.querySelectorAll("[data-del]").forEach(function (b) { b.onclick = function () { Store.set("errs", errsAll().filter(function (x) { return x.k !== b.dataset.del; })); renderMistakes(); }; });
  }
  /* the rule opens over the exercise, so the run is not lost */
  function showRule(t) {
    var s = L(), bg = document.createElement("div");
    bg.className = "modal-bg";
    bg.innerHTML = '<div class="modal rule-modal"><div class="rm-head"><span class="icon">' + t.icon + '</span><h2>' + esc(tr(t.title)) + '</h2><button class="nav-close" data-x aria-label="close">×</button></div>' +
      '<article class="th">' + '<div class="box short"><span>✨</span><div><b>' + esc(s.inShort) + ':</b> ' + esc(tr(t.tip)) + '</div></div>' + (RWA.theory[t.id] || "") + '</article>' +
      '<div class="btn-row center"><button class="btn" data-x>' + esc(s.ruleClose) + '</button></div></div>';
    document.body.appendChild(bg);
    var close = function () { bg.remove(); document.removeEventListener("keydown", esc1); };
    var esc1 = function (e) { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", esc1);
    bg.querySelectorAll("[data-x]").forEach(function (b) { b.onclick = close; });
    bg.addEventListener("click", function (e) { if (e.target === bg) close(); });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-rule]"); if (!b || !byId[b.dataset.rule]) return;
    showRule(byId[b.dataset.rule]);
  });

  /* ---------- access: guests get the first lessons, sign-up gives a 7-day trial, invited students get everything ---------- */
  Object.assign(STR.en, {
    pwK: "Full course", pwT: "This part is in the full course", pwS: "Create a free account and get 7 days of full access — every level, every section. No card needed.",
    pwPerks: ["All lessons A1–C2: rules, practice and words", "Reading, listening, trainers and level tests", "Send writing and voice to Amina for a personal reply", "Your progress saved on every device"],
    pwTry: "Try free for 7 days", pwNote: "The first 3 lessons of every level stay free without an account.", pwBack: "Back to my course",
    pwExpK: "Free week is over", pwExpT: "Your free week has ended", pwExpS: "I hope you enjoyed it! The first 3 lessons of every level stay open. To keep the full course, press the button — I'll get your request and contact you.",
    pwContact: "I want to continue", pwReqSent: "Request sent! Amina will contact you at the email you signed up with.", tpReq: "Asks to continue", tpReqN: "Requests to continue: {n}", pwExpNote: "Your progress is saved and will be waiting for you.",
    abGuestT: "You're using the free version", abGuestS: "First 3 lessons of every level. Get 7 days of everything for free.",
    abTrialT: "Free trial · days left: {n}", abTrialS: "Everything is open. Make the most of it!",
    abExpT: "Your free week has ended", abExpS: "The first 3 lessons of every level are still open.",
    lnFreeNote: "First lessons free · 7-day full trial · no card",
    onGoalQ: "Why are you learning Russian?", onSrcQ: "How did you hear about this site?", onMinQ: "How much time a day do you want to practise?", onLvQ: "What's your level?",
    onGoal: [["travel", "Travel", "✈️"], ["work", "Work", "💼"], ["family", "Family & friends", "❤️"], ["study", "Study", "🎓"], ["culture", "Culture & fun", "🎭"], ["other", "Something else", "✨"]],
    onSrc: [["tiktok", "TikTok", "📱"], ["instagram", "Instagram", "📷"], ["youtube", "YouTube", "📺"], ["google", "Google search", "🔍"], ["friend", "A friend", "🤝"], ["preply", "Preply", "🧑‍🎓"], ["other", "Other", "✨"]],
    onMin: [["5", "5 min · casual", "☕"], ["10", "10 min · regular", "⏰"], ["20", "20 min · serious", "🔥"], ["30", "30+ min · intense", "🚀"]],
    onLvTest: "I'm not sure — I'll take the 5-minute test", onLvZero: "Complete beginner",
    suT: "Create your free account", suS: "7 days of full access, no card needed. Have a code from your teacher? You get full access right away.",
    suNews: "Send me Russian tips and news by email (optional)", suAgree: "By creating an account you agree to the", suPrivacy: "Privacy Policy", suCode: "I have an invite code from my teacher",
    prTitle: "Privacy Policy", tpAccFull: "Full access", tpAccTrial: "Trial until {d}", tpAccExp: "Trial ended", tpGiveFull: "Give full access", tpGiveTrial: "+7 days trial",
    tpSrcTitle: "Where students come from", tpGoalTitle: "Why they learn", tpNewsOk: "agreed to emails"
  });
  Object.assign(STR.ru, {
    pwK: "Полный курс", pwT: "Эта часть — в полном курсе", pwS: "Создайте бесплатный аккаунт и получите 7 дней полного доступа: все уровни и все разделы. Карта не нужна.",
    pwPerks: ["Все уроки A1–C2: правила, практика и слова", "Чтение, аудирование, тренажёры и тесты уровня", "Письменные и голосовые работы Амине с личным ответом", "Прогресс сохраняется на всех устройствах"],
    pwTry: "7 дней бесплатно", pwNote: "Первые 3 урока каждого уровня остаются бесплатными и без аккаунта.", pwBack: "Вернуться к курсу",
    pwExpK: "Бесплатная неделя закончилась", pwExpT: "Ваша бесплатная неделя закончилась", pwExpS: "Надеюсь, вам понравилось! Первые 3 урока каждого уровня остаются открытыми. Чтобы продолжить полный курс, нажмите кнопку — я получу заявку и свяжусь с вами.",
    pwContact: "Хочу продолжить", pwReqSent: "Заявка отправлена! Амина свяжется с вами по email, который вы указали при регистрации.", tpReq: "Просит продолжить", tpReqN: "Заявок на продолжение: {n}", pwExpNote: "Ваш прогресс сохранён и будет вас ждать.",
    abGuestT: "Вы пользуетесь бесплатной версией", abGuestS: "Первые 3 урока каждого уровня. Получите всё на 7 дней бесплатно.",
    abTrialT: "Пробный период · осталось дней: {n}", abTrialS: "Всё открыто. Используйте по максимуму!",
    abExpT: "Ваша бесплатная неделя закончилась", abExpS: "Первые 3 урока каждого уровня всё ещё открыты.",
    lnFreeNote: "Первые уроки бесплатно · 7 дней полного доступа · без карты",
    onGoalQ: "Зачем вы учите русский?", onSrcQ: "Откуда вы узнали о сайте?", onMinQ: "Сколько времени в день хотите заниматься?", onLvQ: "Какой у вас уровень?",
    onGoal: [["travel", "Путешествия", "✈️"], ["work", "Работа", "💼"], ["family", "Семья и друзья", "❤️"], ["study", "Учёба", "🎓"], ["culture", "Культура и для себя", "🎭"], ["other", "Другое", "✨"]],
    onSrc: [["tiktok", "TikTok", "📱"], ["instagram", "Instagram", "📷"], ["youtube", "YouTube", "📺"], ["google", "Поиск Google", "🔍"], ["friend", "От друга", "🤝"], ["preply", "Preply", "🧑‍🎓"], ["other", "Другое", "✨"]],
    onMin: [["5", "5 мин · спокойно", "☕"], ["10", "10 мин · регулярно", "⏰"], ["20", "20 мин · серьёзно", "🔥"], ["30", "30+ мин · интенсивно", "🚀"]],
    onLvTest: "Не уверен(а) — пройду тест за 5 минут", onLvZero: "Совсем с нуля",
    suT: "Создайте бесплатный аккаунт", suS: "7 дней полного доступа, карта не нужна. Есть код от преподавателя? Тогда полный доступ сразу.",
    suNews: "Присылать мне советы по русскому и новости на почту (по желанию)", suAgree: "Создавая аккаунт, вы соглашаетесь с", suPrivacy: "Политикой конфиденциальности", suCode: "У меня есть код от преподавателя",
    prTitle: "Политика конфиденциальности", tpAccFull: "Полный доступ", tpAccTrial: "Пробный до {d}", tpAccExp: "Пробный закончился", tpGiveFull: "Дать полный доступ", tpGiveTrial: "+7 дней пробного",
    tpSrcTitle: "Откуда приходят ученики", tpGoalTitle: "Зачем учат", tpNewsOk: "согласились на письма"
  });

  Object.assign(STR.en, {
    gtK: "Free account", gtT: "Nice work! Create a free account to keep going",
    gtS: "You've tried a few lessons. With a free account you can open every rule and exercise — and your progress is saved.",
    gtPerks: ["All lessons A1–C2: rules, practice and words", "Reading, listening, trainers and level tests", "Your mistakes notebook and progress on every device", "It takes 1 minute, no card needed"],
    gtBtn: "Create a free account", gtNote: "Already have an account? Log in and continue where you stopped.", gtBack: "Back",
    abFreeT: "Learning as a guest", abFreeS: "Create a free account to open everything and keep your progress.", abGateT: "Your free guest lessons are used up"
  });
  Object.assign(STR.ru, {
    gtK: "Бесплатный аккаунт", gtT: "Отлично! Создайте бесплатный аккаунт, чтобы продолжить",
    gtS: "Вы уже попробовали несколько уроков. С бесплатным аккаунтом открыты все правила и упражнения, а прогресс сохраняется.",
    gtPerks: ["Все уроки A1–C2: правила, практика и слова", "Чтение, аудирование, тренажёры и тесты уровня", "Тетрадь ошибок и прогресс на любом устройстве", "Это займёт 1 минуту, карта не нужна"],
    gtBtn: "Создать бесплатный аккаунт", gtNote: "Уже есть аккаунт? Войдите и продолжите с того же места.", gtBack: "Назад",
    abFreeT: "Вы учитесь как гость", abFreeS: "Создайте бесплатный аккаунт, чтобы открыть всё и сохранить прогресс.", abGateT: "Бесплатные гостевые уроки закончились"
  });
  if (!CFG.paywall) {   /* while there is no subscription: no talk of trials */
    Object.assign(STR.en, { sgText: "Write a text or record your voice — Amina reads it, listens and replies with corrections. Log in or create a free account to send your work." });
    Object.assign(STR.ru, { sgText: "Напишите текст или запишите голос — Амина прочитает, послушает и ответит с исправлениями. Чтобы отправить работу, войдите или создайте бесплатный аккаунт." });
    Object.assign(STR.en, { suS: "Everything is free: all levels and sections, progress on every device. Have a code from your teacher? Enter it below.", lnFreeNote: "Free · no card · progress saved in your account", pwTry: "Create a free account" });
    Object.assign(STR.ru, { suS: "Всё бесплатно: все уровни и разделы, прогресс на любом устройстве. Есть код от преподавателя? Введите его ниже.", lnFreeNote: "Бесплатно · без карты · прогресс сохраняется в аккаунте", pwTry: "Создать бесплатный аккаунт" });
  }

  var FREE_LESSONS = 3, FREE_IDS = null;
  function freeIds() {
    if (FREE_IDS) return FREE_IDS;
    FREE_IDS = {};
    LEVELS.forEach(function (lv) { courseOf(lv).slice(0, FREE_LESSONS).forEach(function (ls) { FREE_IDS[ls.t.id] = 1; ls.decks.forEach(function (d) { FREE_IDS[d.id] = 1; }); }); });
    return FREE_IDS;
  }
  /* guests may open GUEST_FREE.theory rules and finish GUEST_FREE.practice exercises; then a free account is needed */
  var GUEST_FREE = Object.assign({ theory: 2, practice: 2 }, CFG.guestFree || {});
  function guestUsed() {
    function n(k) { return Object.keys(Store.get(k, {})).length; }
    return { theory: n("seen"), practice: Object.keys(state.progress).length + n("reading") + n("listening") + n("tests") + Store.get("trainerRounds", 0) };
  }
  function guestOver() { var u = guestUsed(); return u.theory >= GUEST_FREE.theory || u.practice >= GUEST_FREE.practice; }
  function guestTouched(p) {
    var a = p[0], id = p[1];
    if (a === "theory") return !!Store.get("seen", {})[id];
    if (a === "topic" || a === "print") return state.progress[id] != null || !!Store.get("seen", {})[id];
    if (a === "reading") return Store.get("reading", {})[id] != null;
    if (a === "listening") return Store.get("listening", {})[id] != null;
    if (a === "tests") return Store.get("tests", {})[id] != null;
    return false;
  }
  function accessLevel() {
    if (!ACC.on) return "full";
    if (!ACC.user) return "guest";
    if (isTeacher() || !CFG.paywall) return "full";   /* no subscription yet: every account gets everything */
    var p = ACC.profile || {};
    if (p.access === "full") return "full";
    if (p.trial_ends && new Date(p.trial_ends).getTime() > Date.now()) return "trial";
    return "expired";
  }
  function hasFull() { var a = accessLevel(); return a === "full" || a === "trial"; }
  function lockedRoute(p) {
    if (hasFull()) return false;
    var a = p[0], id = p[1];
    if (accessLevel() === "guest") {
      if (!guestOver() || guestTouched(p)) return false;
      if (a === "topic" || a === "theory" || a === "print") return !!byId[id];
      if (a === "cards") return id === "mix" || !!byId[id];
      if (a === "reading") return !!textById[id];
      if (a === "listening") return !!listenById[id];
      if (a === "trainers" || a === "tests") return !!id;
      return false;
    }
    if (a === "topic" || a === "theory" || a === "print") return !!byId[id] && !freeIds()[id];
    if (a === "cards") { if (id === "mix") return true; return !!byId[id] && !freeIds()[id]; }
    if (a === "cases" || a === "trainers" || a === "tests") return true;
    if (a === "reading" && textById[id]) return sectionItems("reading", textById[id].level)[0] !== textById[id];
    if (a === "listening" && listenById[id]) return sectionItems("listening", listenById[id].level)[0] !== listenById[id];
    if (a === "send" && ACC.user) return true;
    return false;
  }
  /* small lock on links that lead to the full course */
  function markLocks(root) {
    if (!root || hasFull()) return;
    root.querySelectorAll('a[href^="#/"]').forEach(function (a) {
      var p = a.getAttribute("href").replace(/^#\/?/, "").split("/");
      if (!lockedRoute(p)) return;
      a.classList.add("paid");
      if (a.classList.contains("card") && !a.querySelector(".lk-badge")) a.insertAdjacentHTML("beforeend", '<span class="lk-badge">' + ICON_SVG.lock + '</span>');
    });
  }
  function renderPaywall() {
    var s = L(), exp = accessLevel() === "expired";
    setBuddy(false);
    if (accessLevel() === "guest") { if (!/^#\/(premium|join|login|signup)/.test(location.hash)) Store.set("afterAuth", location.hash); return renderGate(); }
    h('<div class="paywall">' + avState(exp ? "think" : "happy", "pw-av") + '<span class="sec-k">' + esc(exp ? s.pwExpK : s.pwK) + '</span><h1>' + esc(exp ? s.pwExpT : s.pwT) + '</h1>' +
      '<p class="pw-sub">' + esc(exp ? s.pwExpS : s.pwS) + '</p><ul class="pw-perks">' + s.pwPerks.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") + '</ul><div class="btn-row center">' +
      (exp ? '<button class="btn coral big" id="pwReq">' + esc(s.pwContact) + '</button>' + (CFG.bookingUrl ? '<a class="btn light big" href="' + esc(CFG.bookingUrl) + '" target="_blank" rel="noopener">' + esc(s.bookBtn) + ' ↗</a>' : "")
           : '<a class="btn coral big" href="#/join">' + esc(s.pwTry) + '</a><a class="btn light big" href="#/login">' + esc(s.aLogin) + '</a>') +
      '</div><p class="muted small" id="pwNote">' + esc(exp ? s.pwExpNote : s.pwNote) + '</p><a class="back" href="#/">← ' + esc(s.pwBack) + '</a></div>');
    var rb = document.getElementById("pwReq"); if (!rb) return;
    function sent() { rb.disabled = true; rb.textContent = "✓ " + s.pwContact; var n = document.getElementById("pwNote"); n.textContent = s.pwReqSent; n.className = "pw-sent"; }
    ACC.sb.from("access_requests").select("student_id").eq("student_id", ACC.user.id).maybeSingle().then(function (r) { if (r && r.data) sent(); });
    rb.onclick = function () {
      rb.disabled = true;
      ACC.sb.from("access_requests").insert({ student_id: ACC.user.id }).then(function (r) {
        if (r.error && !/duplicate|unique/i.test(r.error.message || "")) { rb.disabled = false; return alert(authError(r.error)); }
        sent();
      });
    };
  }
  function renderGate() {
    var s = L(), u = guestUsed();
    h('<div class="paywall gate">' + avState("cheer", "pw-av") + '<span class="sec-k">' + esc(s.gtK) + '</span><h1>' + esc(s.gtT) + '</h1>' +
      '<p class="pw-sub">' + esc(s.gtS) + '</p><ul class="pw-perks">' + s.gtPerks.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") + '</ul>' +
      '<div class="btn-row center"><a class="btn coral big" href="#/join">' + esc(s.gtBtn) + '</a><a class="btn light big" href="#/login">' + esc(s.aLogin) + '</a></div>' +
      '<p class="muted small">' + esc(s.gtNote) + '</p><a class="back" href="javascript:history.back()">← ' + esc(s.gtBack) + '</a></div>');
  }
  function accessBanner() {
    var s = L(), a = accessLevel();
    if (a === "guest" && !CFG.paywall) {
      var u = guestUsed(), left = Math.max(0, GUEST_FREE.theory - u.theory) + Math.max(0, GUEST_FREE.practice - u.practice);
      return '<a class="acc-banner" href="#/join"><div><b>' + esc(guestOver() ? s.abGateT : s.abFreeT) + '</b><span>' + esc(s.abFreeS) + '</span></div><i>' + esc(s.gtBtn) + ' →</i></a>';
    }
    if (a === "guest") return '<a class="acc-banner" href="#/join"><div><b>' + esc(s.abGuestT) + '</b><span>' + esc(s.abGuestS) + '</span></div><i>' + esc(s.pwTry) + ' →</i></a>';
    if (a === "trial") {
      var d = Math.max(1, Math.ceil((new Date(ACC.profile.trial_ends).getTime() - Date.now()) / 864e5));
      return '<div class="acc-banner trial"><div><b>' + esc(s.abTrialT.replace("{n}", d)) + '</b><span>' + esc(s.abTrialS) + '</span></div></div>';
    }
    if (a === "expired") return '<a class="acc-banner exp" href="#/premium"><div><b>' + esc(s.abExpT) + '</b><span>' + esc(s.abExpS) + '</span></div><i>' + esc(s.pwContact) + ' →</i></a>';
    return "";
  }

  /* ---------- first visit: a few questions, then the account ---------- */
  var ONB = null;
  function renderJoin() {
    if (!ACC.on || ACC.user) { location.replace("#/"); return; }
    ONB = ONB || Object.assign({ step: 0 }, Store.get("onb", {}));
    drawJoin();
  }
  function drawJoin() {
    setBuddy(false);
    var s = L(), st = ONB.step;
    if (st >= 4) return renderAuth("signup");
    var Q = [["goal", s.onGoalQ, s.onGoal], ["source", s.onSrcQ, s.onSrc], ["minutes", s.onMinQ, s.onMin], ["level", s.onLvQ, null]][st];
    var opts = Q[2] ? Q[2].map(function (o) { return '<button class="onb-opt' + (ONB[Q[0]] === o[0] ? " on" : "") + '" data-v="' + o[0] + '"><span class="icon">' + o[2] + '</span><b>' + esc(o[1]) + '</b></button>'; }).join("")
      : LEVELS.map(function (lv) { return '<button class="onb-opt lv' + (ONB.level === lv ? " on" : "") + '" data-v="' + lv + '"><span class="lv-b">' + lv + '</span><b>' + esc(lv === "A1" ? s.onLvZero : tr(LEVEL_NAMES[lv])) + '</b></button>'; }).join("") +
        '<button class="onb-opt wide' + (ONB.level === "test" ? " on" : "") + '" data-v="test"><span class="icon">🧭</span><b>' + esc(s.onLvTest) + '</b></button>';
    h('<div class="onb"><div class="onb-top">' + (st ? '<button class="onb-back" id="onbBack" aria-label="back">←</button>' : '<a class="onb-back" href="#/" aria-label="back">←</a>') +
      '<div class="bar"><i style="width:' + Math.round((st + 1) / 5 * 100) + '%"></i></div><span>' + (st + 1) + ' / 5</span></div>' +
      '<div class="onb-q">' + avState("happy", "onb-av") + '<h1>' + esc(Q[1]) + '</h1></div><div class="onb-opts' + (Q[2] ? "" : " lv-pick") + '">' + opts + '</div></div>');
    app.querySelectorAll(".onb-opt").forEach(function (b) {
      b.onclick = function () {
        var v = b.dataset.v; ONB[Q[0]] = v;
        if (Q[0] === "minutes") Store.set("goal", { "5": 20, "10": 50, "20": 100, "30": 150 }[v] || 50);
        if (Q[0] === "level" && LEVELS.indexOf(v) > -1) startLevel(v);
        Store.set("onb", { goal: ONB.goal, source: ONB.source, minutes: ONB.minutes, level: ONB.level });
        ONB.step++; drawJoin();
      };
    });
    var bk = document.getElementById("onbBack"); if (bk) bk.onclick = function () { ONB.step--; drawJoin(); };
  }

  /* ---------- privacy policy (plain language) ---------- */
  function renderPrivacy() {
    var ru = state.lang === "ru", s = L();
    var P = ru ? [
      ["Что мы собираем", "Имя, email и пароль (пароль хранится в зашифрованном виде), ответы на вопросы при регистрации (зачем вы учите русский, откуда узнали о сайте, сколько времени готовы заниматься, уровень), ваш прогресс на сайте, а также тексты и голосовые записи, которые вы сами отправляете преподавателю."],
      ["Зачем", "Чтобы сохранять ваш прогресс, открывать доступ к курсу, отвечать на ваши работы и улучшать сайт. Письма с советами и новостями мы присылаем, только если вы сами отметили согласие."],
      ["Где хранится", "Данные хранятся у сервиса Supabase. Мы не продаём и не передаём ваши данные третьим лицам для рекламы."],
      ["Ваши права", "Вы можете попросить показать, исправить или удалить ваши данные и аккаунт, а также в любой момент отказаться от писем — просто напишите нам."],
      ["Контакты", "Study with Amina — Амина Файзова. Связаться можно через ваш аккаунт на сайте (раздел «Письмо и речь») или на уроке."]
    ] : [
      ["What we collect", "Your name, email and password (the password is stored encrypted), your answers when you sign up (why you learn Russian, how you found the site, how much time you want to practise, your level), your progress on the site, and the texts and voice recordings you choose to send to the teacher."],
      ["Why", "To save your progress, give you access to the course, reply to your work and improve the site. We only send tips and news by email if you ticked the box to agree."],
      ["Where it is stored", "Your data is stored with Supabase. We never sell your data or share it with third parties for advertising."],
      ["Your rights", "You can ask us to show, correct or delete your data and your account, and you can stop the emails at any time — just write to us."],
      ["Contact", "Study with Amina — Amina Faizova. You can reach us through your account on the site (Write & Speak) or during a lesson."]
    ];
    h('<article class="panel th privacy"><h1>' + esc(s.prTitle) + '</h1>' + P.map(function (x) { return '<h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p>'; }).join("") +
      '<p class="muted small">' + (ru ? "Обновлено: декабрь 2026" : "Updated: December 2026") + '</p></article>');
  }

  /* ---------- teacher: where students come from ---------- */
  function tpSourceStats(students) {
    var s = L(), src = {}, goal = {}, news = 0, n = 0;
    students.forEach(function (st) {
      var i = st.signup_info || {}; if (!Object.keys(i).length) return; n++;
      if (i.source) src[i.source] = (src[i.source] || 0) + 1;
      if (i.goal) goal[i.goal] = (goal[i.goal] || 0) + 1;
      if (st.news_ok) news++;
    });
    if (!n) return "";
    function bars(m, list) {
      var names = {}; list.forEach(function (o) { names[o[0]] = o[1]; });
      return Object.keys(m).sort(function (a, b) { return m[b] - m[a]; }).map(function (k) {
        return '<div class="src-row"><span>' + esc(names[k] || k) + '</span><div class="bar"><i style="width:' + Math.round(m[k] / n * 100) + '%"></i></div><b>' + m[k] + '</b></div>';
      }).join("");
    }
    return '<div class="tp-src"><div><h3>' + esc(s.tpSrcTitle) + '</h3>' + bars(src, s.onSrc) + '</div><div><h3>' + esc(s.tpGoalTitle) + '</h3>' + bars(goal, s.onGoal) +
      '<p class="muted small">' + news + " / " + n + " " + esc(s.tpNewsOk) + '</p></div></div>';
  }
  function tpAccessTag(st) {
    var s = L();
    if (st.access === "full") return '<span class="tag ok">' + esc(s.tpAccFull) + '</span>';
    var live = st.trial_ends && new Date(st.trial_ends).getTime() > Date.now();
    return '<span class="tag ' + (live ? "trial" : "late") + '">' + esc(live ? s.tpAccTrial.replace("{d}", fmtDate(st.trial_ends)) : s.tpAccExp) + '</span>';
  }

  function renderPractice() {
    var s = L();
    var totalEx = topics.reduce(function (n, t) { return n + t.items.length; }, 0);
    var doneCount = topics.filter(function (t) { return best(t.id) >= 80; }).length;
    var nErr = errsAll().length;
    var html = '<section class="hero hero-practice"><div>' +
      '<h1>' + esc(s.navPractice) + '</h1><p>' + esc(s.heroSub) + '</p></div>' +
      '<div class="stats"><div class="stat"><b>' + topics.length + '</b><span>' + esc(s.topics) + '</span></div>' +
      '<div class="stat"><b>' + totalEx + '</b><span>' + esc(s.exercises) + '</span></div>' +
      '<div class="stat"><b>' + doneCount + '</b><span>' + esc(s.done) + '</span></div></div></section>';

    html += '<h2 class="section-title">' + esc(s.chooseLevel) + '</h2><div class="levels">';
    LEVELS.forEach(function (lv) {
      html += '<button class="level-btn' + (lv === state.level ? " on" : "") + '" data-level="' + lv + '"><b>' + lv + '</b><span>' +
        esc(tr(LEVEL_NAMES[lv])) + '</span><div class="mini"><i style="width:' + levelPct(lv) + '%"></i></div></button>';
    });
    html += "</div>";

    var lt = levelTopics(state.level);
    html += '<div class="level-head"><div><h2>' + state.level + " · " + esc(tr(LEVEL_NAMES[state.level])) + '</h2><p>' + lt.length + " " + esc(s.topics) +
      '</p></div><div class="btn-row">' + (nErr ? '<a class="btn ghost" href="#/mistakes">' + esc(s.misTitle) + " · " + nErr + '</a>' : "") + (canBook() ? '<a class="btn ghost" href="#/book/' + state.level + '">📥 ' + esc(s.lvlBookBtn) + '</a>' : "") + '<button class="btn light" id="mixedBtn">🎲 ' + esc(s.mixed) + '</button></div></div><div class="grid">';
    lt.forEach(function (t) {
      var b = best(t.id);
      var col = colorOf(t);
      html += '<a class="card' + (col ? " case-card c-" + col : "") + '" href="#/topic/' + t.id + '"><div class="icon">' + t.icon + '</div><h3>' + esc(tr(t.title)) + '</h3>' +
        '<div class="meta"><span class="tag">' + (t.isCards ? "🃏 " + t.items.length + " " + esc(s.cards) : "✏️ " + t.items.length + " " + esc(s.ex)) + '</span>' +
        (col ? '<span class="tag case-tag">🎨 ' + esc(s.caseBadge) + '</span>' : "") + '</div>' +
        '<div class="bar"><i style="width:' + b + '%"></i></div>' + (b ? '<div class="best">' + esc(s.best) + ": " + b + "%" + '</div>' : "") + '</a>';
    });
    html += "</div>";
    h(html);

    app.querySelectorAll(".level-btn").forEach(function (b) {
      b.onclick = function () { location.hash = "#/practice/" + b.dataset.level; };
    });
    document.getElementById("mixedBtn").onclick = function () {
      if (!hasFull()) { location.hash = "#/premium"; return; }
      var pool = [];
      lt.forEach(function (t) { pool = pool.concat(t.isCards ? cardQuestions(t) : t.items.map(function (i) { return { item: i, topic: t }; })); });
      startRun({ title: s.mixed + " · " + state.level, topicId: null, questions: shuffle(pool).slice(0, 20) });
    };
  }

  /* ---------- topic page ---------- */
  function renderTopic(t) {
    var s = L(), b = best(t.id);
    var col = colorOf(t), cs = isCaseSec(t);
    var html = '<a class="back" href="' + (cs ? "#/cases" : "#/practice/" + t.level) + '">← ' + esc(cs ? s.allCases : s.back) + '</a><div class="panel' + (col ? " case-frame c-" + col : "") + '">' +
      '<div class="topic-head"><div class="icon">' + t.icon + '</div><div><span class="tag">' + (cs ? "🎨 " + esc(s.navCases) : t.level) + '</span><h1>' + esc(tr(t.title)) + '</h1></div></div>' +
      '<div class="tip"><b>💡 ' + esc(s.tip) + ':</b> ' + esc(tr(t.tip)) + '</div>' +
      '<p class="muted">' + t.items.length + " " + esc(t.isCards ? s.cards : s.ex) + (b ? " · " + esc(s.best) + ": " + b + "%" : "") + '</p>';
    var rec = daySet(t), doneToday = rec.done && rec.date === today();
    html += '<div class="day-box' + (doneToday ? " done" : "") + '"><span class="day-badge">📅 ' + esc(s.day) + " " + rec.n + '</span><span>' +
      esc(doneToday ? s.doneToday : s.todaySet + " · " + s.newEveryDay) + '</span></div><div class="btn-row">';
    if (t.isCards) {
      html += '<button class="btn" id="flashBtn">🃏 ' + esc(s.flash) + '</button><button class="btn light" id="startBtn">✏️ ' + esc(s.cardQuiz) + '</button>';
    } else {
      html += '<button class="btn" id="startBtn">' + (doneToday ? "↻ " + esc(s.repeatToday) : "▶ " + esc(s.start)) + '</button>';
    }
    html += '<a class="btn ghost" href="#/theory/' + t.id + '">📖 ' + esc(s.readTheory) + '</a>';
    html += "</div></div>";
    h(html);
    document.getElementById("startBtn").onclick = function () {
      var qs = t.isCards ? cardQuestions(t) : RWA.buildSet(t, rec.n).map(function (i) { return { item: i, topic: t }; });
      startRun({ title: tr(t.title), topicId: t.id, setN: rec.n, questions: t.isCards || rec.n === 1 ? shuffle(qs) : qs });
    };
    var fb = document.getElementById("flashBtn");
    if (fb) fb.onclick = function () { startFlash(t); };
  }

  /* ---------- theory ---------- */
  function levelTabs(base) {
    var html = '<div class="levels">';
    LEVELS.forEach(function (lv) {
      html += '<a class="level-btn' + (lv === state.level ? " on" : "") + '" href="' + base + lv + '"><b>' + lv + '</b><span>' + esc(tr(LEVEL_NAMES[lv])) + '</span></a>';
    });
    return html + "</div>";
  }

  function renderTheoryHome() {
    var s = L();
    var html = '<section class="hero hero-small"><div><h1>📖 ' + esc(s.theoryTitle) + '</h1><p>' + esc(s.theorySub) + '</p></div></section>' +
      '<h2 class="section-title">' + esc(s.chooseLevel) + '</h2>' + levelTabs("#/theory/level/");
    var lt = topics.filter(function (t) { return t.level === state.level && (!t.isCards || RWA.theory[t.id]); });
    html += '<div class="level-head"><div><h2>' + state.level + " · " + esc(tr(LEVEL_NAMES[state.level])) + '</h2><p>' + lt.length + " " + esc(s.topics) + '</p></div>' + (canBook() ? '<a class="btn light" href="#/book/' + state.level + '">📥 ' + esc(s.lvlBookBtn) + '</a>' : "") + '</div><div class="grid">';
    lt.forEach(function (t) {
      var col = colorOf(t);
      html += '<a class="card' + (col ? " case-card c-" + col : "") + '" href="#/theory/' + t.id + '"><div class="icon">' + t.icon + '</div><h3>' + esc(tr(t.title)) + '</h3>' +
        '<div class="meta"><span class="tag">' + (t.isCards ? "🗂 " + esc(s.words) : "📖 " + esc(s.navTheory)) + '</span>' +
        (col ? '<span class="tag case-tag">🎨 ' + esc(s.caseBadge) + '</span>' : "") + '</div></a>';
    });
    h(html + "</div>");
  }

  function renderTheory(t) {
    var s = L(); markSeen(t.id);
    var col = colorOf(t), cs = isCaseSec(t);
    var html = '<a class="back" href="' + (cs ? "#/cases" : "#/theory/level/" + t.level) + '">← ' + esc(cs ? s.allCases : s.allTheory) + '</a><article class="panel th' + (col ? " case-frame c-" + col : "") + '">' +
      '<div class="topic-head"><div class="icon">' + t.icon + '</div><div><span class="tag">' + (cs ? "🎨 " + esc(s.navCases) : t.level) + '</span><h1>' + esc(tr(t.title)) + '</h1></div></div>' +
      '<div class="box short"><span>✨</span><div><b>' + esc(s.inShort) + ':</b> ' + esc(tr(t.tip)) + '</div></div>';
    if (RWA.theory[t.id]) html += RWA.theory[t.id];
    if (t.isCards) {
      html += "<h3>" + esc(s.words) + "</h3>" + TBL([esc(s.ru), esc(s.en), esc(s.example)], t.items.map(function (c) { return ['<b class="w">' + esc(c.f) + "</b>", esc(c.b), c.x ? esc(c.x) + '<br><small class="muted">' + esc(c.xe) + "</small>" : ""]; }));
    }
    html += '<div class="th-foot no-print"><a class="btn" href="' + (t.isCards ? "#/cards/" : "#/topic/") + t.id + '">' + (t.isCards ? "🃏 " : "✏️ ") + esc(s.practiceThis) + ' →</a></div></article>';
    h(html);
  }

  /* ---------- cases hub ---------- */
  function renderCasesHub() {
    var s = L(), ct = topics.filter(isCaseSec);
    function big(t) {
      var b = best(t.id);
      return '<div class="case-big c-' + t.color + '"><div class="cb-top"><span class="cb-icon">' + t.icon + '</span><div><h3>' + esc(tr(t.title)) + '</h3><p>' + esc(tr(t.tip)) + '</p></div></div>' +
        '<div class="bar"><i style="width:' + b + '%"></i></div><div class="btn-row"><a class="btn small" href="#/theory/' + t.id + '">📖 ' + esc(s.theoryBtn) + '</a>' +
        '<a class="btn light small" href="#/topic/' + t.id + '">✏️ ' + esc(s.practiceBtn) + (b ? " · " + b + "%" : "") + '</a></div></div>';
    }
    var html = '<section class="hero hero-small hero-cases"><div><h1>🎨 ' + esc(s.casesTitle) + '</h1><p>' + esc(s.casesSub) + '</p>' +
      '<div class="rainbow"><span class="nom">кто? что?</span><span class="gen">кого? чего?</span><span class="dat">кому? чему?</span><span class="acc">кого? что?</span><span class="ins">кем? чем?</span><span class="pre">о ком? о чём?</span></div></div></section>';
    html += '<h2 class="section-title">⭐ ' + esc(s.casesStart) + '</h2><div class="case-grid one">' + big(byId["case-overview"]) + '</div>';
    html += '<h2 class="section-title">' + esc(s.casesSix) + '</h2><div class="case-grid">';
    ["case-nom", "case-gen", "case-dat", "case-acc", "case-ins", "case-pre"].forEach(function (id) { html += big(byId[id]); });
    html += '</div><h2 class="section-title">' + esc(s.casesMore) + '</h2><div class="case-grid">';
    ct.filter(function (t) { return ["case-overview", "case-nom", "case-gen", "case-dat", "case-acc", "case-ins", "case-pre"].indexOf(t.id) < 0; }).forEach(function (t) { html += big(t); });
    html += '</div><h2 class="section-title">' + esc(s.casesLevels) + '</h2><div class="grid">';
    topics.filter(function (t) { return !isCaseSec(t) && (RWA.caseOf || {})[t.id]; }).forEach(function (t) {
      html += '<a class="card case-card c-' + colorOf(t) + '" href="#/topic/' + t.id + '"><div class="icon">' + t.icon + '</div><h3>' + esc(tr(t.title)) + '</h3><div class="meta"><span class="tag">' + t.level + '</span></div></a>';
    });
    h(html + "</div>");
  }

  /* flashcards → multiple-choice questions (both directions) */
  function cardQuestions(t) {
    return t.items.map(function (c, idx) {
      var rev = idx % 2 === 1;
      var others = shuffle(t.items.filter(function (x) { return x !== c; })).slice(0, 3);
      return {
        topic: t,
        item: {
          t: "mc", card: rev ? "rev" : "fwd",
          q: rev ? c.b : c.f,
          o: [rev ? c.f : c.b].concat(others.map(function (x) { return rev ? x.f : x.b; })),
          e: c.f + " — " + c.b
        }
      };
    });
  }

  /* ---------- quiz run ---------- */
  function startRun(cfg) {
    setBuddy(false);
    state.run = {
      title: cfg.title, topicId: cfg.topicId, setN: cfg.setN, mode: cfg.mode,
      qs: cfg.questions.map(function (q) {
        var it = q.item, prep = { item: it, topic: q.topic };
        if (it.t === "mc") prep.opts = shuffle(it.o);
        if (it.t === "order") prep.words = shuffleWords(it.s);
        return prep;
      }),
      i: 0, score: 0, answered: false, mistakes: [], kb: false, picked: []
    };
    renderRun();
  }
  function tokens(s) { return s.replace(/[.!?]$/, "").split(/\s+/); }
  function shuffleWords(s) {
    var w = tokens(s), sh = shuffle(w), n = 0;
    while (sh.join(" ") === w.join(" ") && n++ < 10) sh = shuffle(w);
    return sh;
  }

  function renderRun() {
    var r = state.run, s = L();
    if (r.flash) return renderFlash();
    if (r.i >= r.qs.length) return renderResult();
    var q = r.qs[r.i], it = q.item;
    var ins = it.card ? (it.card === "rev" ? s.insCardRev : s.insCard)
      : (q.topic && q.topic.ins && it.t !== "order") ? tr(q.topic.ins)
      : it.t === "mc" ? s.insMc : it.t === "in" ? s.insIn : s.insOrder;
    var pct = Math.round(r.i / r.qs.length * 100);

    var rc = r.topicId ? colorOf(byId[r.topicId]) : "";
    var html = '<div class="panel' + (rc ? " case-frame c-" + rc : "") + '"><div class="quiz-top"><button class="quit" id="quitBtn" title="' + esc(s.quit) + '">✕</button>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div><span class="count">' + (r.i + 1) + " / " + r.qs.length + '</span></div>' +
      '<div class="quiz-ins">' + esc(ins) + '</div>';

    if (it.t === "order") {
      html += '<div class="question" style="font-size:1.2rem">' + esc(s.tapWords) + '</div>' +
        (it.tr ? '<p class="translation">“' + esc(it.tr) + '”</p>' : "") +
        '<div class="order-target" id="target"></div><div class="order-pool" id="pool"></div>' +
        '<div class="btn-row" id="actions"><button class="btn" id="checkBtn" disabled>' + esc(s.check) + '</button><button class="btn light" id="clearBtn">' + esc(s.clear) + '</button></div>';
    } else {
      html += '<div class="question">' + withGap(it.q) + '</div>';
      if (it.t === "mc") {
        html += '<div class="options">' + q.opts.map(function (o, k) { return '<button class="opt" data-k="' + k + '">' + esc(o) + '</button>'; }).join("") + '</div>';
      } else {
        html += '<div class="answer-row"><input class="answer-input" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(s.typeHere) + '">' +
          '<button class="btn" id="checkBtn">' + esc(s.check) + '</button><button class="btn ghost" id="skipBtn">' + esc(s.skip) + '</button></div>' +
          '<button class="kb-toggle" id="kbBtn">' + esc(r.kb ? s.hideKb : s.keyboard) + '</button><div id="kb"></div>';
      }
    }
    html += '<div id="fb"></div></div>';
    h(html);
    r.answered = false;

    document.getElementById("quitBtn").onclick = function () {
      var id = r.topicId; state.run = null;
      if (id) renderTopic(byId[id]); else route();
    };

    if (it.t === "mc") {
      app.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          if (r.answered) return;
          var chosen = q.opts[+b.dataset.k], correct = it.o[0], ok = chosen === correct;
          app.querySelectorAll(".opt").forEach(function (x) {
            x.disabled = true;
            if (q.opts[+x.dataset.k] === correct) x.classList.add("ok");
          });
          if (!ok) b.classList.add("bad");
          finish(ok, correct, chosen);
        };
      });
    } else if (it.t === "in") {
      var inp = document.getElementById("ans");
      inp.focus();
      var check = function () {
        if (r.answered) return;
        var v = inp.value; if (!v.trim()) { inp.focus(); return; }
        var ok = it.a.some(function (a) { return norm(a) === norm(v); });
        inp.classList.add(ok ? "ok" : "bad"); inp.readOnly = true;
        finish(ok, it.a[0], v);
      };
      document.getElementById("checkBtn").onclick = check;
      document.getElementById("skipBtn").onclick = function () { if (r.answered) return; inp.classList.add("bad"); inp.readOnly = true; finish(false, it.a[0], "—"); };
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); if (r.answered) nextQ(); else check(); } });
      document.getElementById("kbBtn").onclick = function () { r.kb = !r.kb; this.textContent = r.kb ? L().hideKb : L().keyboard; drawKb(inp); };
      drawKb(inp);
    } else {
      r.picked = [];
      drawOrder(q);
      document.getElementById("clearBtn").onclick = function () { if (r.answered) return; r.picked = []; drawOrder(q); };
      document.getElementById("checkBtn").onclick = function () {
        if (r.answered) return;
        var built = r.picked.map(function (k) { return q.words[k]; }).join(" ");
        var ok = [it.s].concat(it.alts).some(function (a) { return norm(a) === norm(built); });
        document.getElementById("target").classList.add(ok ? "ok" : "bad");
        finish(ok, it.s, built);
      };
    }
  }

  function drawOrder(q) {
    var r = state.run, target = document.getElementById("target"), pool = document.getElementById("pool");
    target.innerHTML = r.picked.map(function (k, pos) { return '<button class="chip" data-pos="' + pos + '">' + esc(q.words[k]) + '</button>'; }).join("");
    pool.innerHTML = q.words.map(function (w, k) { return r.picked.indexOf(k) > -1 ? "" : '<button class="chip" data-k="' + k + '">' + esc(w) + '</button>'; }).join("");
    pool.querySelectorAll(".chip").forEach(function (c) { c.onclick = function () { if (r.answered) return; r.picked.push(+c.dataset.k); drawOrder(q); }; });
    target.querySelectorAll(".chip").forEach(function (c) { c.onclick = function () { if (r.answered) return; r.picked.splice(+c.dataset.pos, 1); drawOrder(q); }; });
    document.getElementById("checkBtn").disabled = r.picked.length !== q.words.length;
  }


  /* ---------- floating Russian keyboard for reading, listening and tests ---------- */
  var KB = { on: false, target: null };
  function kbToggleBtn() { return '<button type="button" class="kb-toggle" data-kbtoggle>' + esc(KB.on ? L().hideKb : L().keyboard) + '</button>'; }
  function kbTargetOk(el) { return el && document.body.contains(el) && !el.disabled && !el.readOnly; }
  function kbFirstTarget() {
    var all = app.querySelectorAll("input.answer-input, textarea.t-write");
    for (var i = 0; i < all.length; i++) if (kbTargetOk(all[i])) return all[i];
    return null;
  }
  function kbRender() {
    var box = document.getElementById("kbFloat");
    if (!KB.on) { if (box) box.remove(); document.body.classList.remove("kb-open"); }
    else if (!box) {
      box = document.createElement("div"); box.id = "kbFloat"; box.className = "kb kb-float";
      box.innerHTML = '<button type="button" class="kb-close" data-ch="close" aria-label="close">×</button>' + KB_ROWS.map(function (row) {
        return '<div class="kb-row">' + row.split("").map(function (ch) { return '<button type="button" data-ch="' + ch + '">' + ch + '</button>'; }).join("") + '</div>';
      }).join("") + '<div class="kb-row"><button type="button" class="wide" data-ch=" ">' + esc(L().space) + '</button><button type="button" data-ch="⌫">⌫</button></div>';
      box.querySelectorAll("button").forEach(function (b) {
        b.onmousedown = function (e) { e.preventDefault(); };   /* keep the cursor in the field */
        b.onclick = function () {
          var ch = b.dataset.ch;
          if (ch === "close") { KB.on = false; return kbRender(); }
          var inp = kbTargetOk(KB.target) ? KB.target : kbFirstTarget(); if (!inp) return;
          KB.target = inp;
          var st = inp.selectionStart == null ? inp.value.length : inp.selectionStart, en = inp.selectionEnd == null ? st : inp.selectionEnd, v = inp.value;
          if (ch === "⌫") { if (st === en && st > 0) st--; inp.value = v.slice(0, st) + v.slice(en); inp.setSelectionRange(st, st); }
          else { inp.value = v.slice(0, st) + ch + v.slice(en); inp.setSelectionRange(st + 1, st + 1); }
          inp.focus(); inp.dispatchEvent(new Event("input", { bubbles: true }));
        };
      });
      document.body.appendChild(box); document.body.classList.add("kb-open");
    }
    document.querySelectorAll("[data-kbtoggle]").forEach(function (b) { b.textContent = KB.on ? L().hideKb : L().keyboard; });
  }
  document.addEventListener("focusin", function (e) { if (e.target.matches && e.target.matches("input.answer-input, textarea.t-write")) KB.target = e.target; });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-kbtoggle]"); if (!b) return;
    KB.on = !KB.on; kbRender();
    if (KB.on && !kbTargetOk(KB.target)) { var f = kbFirstTarget(); if (f) { KB.target = f; f.focus(); } }
  });
  window.addEventListener("hashchange", function () { if (KB.on) { KB.on = false; kbRender(); } });

  var KB_ROWS = ["йцукенгшщзхъ", "фывапролджэ", "ячсмитьбюё"];
  function drawKb(inp) {
    var box = document.getElementById("kb"); if (!box) return;
    if (!state.run.kb) { box.innerHTML = ""; box.className = ""; return; }
    box.className = "kb";
    box.innerHTML = KB_ROWS.map(function (row) {
      return '<div class="kb-row">' + row.split("").map(function (ch) { return '<button type="button" data-ch="' + ch + '">' + ch + '</button>'; }).join("") + '</div>';
    }).join("") + '<div class="kb-row"><button type="button" class="wide" data-ch=" ">' + esc(L().space) + '</button><button type="button" data-ch="⌫">⌫</button></div>';
    box.querySelectorAll("button").forEach(function (b) {
      b.onmousedown = function (e) { e.preventDefault(); };
      b.onclick = function () {
        if (inp.readOnly) return;
        var ch = b.dataset.ch, st = inp.selectionStart, en = inp.selectionEnd, v = inp.value;
        if (ch === "⌫") {
          if (st === en && st > 0) st--;
          inp.value = v.slice(0, st) + v.slice(en); inp.setSelectionRange(st, st);
        } else {
          inp.value = v.slice(0, st) + ch + v.slice(en); inp.setSelectionRange(st + 1, st + 1);
        }
        inp.focus();
      };
    });
  }

  function finish(ok, correct, given) {
    var r = state.run, s = L(), it = r.qs[r.i].item;
    r.answered = true; award(ok);
    if (ok) r.score++; else r.mistakes.push({ q: it.t === "order" ? (it.tr || it.s) : it.q, correct: correct, given: given });
    var qt = r.qs[r.i].topic, fixedNow = false;
    if (ok) fixedNow = errFixed(it); else errAdd(qt, it);
    var ruleT = !ok && qt && !qt.isCards && RWA.theory[qt.id] ? qt : null;
    var last = r.i === r.qs.length - 1;
    var fb = document.getElementById("fb");
    fb.innerHTML = '<div class="feedback ' + (ok ? "ok" : "bad") + '"><b>' + esc(ok ? pick(s.right) : s.wrong) + '</b>' +
      (ok ? "" : '<span>' + esc(s.answerIs) + " <b>" + esc(correct) + '</b></span>') +
      (it.e ? '<span class="expl">' + esc(it.e) + '</span>' : "") +
      (it.en && it.t !== "order" ? '<span class="trans">🇬🇧 <i>' + esc(it.en) + '</i></span>' : "") +
      (fixedNow && r.mode === "errs" ? '<span class="fixed-note">✓ ' + esc(s.misFixedNote) + '</span>' : "") +
      (ruleT ? '<button type="button" class="rule-link" data-rule="' + ruleT.id + '">' + ICON_SVG.book + esc(s.ruleBtn) + '</button>' : "") +
      '<button class="btn" id="nextBtn">' + esc(last ? s.finish : s.next) + ' →</button></div>';
    Buddy.say(pick(ok ? s.buddyGood : s.buddyBad), ok, 2600);
    var nb = document.getElementById("nextBtn");
    nb.onclick = nextQ;
    if (it.t !== "in") nb.focus();
  }
  function nextQ() { state.run.i++; renderRun(); }

  function renderResult() {
    var r = state.run, s = L();
    var pct = Math.round(r.score / r.qs.length * 100);
    if (r.topicId && pct > best(r.topicId)) { state.progress[r.topicId] = pct; Store.set("progress", state.progress); }
    var title = s.resultTitles[pct < 50 ? 0 : pct < 75 ? 1 : pct < 95 ? 2 : 3];
    var justDone = r.topicId && r.setN ? markDone(r.topicId, r.setN) : false;
    Buddy.say(justDone ? s.comeBack : s.buddyDone, true, 5000);
    var html = '<div class="panel result"><div class="res-top">' + avState(moodFor(pct), "res-av") + '<div class="ring" style="background:conic-gradient(' + (pct >= 90 ? "var(--coral)" : "var(--blue-600)") + ' ' + pct + '%, var(--blue-100) 0)"><div>' + pct + '%</div></div></div>' +
      '<h2>' + esc(title) + (state.name ? ", " + esc(state.name) : "") + '!</h2><p>' + esc(s.resultText.replace("{s}", r.score).replace("{t}", r.qs.length)) + '</p>' +
      '<div class="btn-row">' + (r.topicId && !isCaseSec(byId[r.topicId]) && pct >= 60 ? '<a class="btn coral" href="#/next">' + esc(s.crCont) + ' →</a>' : "") +
      '<button class="btn' + (r.topicId && pct >= 60 ? " light" : "") + '" id="againBtn">↻ ' + esc(s.again) + '</button><button class="btn light" id="backBtn">' + esc(s.toTopics) + '</button></div>';
    if (r.mistakes.length) {
      html += '<div class="mistakes"><h3>' + esc(s.mistakesTitle) + '</h3><ul>' + r.mistakes.map(function (m) {
        return '<li>' + withGap(m.q) + ' → <span class="good">' + esc(m.correct) + '</span></li>';
      }).join("") + '</ul></div>';
    }
    html += "</div>";
    h(html);
    var saved = r;
    document.getElementById("againBtn").onclick = function () {
      if (saved.mode === "errs") return startMistakes();
      startRun({ title: saved.title, topicId: saved.topicId, setN: saved.setN, questions: shuffle(saved.qs).map(function (q) { return { item: q.item, topic: q.topic }; }) });
    };
    document.getElementById("backBtn").onclick = function () {
      var id = saved.topicId; state.run = null;
      if (id) location.hash = isCaseSec(byId[id]) ? "#/cases" : byId[id].isCards ? "#/cards/" + id : "#/practice/" + byId[id].level; else route();
    };
  }

  /* ---------- pronunciation (the browser's Russian voice) ---------- */
  var ruVoice = null;
  function pickVoice() {
    if (!window.speechSynthesis) return;
    var vs = speechSynthesis.getVoices().filter(function (v) { return /^ru/i.test(v.lang); });
    ruVoice = vs.filter(function (v) { return /milena|google|yuri|katya|natural|premium|enhanced/i.test(v.name); })[0] || vs[0] || null;
  }
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text, rate, onend) {
    if (!window.speechSynthesis) return false;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "ru-RU"; if (ruVoice) u.voice = ruVoice; u.rate = rate || 0.9;
    if (onend) { u.onend = onend; u.onerror = onend; }
    speechSynthesis.speak(u); return true;
  }
  function sayBtn(text, cls) { return '<button class="say ' + (cls || "") + '" data-say="' + esc(text) + '" title="🔊">🔊</button>'; }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-say]"); if (!b) return;
    e.stopPropagation(); speak(b.dataset.say.replace(/…/g, ""), 0.85);
  }, true);

  /* ---------- flashcards tab ---------- */
  function knownOf(t) {
    if (t.src) return t.src.map(function (p, i) { return knownOf(p[0]).indexOf(p[1]) > -1 ? i : -1; }).filter(function (i) { return i > -1; });
    return (Store.get("known", {})[t.id] || []).filter(function (k) { return k < t.items.length; });
  }
  function setKnown(t, k, yes) {
    if (t.src) return setKnown(t.src[k][0], t.src[k][1], yes);
    var all = Store.get("known", {}), arr = all[t.id] || [], i = arr.indexOf(k);
    if (yes && i < 0) arr.push(k); if (!yes && i > -1) arr.splice(i, 1);
    all[t.id] = arr; Store.set("known", all);
    srsUpdate(t, k, yes);
  }
  /* ---------- mixed flashcards: words from several sets of one level ---------- */
  Object.assign(STR.en, { mixCardsSub: "Words from different sets of this level, shuffled together. Words you don't know yet come first.", mixSets: "Word sets", mixHowMany: "How many words", mixAll: "All", mixPickOne: "Choose at least one set.", mixSelAll: "Select all", mixSelNone: "Clear" });
  Object.assign(STR.ru, { mixCardsSub: "Слова из разных наборов этого уровня вперемешку. Сначала — те, которые вы ещё не знаете.", mixSets: "Наборы слов", mixHowMany: "Сколько слов", mixAll: "Все", mixPickOne: "Выберите хотя бы один набор.", mixSelAll: "Выбрать все", mixSelNone: "Снять все" });
  var MIX = { sel: {}, n: 20 };
  function mixSel(lv) {
    var ds = levelDecks(lv);
    if (!MIX.sel[lv]) MIX.sel[lv] = ds.map(function (t) { return t.id; });
    return MIX.sel[lv];
  }
  function buildMix(lv) {
    var sel = mixSel(lv), unknown = [], known = [];
    levelDecks(lv).filter(function (t) { return sel.indexOf(t.id) > -1; }).forEach(function (t) {
      var kn = knownOf(t);
      t.items.forEach(function (c, k) { (kn.indexOf(k) > -1 ? known : unknown).push([t, k]); });
    });
    var pairs = shuffle(unknown).concat(shuffle(known));
    if (MIX.n) pairs = pairs.slice(0, MIX.n);
    pairs = shuffle(pairs);
    return { id: "mix-" + lv, level: lv, icon: "🎲", isCards: true, title: { en: STR.en.mixed, ru: STR.ru.mixed }, src: pairs, items: pairs.map(function (p) { return p[0].items[p[1]]; }) };
  }
  function startMix(lv, how) {
    var t = buildMix(lv), s = L();
    if (!t.items.length) return;
    if (how === "flash") { var idx = t.items.map(function (c, k) { return k; }); state.run = { flash: true, topic: t, deck: idx, total: idx.length }; return renderFlash(); }
    startRun({ title: s.mixed + " · " + lv, topicId: null, questions: shuffle(cardQuestions(t)) });
  }
  function renderMix(lv) {
    var s = L(), ds = levelDecks(lv), sel = mixSel(lv), total = 0;
    ds.forEach(function (t) { if (sel.indexOf(t.id) > -1) total += t.items.length; });
    var html = '<a class="back" href="#/cards/level/' + lv + '">← ' + esc(s.allDecks) + '</a><div class="panel">' +
      '<div class="topic-head"><div class="icon">🎲</div><div><span class="tag">' + lv + " · " + esc(s.navCards) + '</span><h1>' + esc(s.mixed) + '</h1><p class="muted">' + esc(s.mixCardsSub) + '</p></div></div>' +
      '<h3 class="mix-h">' + esc(s.mixSets) + ' <button class="linkbtn" id="mixAll">' + esc(s.mixSelAll) + '</button> · <button class="linkbtn" id="mixNone">' + esc(s.mixSelNone) + '</button></h3><div class="mix-sets">' +
      ds.map(function (t) { var on = sel.indexOf(t.id) > -1; return '<button class="mix-set' + (on ? " on" : "") + '" data-id="' + t.id + '">' + (on ? "✓ " : "") + t.icon + " " + esc(tr(t.title)) + ' <small>' + t.items.length + '</small></button>'; }).join("") +
      '</div><h3 class="mix-h">' + esc(s.mixHowMany) + '</h3><div class="mix-sets">' +
      [10, 20, 40, 0].map(function (n) { return '<button class="mix-n' + (MIX.n === n ? " on" : "") + '" data-n="' + n + '">' + (n ? n : esc(s.mixAll) + " (" + total + ")") + '</button>'; }).join("") + '</div>' +
      (sel.length ? "" : '<p class="feedback bad">' + esc(s.mixPickOne) + '</p>') +
      '<div class="btn-row" style="margin-top:18px"><button class="btn" id="mixFlash"' + (sel.length ? "" : " disabled") + '>🃏 ' + esc(s.flipCards) + '</button><button class="btn light" id="mixQuiz"' + (sel.length ? "" : " disabled") + '>✏️ ' + esc(s.cardQuiz) + '</button></div></div>';
    h(html);
    app.querySelectorAll(".mix-set").forEach(function (b) {
      b.onclick = function () { var i = sel.indexOf(b.dataset.id); if (i > -1) sel.splice(i, 1); else sel.push(b.dataset.id); renderMix(lv); };
    });
    app.querySelectorAll(".mix-n").forEach(function (b) { b.onclick = function () { MIX.n = +b.dataset.n; renderMix(lv); }; });
    document.getElementById("mixAll").onclick = function () { MIX.sel[lv] = ds.map(function (t) { return t.id; }); renderMix(lv); };
    document.getElementById("mixNone").onclick = function () { MIX.sel[lv] = []; renderMix(lv); };
    document.getElementById("mixFlash").onclick = function () { if (sel.length) startMix(lv, "flash"); };
    document.getElementById("mixQuiz").onclick = function () { if (sel.length) startMix(lv, "quiz"); };
  }

  function renderCardsHome() {
    var s = L(), html = '<section class="hero hero-small hero-cards"><div><h1>🃏 ' + esc(s.cardsTitle) + '</h1><p>' + esc(s.cardsSub) + '</p></div></section>' +
      reviewBlock() + '<h2 class="section-title">' + esc(s.chooseLevel) + '</h2>' + levelTabs("#/cards/level/");
    var ds = levelDecks(state.level);
    html += '<div class="level-head"><div><h2>' + state.level + " · " + esc(tr(LEVEL_NAMES[state.level])) + '</h2><p>' + ds.length + " " + esc(s.decks) + '</p></div><a class="btn light" href="#/cards/mix/' + state.level + '">🎲 ' + esc(s.mixed) + '</a></div><div class="grid">';
    ds.forEach(function (t) {
      var k = knownOf(t).length, pct = Math.round(k / t.items.length * 100);
      html += '<a class="card" href="#/cards/' + t.id + '"><div class="icon">' + t.icon + '</div><h3>' + esc(tr(t.title)) + '</h3>' +
        '<div class="meta"><span class="tag">🃏 ' + t.items.length + " " + esc(s.words2) + '</span>' + (best(t.id) ? '<span class="tag">✏️ ' + best(t.id) + '%</span>' : "") + '</div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div><div class="best">' + k + " / " + t.items.length + " " + esc(s.known) + '</div></a>';
    });
    h(html + "</div>");
  }
  function renderDeck(t) {
    var s = L(), kn = knownOf(t);
    var html = '<a class="back" href="#/cards/level/' + t.level + '">← ' + esc(s.allDecks) + '</a><div class="panel">' +
      '<div class="topic-head"><div class="icon">' + t.icon + '</div><div><span class="tag">' + t.level + " · " + esc(s.navCards) + '</span><h1>' + esc(tr(t.title)) + '</h1></div></div>' +
      '<p class="muted">' + t.items.length + " " + esc(s.words2) + " · " + kn.length + " " + esc(s.known) + (best(t.id) ? " · " + esc(s.best) + ": " + best(t.id) + "%" : "") + '</p>' +
      '<div class="bar"><i style="width:' + Math.round(kn.length / t.items.length * 100) + '%"></i></div>' +
      '<div class="btn-row" style="margin-top:16px"><button class="btn" id="flashBtn">🃏 ' + esc(s.flipCards) + '</button><button class="btn light" id="startBtn">✏️ ' + esc(s.cardQuiz) + '</button>' +
      (RWA.theory[t.id] ? '<a class="btn ghost" href="#/theory/' + t.id + '">📖 ' + esc(s.readTheory) + '</a>' : "") + '</div></div>' +
      '<h2 class="section-title">' + esc(s.wordList) + '</h2><div class="wlist">';
    t.items.forEach(function (c, k) {
      html += '<div class="wrow' + (kn.indexOf(k) > -1 ? " known" : "") + '"><div class="wmain">' + sayBtn(c.f) + '<div><b>' + esc(c.f) + '</b><span>' + esc(c.b) + '</span></div></div>' +
        (c.x ? '<div class="wex">' + sayBtn(c.x, "small") + '<div><i>' + esc(c.x) + '</i><small>' + esc(c.xe) + '</small></div></div>' : "") + '</div>';
    });
    h(html + "</div>");
    document.getElementById("flashBtn").onclick = function () { startFlash(t); };
    document.getElementById("startBtn").onclick = function () { startRun({ title: tr(t.title), topicId: t.id, questions: shuffle(cardQuestions(t)) }); };
  }

  function startFlash(t) {
    var kn = knownOf(t), idx = t.items.map(function (c, k) { return k; });
    var unknown = idx.filter(function (k) { return kn.indexOf(k) < 0; });
    state.run = { flash: true, topic: t, deck: shuffle(unknown.length ? unknown : idx), total: (unknown.length ? unknown : idx).length };
    renderFlash();
  }

  function renderFlash() {
    var r = state.run, s = L(), t = r.topic;
    if (!r.deck.length) {
      h('<div class="panel center">' + avState("cheer", "res-av") + '<h2>' + esc(!t.src && knownOf(t).length >= t.items.length ? s.deckDone : s.cardsDone) +
        '</h2><div class="btn-row" style="justify-content:center;margin-top:16px"><button class="btn" id="restartBtn">↻ ' + esc(s.restart) +
        '</button><button class="btn light" id="quizBtn">✏️ ' + esc(s.cardQuiz) + '</button><button class="btn ghost" id="backBtn">' + esc(s.allDecks) + '</button></div></div>');
      document.getElementById("restartBtn").onclick = function () {
        if (t.src) return startMix(t.level, "flash");
        if (knownOf(t).length >= t.items.length) { var all = Store.get("known", {}); all[t.id] = []; Store.set("known", all); }
        startFlash(t);
      };
      document.getElementById("quizBtn").onclick = function () { startRun({ title: tr(t.title) + (t.src ? " · " + t.level : ""), topicId: t.src ? null : t.id, questions: shuffle(cardQuestions(t)) }); };
      document.getElementById("backBtn").onclick = function () { state.run = null; location.hash = "#/cards/level/" + t.level; };
      return;
    }
    var k = r.deck[0], c = t.items[k];
    var done = r.total - r.deck.length;
    h('<div class="panel"><div class="quiz-top"><button class="quit" id="quitBtn">✕</button><div class="bar"><i style="width:' + Math.round(done / r.total * 100) +
      '%"></i></div><span class="count">' + r.deck.length + " " + esc(s.left) + '</span></div>' +
      '<div class="flash-wrap"><div class="flash' + (c.x ? " tall" : "") + '" id="flash"><div class="face front">' + sayBtn(c.f, "on-dark") + '<div>' + esc(c.f) + '</div><small>' + esc(s.flip) + '</small></div>' +
      '<div class="face back"><div>' + esc(c.b) + '</div><small class="fw">' + esc(c.f) + '</small>' +
      (c.x ? '<div class="fex">' + sayBtn(c.x, "small") + '<div><i>' + esc(c.x) + '</i><span>' + esc(c.xe) + '</span></div></div>' : "") + '</div></div></div>' +
      '<div class="flash-actions"><button class="btn light" id="repBtn">' + esc(s.repeat) + '</button><button class="btn" id="knowBtn">' + esc(s.know) + '</button></div></div>');
    var fl = document.getElementById("flash");
    fl.onclick = function () { fl.classList.toggle("flipped"); };
    document.getElementById("knowBtn").onclick = function () { award(true, 3); setKnown(t, k, true); r.deck.shift(); renderFlash(); };
    document.getElementById("repBtn").onclick = function () { award(false, 1); setKnown(t, k, false); r.deck.push(r.deck.shift()); renderFlash(); };
    document.getElementById("quitBtn").onclick = function () { state.run = null; if (t.src) renderMix(t.level); else renderDeck(t); };
  }


  /* ---------- reading ---------- */
  var CASES = { nom: { en: "Nominative", ru: "именительный" }, gen: { en: "Genitive", ru: "родительный" }, dat: { en: "Dative", ru: "дательный" },
    acc: { en: "Accusative", ru: "винительный" }, ins: { en: "Instrumental", ru: "творительный" }, pre: { en: "Prepositional", ru: "предложный" } };
  var texts = RWA.texts || [], textById = {};
  texts.forEach(function (x) { textById[x.id] = x; });
  function gkey(w) { return w.toLowerCase().replace(/ё/g, "е"); }
  function glossOf(x, w) {
    if (!x._g) { x._g = {}; Object.keys(x.gloss || {}).forEach(function (k) { x._g[gkey(k)] = x.gloss[k]; }); }
    return x._g[gkey(w)];
  }
  /* turns the marked-up text into word spans */
  function textHTML(x) {
    var n = 0;
    return x.text.split(/\n\s*\n/).map(function (par) {
      return "<p>" + par.replace(/\[([^\]|]+)\|(\w+)\]|([А-Яа-яЁёA-Za-z]+(?:-[А-Яа-яЁёA-Za-z]+)*)|([^\[А-Яа-яЁёA-Za-z]+)/g, function (m, tw, tc, w, other) {
        if (other !== undefined) return esc(other);
        var word = tw || w, g = glossOf(x, word);
        return '<span class="w' + (g ? " gl" : "") + '" data-i="' + (n++) + '"' + (tc ? ' data-c="' + tc + '"' : "") + ">" + esc(word) + "</span>";
      }) + "</p>";
    }).join("");
  }
  function readScore() { return Store.get("reading", {}); }


  /* ---------- gradual unlocking: the first text is open; each next one opens 24 hours
     after THIS student finishes the previous one (per section and level) ---------- */
  var WAIT_MS = 24 * 60 * 60 * 1000;
  function sectionItems(section, lv) { return (section === "reading" ? texts : listens).filter(function (x) { return x.level === lv; }); }
  function doneTime(section, id) {
    var at = Store.get("doneAt", {})[id];
    if (at) return at;
    return Store.get(section, {})[id] != null ? 1 : null;   /* finished before this rule existed → counts as long ago */
  }
  function markFinished(id) { var all = Store.get("doneAt", {}); if (!all[id]) { all[id] = Date.now(); Store.set("doneAt", all); } }
  /* how many items are open, and when the next one opens */
  function unlockState(section, lv) {
    var items = sectionItems(section, lv);
    if (unlockAll()) return { open: items.length, next: null };
    var open = 1;
    for (var i = 0; i < items.length - 1; i++) {
      var t = doneTime(section, items[i].id);
      if (t == null) return { open: open, next: null };
      if (Date.now() - t < WAIT_MS) return { open: open, next: t + WAIT_MS };
      open = i + 2;
    }
    return { open: items.length, next: null };
  }
  function openCount(section, lv) { return unlockState(section, lv).open; }
  function waitWord(ms) {
    var m = Math.max(1, Math.ceil(ms / 60000)), hh = Math.floor(m / 60), mm = m % 60, ru = state.lang === "ru";
    return (hh ? hh + (ru ? " ч " : " h ") : "") + (mm || !hh ? mm + (ru ? " мин" : " min") : "");
  }
  function lockedCard(icon, title, sub, idx, st) {
    var s = L(), note = idx === st.open ? (st.next ? s.lockWait.replace("{t}", waitWord(st.next - Date.now())) : s.lockPrev) : s.lockLater;
    return '<div class="card locked"><div class="icon">' + icon + '</div><span class="lk-badge">' + ICON_SVG.lock + '</span><h3>' + esc(title) + '</h3>' + (sub ? '<div class="sub-en">' + esc(sub) + '</div>' : "") +
      '<div class="best">⏳ ' + esc(note) + '</div></div>';
  }
  function renderLocked(back) {
    var s = L();
    h('<a class="back" href="' + back + '">← ' + esc(s.rBack) + '</a><div class="panel center">' + avState("think", "res-av") + '<h2>' + esc(s.lockedTitle) + '</h2><p class="muted">' + esc(s.lockedSub) +
      '</p><a class="btn" href="' + back + '">' + esc(s.rBack) + '</a></div>');
  }


  /* ---------- listening ---------- */
  var listens = RWA.listen || [], listenById = {};
  listens.forEach(function (x) { listenById[x.id] = x; });
  function ruVoices() { return window.speechSynthesis ? speechSynthesis.getVoices().filter(function (v) { return /^ru/i.test(v.lang); }) : []; }
  function voiceFor(g) {
    var vs = ruVoices(); if (!vs.length) return null;
    var fem = vs.filter(function (v) { return /milena|katya|alena|irina|svetlana|female|женск|google/i.test(v.name); });
    var mal = vs.filter(function (v) { return /yuri|dmitri|pavel|maxim|male|мужск/i.test(v.name) && !/female/i.test(v.name); });
    if (g === "m") return mal[0] || vs[vs.length > 1 ? 1 : 0];
    return fem[0] || vs[0];
  }
  function lineSpeak(text, g, rate, onend) {
    if (!window.speechSynthesis) return false;
    var u = new SpeechSynthesisUtterance(text.replace(/[«»]/g, ""));
    u.lang = "ru-RU"; var v = voiceFor(g); if (v) u.voice = v;
    u.rate = rate; u.pitch = g === "m" ? (v && /yuri|dmitri|pavel|maxim|male/i.test(v.name) ? 1 : 0.7) : 1.1;
    u.onend = onend; u.onerror = onend;
    speechSynthesis.speak(u); return true;
  }
  function listenScore() { return Store.get("listening", {}); }

  function renderListenHome() {
    var s = L(), done = listenScore();
    var html = '<section class="hero hero-small hero-listen"><div><h1>🎧 ' + esc(s.listenTitle) + '</h1><p>' + esc(s.listenSub) + '</p></div></section>' +
      '<h2 class="section-title">' + esc(s.chooseLevel) + '</h2>' + levelTabs("#/listening/level/");
    var lt = listens.filter(function (x) { return x.level === state.level; }), ust = unlockState("listening", state.level), open = ust.open;
    html += '<div class="level-head"><div><h2>' + state.level + " · " + esc(tr(LEVEL_NAMES[state.level])) + '</h2><p>' + lt.length + " " + esc(s.texts) + " · " + Math.min(open, lt.length) + " " + esc(s.openNow) + '</p></div></div><div class="grid">';
    lt.forEach(function (x, idx) {
      if (idx >= open && !isAssigned(x.id)) { html += lockedCard(x.icon, x.title.ru, x.title.en, idx, ust); return; }
      var b = done[x.id], dlg = Object.keys(x.who).length > 1;
      html += '<a class="card read-card" href="#/listening/' + x.id + '"><div class="icon">' + x.icon + '</div><h3>' + esc(x.title.ru) + '</h3>' +
        '<div class="sub-en">' + esc(x.title.en) + '</div><div class="meta"><span class="tag">' + (dlg ? "💬 " + esc(s.dialog) : "🎙️ " + esc(s.talk)) + '</span></div>' +
        '<div class="best">' + (b != null ? "✅ " + esc(s.rDoneTag) + " · " + b + "%" : "✨ " + esc(s.rNew)) + '</div></a>';
    });
    h(html + "</div>");
  }

  function renderListen(x) {
    var s = L(), dlg = Object.keys(x.who).length > 1, R = { total: x.tf.length + x.mc.length + x.gaps.length, answered: 0, right: 0 };
    var P = { i: 0, playing: false, rate: Store.get("lrate", 0.9), token: 0 };
    var canSpeak = !!window.speechSynthesis;
    var html = '<a class="back" href="#/listening/level/' + x.level + '">← ' + esc(s.rBack) + '</a>' +
      '<div class="topic-head"><div class="icon">' + x.icon + '</div><div><span class="tag">' + x.level + " · " + esc(s.navListen) + '</span><h1>' + esc(x.title.ru) + '</h1><p class="sub-en">' + esc(x.title.en) + '</p></div></div>' +
      '<div class="read-wrap"><div class="read-panel listen-panel"><div class="player">' +
      '<button class="play-big" id="lPlay" aria-label="play">▶</button><div class="pl-info"><b id="lState">' + esc(s.lPlay) + '</b>' +
      '<div class="pl-bar"><i id="lBar"></i></div><small id="lCount">0 / ' + x.lines.length + " " + esc(s.lLine) + '</small></div>' +
      '<button class="btn small light" id="lReplay">⏮ ' + esc(s.lReplay) + '</button></div>' +
      '<div class="speeds"><span>' + esc(s.lSpeed) + ':</span>' + [[0.7, "🐢 0.7"], [0.9, "0.9"], [1.05, "1.0"]].map(function (r) {
        return '<button class="chip-btn' + (Math.abs(r[0] - P.rate) < 0.01 ? " on" : "") + '" data-rate="' + r[0] + '">' + r[1] + '</button>'; }).join("") + '</div>' +
      (canSpeak ? "" : '<div class="box warn"><span>⚠️</span><div>' + esc(s.lNoVoice) + '</div></div>') +
      '<button class="btn ghost small" id="lToggle">📄 ' + esc(s.lShow) + '</button>' +
      '<div class="transcript' + (canSpeak ? " hidden" : "") + '" id="lText"><h4>' + esc(s.lTranscript) + '</h4>' +
      x.lines.map(function (l, k) {
        return '<p class="tl" data-k="' + k + '">' + (dlg ? '<b class="who who-' + x.who[l[0]] + '">' + esc(l[0]) + '</b>' : "") + '<span>' + esc(l[1]) + '</span>' + sayBtn(l[1], "small") + '</p>';
      }).join("") + '</div></div><div class="read-tasks"><div class="box note"><span>🎧</span><div>' + esc(s.lListenFirst) + '</div></div>';
    html += '<section class="rtask"><h3><span class="num">1</span>' + esc(s.rTF) + '</h3>' + x.tf.map(function (q, k) {
      return '<div class="ritem" data-tf="' + k + '"><p class="rq">' + esc(q[0]) + '</p><div class="tf-btns"><button class="opt" data-v="1">✔ ' + esc(s.rTrue) + '</button><button class="opt" data-v="0">✘ ' + esc(s.rFalse) + '</button></div><div class="rfb"></div></div>';
    }).join("") + '</section>';
    html += '<section class="rtask"><h3><span class="num">2</span>' + esc(s.rMC) + '</h3>' + x.mc.map(function (q, k) {
      var opts = shuffle(q[1].map(function (o, i) { return { o: o, ok: i === 0 }; }));
      return '<div class="ritem" data-mc="' + k + '"><p class="rq">' + esc(q[0]) + '</p><div class="options">' +
        opts.map(function (o) { return '<button class="opt" data-ok="' + (o.ok ? 1 : 0) + '">' + esc(o.o) + '</button>'; }).join("") + '</div><div class="rfb"></div></div>';
    }).join("") + '</section>';
    html += '<section class="rtask"><h3><span class="num">3</span>' + esc(s.lListenGap) + '</h3>' + kbToggleBtn() + x.gaps.map(function (q, k) {
      return '<div class="ritem" data-gap="' + k + '"><p class="rq">' + withGap(q[0]) + '</p><div class="gap-row"><input class="answer-input" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn small">' + esc(s.rCheck) + '</button></div><div class="rfb"></div></div>';
    }).join("") + '</section><div class="read-progress" id="readProg"></div><div id="readResult"></div></div></div>';
    h(html);

    if (canSpeak) setTimeout(function () {
      var sp = document.querySelector(".speeds");
      if (sp && !ruVoices().length) sp.insertAdjacentHTML("afterend", '<div class="box warn"><span>⚠️</span><div>' + esc(s.lNoVoice) + '</div></div>');
    }, 1200);
    var playBtn = document.getElementById("lPlay"), stateEl = document.getElementById("lState"), bar = document.getElementById("lBar"), cnt = document.getElementById("lCount"), tx = document.getElementById("lText");
    function ui() {
      playBtn.textContent = P.playing ? "⏸" : "▶"; playBtn.classList.toggle("on", P.playing);
      stateEl.textContent = P.playing ? s.lPause : s.lPlay;
      bar.style.width = Math.round(P.i / x.lines.length * 100) + "%"; cnt.textContent = P.i + " / " + x.lines.length + " " + s.lLine;
      tx.querySelectorAll(".tl").forEach(function (p) { p.classList.toggle("now", P.playing && +p.dataset.k === P.i); });
    }
    function step(token) {
      if (token !== P.token || !P.playing) return;
      if (P.i >= x.lines.length) { P.playing = false; P.i = 0; ui(); bar.style.width = "100%"; cnt.textContent = x.lines.length + " / " + x.lines.length + " " + s.lLine; return; }
      ui(); var l = x.lines[P.i];
      lineSpeak(l[1], x.who[l[0]], P.rate, function () { if (token !== P.token) return; P.i++; setTimeout(function () { step(token); }, dlg ? 450 : 250); });
    }
    function stop() { P.token++; P.playing = false; if (window.speechSynthesis) speechSynthesis.cancel(); ui(); }
    playBtn.onclick = function () {
      if (!canSpeak) return;
      if (P.playing) return stop();
      speechSynthesis.cancel(); P.playing = true; P.token++; step(P.token);
    };
    document.getElementById("lReplay").onclick = function () { stop(); P.i = 0; ui(); playBtn.onclick(); };
    document.querySelectorAll("[data-rate]").forEach(function (b) {
      b.onclick = function () {
        P.rate = +b.dataset.rate; Store.set("lrate", P.rate);
        document.querySelectorAll("[data-rate]").forEach(function (o) { o.classList.toggle("on", o === b); });
        if (P.playing) { stop(); playBtn.onclick(); }
      };
    });
    var tg = document.getElementById("lToggle");
    function showText(on) { tx.classList.toggle("hidden", !on); tg.innerHTML = "📄 " + esc(on ? s.lHide : s.lShow); }
    tg.onclick = function () { showText(tx.classList.contains("hidden")); };
    window.addEventListener("hashchange", function off() { stop(); window.removeEventListener("hashchange", off); });

    function prog() {
      document.getElementById("readProg").textContent = R.answered + " / " + R.total + " " + s.rAnswered;
      if (R.answered >= R.total && !R.finished) {
        R.finished = true;
        var pct = Math.round(R.right / R.total * 100), all = listenScore();
        all[x.id] = Math.max(all[x.id] || 0, pct); Store.set("listening", all); markFinished(x.id);
        document.getElementById("readResult").innerHTML = '<div class="read-result"><div class="score-big">' + pct + '%</div><p>' + esc(s.rResult) + ": " + R.right + " / " + R.total +
          '</p><div class="btn-row"><button class="btn" id="readAgain">' + esc(s.rAgain) + '</button><a class="btn light" href="#/listening/level/' + x.level + '">' + esc(s.rBack) + '</a></div></div>';
        document.getElementById("readAgain").onclick = function () { stop(); renderListen(x); };
        showText(true);
        Buddy.say(pct >= 80 ? s.comeBack : s.buddyDone, true, 5000);
      }
    }
    function fb(el, ok, expl, right) {
      var box = el.querySelector(".rfb");
      box.className = "rfb feedback " + (ok ? "ok" : "bad");
      box.innerHTML = "<b>" + esc(ok ? pick(s.right) : s.wrong) + "</b>" + (!ok && right ? '<span>' + esc(s.rRight) + ": <b>" + esc(right) + "</b></span>" : "") + (expl ? '<span class="expl">' + esc(expl) + "</span>" : "");
      R.answered++; if (ok) R.right++; award(ok);
      if (Math.random() < 0.4) Buddy.say(pick(ok ? s.buddyGood : s.buddyBad), ok, 2200);
      prog();
    }
    document.querySelectorAll("[data-tf]").forEach(function (el) {
      var q = x.tf[+el.dataset.tf];
      el.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          var ok = (b.dataset.v === "1") === q[1];
          el.querySelectorAll(".opt").forEach(function (o) { o.disabled = true; if ((o.dataset.v === "1") === q[1]) o.classList.add("ok"); });
          if (!ok) b.classList.add("bad"); fb(el, ok, q[2]);
        };
      });
    });
    document.querySelectorAll("[data-mc]").forEach(function (el) {
      var q = x.mc[+el.dataset.mc];
      el.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          var ok = b.dataset.ok === "1";
          el.querySelectorAll(".opt").forEach(function (o) { o.disabled = true; if (o.dataset.ok === "1") o.classList.add("ok"); });
          if (!ok) b.classList.add("bad"); fb(el, ok, q[2]);
        };
      });
    });
    document.querySelectorAll("[data-gap]").forEach(function (el) {
      var q = x.gaps[+el.dataset.gap], inp = el.querySelector("input"), btn = el.querySelector("button");
      function check() {
        if (!inp.value.trim() || inp.disabled) return;
        var ok = q[1].some(function (a) { return norm(a) === norm(inp.value); });
        inp.disabled = true; btn.disabled = true; inp.classList.add(ok ? "ok" : "bad");
        el.querySelector(".gap").textContent = ok ? inp.value.trim() : q[1][0]; el.querySelector(".gap").classList.add("filled");
        fb(el, ok, q[2], ok ? "" : q[1][0]);
      }
      btn.onclick = check; inp.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
    });
    ui(); prog();
  }


  /* ---------- level tests ---------- */
  var TESTS = RWA.tests || {};
  var T_SIZE = { A1: [25, 15], A2: [25, 15], B1: [30, 15], B2: [30, 15], C1: [30, 15], C2: [30, 15] };
  var T_TIME = { A1: 45, A2: 55, B1: 70, B2: 80, C1: 90, C2: 100 };
  function testBest() { return Store.get("tests", {}); }
  function partName(type) { var s = L(); return { grammar: s.tGrammar, vocab: s.tVocab, reading: s.tReading, listening: s.tListening, writing: s.tWriting }[type]; }
  function partIcon(type) { return { grammar: "✏️", vocab: "🃏", reading: "📚", listening: "🎧", writing: "✍️" }[type]; }

  function buildTest(lv) {
    var T = TESTS[lv], size = T_SIZE[lv];
    /* grammar: spread questions over all topics of the level, round-robin */
    var pools = levelTopics(lv).concat(topics.filter(function (t) { return t.level === "CASES" && lv === "A2"; })).map(function (t) {
      return shuffle(t.items.map(function (it, k) { return { tid: t.id, k: k, it: it }; }).filter(function (x) { return x.it.t === "mc" || x.it.t === "in"; }));
    }).filter(function (p) { return p.length; });
    pools = shuffle(pools);
    var g = [], round = 0;
    while (g.length < size[0] && pools.some(function (p) { return p.length > round; })) {
      pools.forEach(function (p) { if (g.length < size[0] && p[round]) g.push(p[round]); }); round++;
    }
    var gq = shuffle(g).map(function (x) { return { tid: x.tid, k: x.k, opts: x.it.t === "mc" ? shuffle(x.it.o) : null }; });
    /* vocabulary from the level's word sets */
    var words = [];
    levelDecks(lv).forEach(function (t) { t.items.forEach(function (c, k) { words.push({ tid: t.id, k: k }); }); });
    var vq = shuffle(words).slice(0, size[1]).map(function (w, i) {
      var t = byId[w.tid], c = t.items[w.k], rev = i % 2 === 1;
      var others = shuffle(t.items.filter(function (x) { return x !== c; })).slice(0, 3);
      return { tid: w.tid, k: w.k, rev: rev, opts: shuffle([rev ? c.f : c.b].concat(others.map(function (x) { return rev ? x.f : x.b; }))) };
    });
    return { lv: lv, part: 0, started: today(), parts: [
      { type: "grammar", qs: gq, ans: [], done: false },
      { type: "vocab", qs: vq, ans: [], done: false },
      { type: "reading", qs: T.reading.tasks.map(function (q, k) { return { k: k, opts: q[0] === "mc" ? shuffle(q[2]) : null }; }), ans: [], done: false },
      { type: "listening", qs: T.listening.tasks.map(function (q, k) { return { k: k, opts: q[0] === "mc" ? shuffle(q[2]) : null }; }), ans: [], done: false, plays: 2 },
      { type: "writing", text: "", checks: [], done: false }
    ] };
  }
  function getRun(lv) { return Store.get("testrun:" + lv, null); }
  function saveRun(run) { Store.set("testrun:" + run.lv, run); }

  /* question model: {q (html), type "mc"/"in"/"tf", opts, right (string or bool), expl} */
  function testQ(part, lv, i) {
    var T = TESTS[lv], q = part.qs[i];
    if (part.type === "grammar") { var tp = byId[q.tid], it = tp.items[q.k]; return { q: withGap(it.q), ins: tp.ins ? tr(tp.ins) : "", type: it.t, opts: q.opts, right: it.t === "mc" ? it.o[0] : it.a, expl: it.e }; }
    if (part.type === "vocab") { var c = byId[q.tid].items[q.k]; return { q: "<b>" + esc(q.rev ? c.b : c.f) + "</b>", type: "mc", opts: q.opts, right: q.rev ? c.f : c.b, expl: c.f + " — " + c.b }; }
    var src = part.type === "reading" ? T.reading : T.listening, t = src.tasks[q.k];
    if (t[0] === "tf") return { q: esc(t[1]), type: "tf", right: t[2], expl: t[3] };
    return { q: esc(t[1]), type: "mc", opts: q.opts, right: t[2][0], expl: t[3] };
  }
  function isRight(m, a) {
    if (a == null || a === "") return false;
    if (m.type === "tf") return a === (m.right ? "1" : "0");
    if (m.type === "in") return [].concat(m.right).some(function (r) { return norm(r) === norm(a); });
    return a === m.right;
  }
  function partScore(part, lv) {
    if (part.type === "writing") return { got: part.checks.length * 2, max: (TESTS[lv].writing.checklist.length) * 2 };
    var got = 0; part.qs.forEach(function (q, i) { if (isRight(testQ(part, lv, i), part.ans[i])) got++; });
    return { got: got, max: part.qs.length };
  }

  function renderTestsHome() {
    var s = L(), bestAll = testBest();
    var html = '<section class="hero hero-small hero-tests"><div><h1>🏆 ' + esc(s.testsTitle) + '</h1><p>' + esc(s.testsSub) + '</p></div></section><div class="grid tests-grid">';
    LEVELS.forEach(function (lv) {
      if (!TESTS[lv]) return;
      var b = bestAll[lv], run = getRun(lv);
      html += '<a class="card test-card" href="#/tests/' + lv + '"><div class="lv-badge">' + lv + '</div><h3>' + esc(tr(LEVEL_NAMES[lv])) + '</h3>' +
        '<div class="meta">' + ["grammar", "vocab", "reading", "listening", "writing"].map(function (p) { return '<span class="tag">' + partIcon(p) + " " + esc(partName(p)) + '</span>'; }).join("") + '</div>' +
        '<div class="best">⏱ ' + esc(s.tTimeHint.replace("{n}", T_TIME[lv])) + (b != null ? " · " + esc(s.tBest) + ": " + b + "% " + (b >= 66 ? "✅" : "") : "") + (run && !run.finished ? " · ▶ " + esc(s.tContinue) : "") + '</div></a>';
    });
    h(html + "</div>");
  }

  function renderTestIntro(lv) {
    var s = L(), T = TESTS[lv], run = getRun(lv), b = testBest()[lv], sz = T_SIZE[lv];
    var rows = [["grammar", sz[0] + " " + s.tQuestions], ["vocab", sz[1] + " " + s.tQuestions], ["reading", T.reading.tasks.length + " " + s.tQuestions],
      ["listening", T.listening.tasks.length + " " + s.tQuestions], ["writing", s.tWordsNeed.replace("{a}", T.writing.min).replace("{b}", T.writing.max)]];
    var html = '<a class="back" href="#/tests">← ' + esc(s.testsTitle) + '</a><div class="panel"><div class="topic-head"><div class="icon">🏆</div><div><span class="tag">' + lv + '</span><h1>' +
      esc(s.testsTitle) + " · " + lv + '</h1><p class="sub-en">⏱ ' + esc(s.tTimeHint.replace("{n}", T_TIME[lv])) + " · " + esc(s.tPassMark) + (b != null ? " · " + esc(s.tBest) + ": " + b + "%" : "") + '</p></div></div>' +
      '<ol class="t-parts">' + rows.map(function (r, i) {
        var st = run && run.parts[i].done ? " ✅" : "";
        return '<li><span class="tp-ic">' + partIcon(r[0]) + '</span><b>' + esc(s.tPart) + " " + (i + 1) + ". " + esc(partName(r[0])) + '</b><span class="muted">' + esc(r[1]) + st + '</span></li>';
      }).join("") + '</ol><div class="btn-row">' +
      (run && !run.finished ? '<a class="btn" href="#/tests/' + lv + '/run">▶ ' + esc(s.tContinue) + '</a><button class="btn ghost" id="tRestart">↻ ' + esc(s.tRestart) + '</button>'
        : '<button class="btn" id="tStart">▶ ' + esc(s.tStart) + '</button>') + '</div></div>';
    h(html);
    function go() { saveRun(buildTest(lv)); location.hash = "#/tests/" + lv + "/run"; }
    var st = document.getElementById("tStart") || document.getElementById("tRestart");
    st.onclick = go;
  }

  function renderTestRun(lv) {
    var s = L(), T = TESTS[lv], run = getRun(lv);
    if (!run) { run = buildTest(lv); saveRun(run); }
    if (run.finished || run.part >= run.parts.length) return renderTestResult(lv, run);
    var part = run.parts[run.part], pi = run.part;
    var steps = '<div class="t-steps">' + run.parts.map(function (p, i) {
      return '<span class="' + (i === pi ? "on" : p.done ? "done" : "") + '">' + partIcon(p.type) + '<b>' + (i + 1) + '</b></span>';
    }).join("") + '</div>';
    var head = '<a class="back" href="#/tests/' + lv + '">← ' + esc(s.testsTitle) + " · " + lv + '</a>' + steps +
      '<h2 class="section-title">' + esc(s.tPart) + " " + (pi + 1) + ". " + partIcon(part.type) + " " + esc(partName(part.type)) + '</h2>';

    function qHTML(i) {
      var m = testQ(part, lv, i), a = part.ans[i], done = part.done, ok = done && isRight(m, a), cls = done ? (ok ? " ok" : " bad") : "";
      var html = '<div class="tq' + cls + '" data-i="' + i + '">' + (m.ins ? '<div class="tq-ins">' + esc(m.ins) + '</div>' : "") + '<p class="rq"><span class="qn">' + (i + 1) + '.</span> ' + m.q + '</p>';
      if (m.type === "tf") {
        html += '<div class="tf-btns">' + [["1", "✔ " + s.rTrue], ["0", "✘ " + s.rFalse]].map(function (o) {
          var c = a === o[0] ? " picked" : ""; if (done && (o[0] === "1") === m.right) c += " ok"; else if (done && a === o[0]) c += " bad";
          return '<button class="opt' + c + '" data-v="' + o[0] + '"' + (done ? " disabled" : "") + '>' + esc(o[1]) + '</button>'; }).join("") + '</div>';
      } else if (m.type === "mc") {
        html += '<div class="options">' + m.opts.map(function (o) {
          var c = a === o ? " picked" : ""; if (done && o === m.right) c += " ok"; else if (done && a === o) c += " bad";
          return '<button class="opt' + c + '" data-v="' + esc(o) + '"' + (done ? " disabled" : "") + '>' + esc(o) + '</button>'; }).join("") + '</div>';
      } else {
        html += '<input class="answer-input' + (done ? (ok ? " ok" : " bad") : "") + '" value="' + esc(a || "") + '"' + (done ? " disabled" : "") + ' autocomplete="off" autocapitalize="off" spellcheck="false">';
      }
      if (done) html += '<div class="rfb feedback ' + (ok ? "ok" : "bad") + '"><b>' + (ok ? "✓" : "✗ " + esc(s.tCorrectWas) + " " + esc(m.type === "tf" ? (m.right ? s.rTrue : s.rFalse) : [].concat(m.right)[0])) + '</b>' + (m.expl ? '<span class="expl">' + esc(m.expl) + '</span>' : "") + '</div>';
      return html + "</div>";
    }
    var body = "";
    if (part.type === "grammar" || part.type === "vocab") {
      body = '<div class="tq-list">' + part.qs.map(function (q, i) { return qHTML(i); }).join("") + '</div>';
    } else if (part.type === "reading") {
      body = '<div class="read-wrap"><div class="read-panel"><div class="read-bar">' + esc(T.reading.title) + '</div><div class="read-text">' +
        T.reading.text.split(/\n\s*\n/).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + '</div></div><div class="read-tasks"><div class="tq-list">' +
        part.qs.map(function (q, i) { return qHTML(i); }).join("") + '</div></div></div>';
    } else if (part.type === "listening") {
      var L2 = T.listening, dlg = Object.keys(L2.who).length > 1;
      body = '<div class="read-wrap"><div class="read-panel listen-panel"><b>' + esc(L2.title) + '</b><div class="player"><button class="play-big" id="tPlay">▶</button><div class="pl-info"><b id="tPlState">' + esc(s.lPlay) +
        '</b><div class="pl-bar"><i id="tBar"></i></div><small id="tLeft">' + part.plays + " " + esc(s.tListensLeft) + '</small></div></div><p class="muted">🎧 ' + esc(s.tListenTwice) + '</p>' +
        (part.done ? '<div class="transcript"><h4>' + esc(s.lTranscript) + '</h4>' + L2.lines.map(function (l) { return '<p class="tl">' + (dlg ? '<b class="who who-' + L2.who[l[0]] + '">' + esc(l[0]) + '</b>' : "") + '<span>' + esc(l[1]) + '</span></p>'; }).join("") + '</div>' : "") +
        '</div><div class="read-tasks"><div class="tq-list">' + part.qs.map(function (q, i) { return qHTML(i); }).join("") + '</div></div></div>';
    } else {
      var W = T.writing, wc = function (t) { return (t.match(/[A-Za-zА-Яа-яЁё0-9-]+/g) || []).length; };
      body = '<div class="panel"><p class="rq">' + esc(W.task.ru) + '</p><p class="muted">' + esc(W.task.en) + '</p><p class="muted">✍️ ' + esc(s.tWordsNeed.replace("{a}", W.min).replace("{b}", W.max)) + " " + esc(s.tWritingNote) + '</p>' +
        '<textarea class="t-write" id="tWrite"' + (part.done ? " disabled" : "") + ' placeholder="' + esc(s.tYourText) + '…">' + esc(part.text) + '</textarea><div class="t-wc" id="tWc">' + (part.done ? "" : kbToggleBtn() + " · ") + wc(part.text) + " " + esc(s.tWords) + '</div>';
      if (part.submitted) {
        body += '<h3>' + esc(s.tChecklist) + '</h3><div class="t-checks">' + W.checklist.map(function (c, k) {
          return '<label class="t-check"><input type="checkbox" data-k="' + k + '"' + (part.checks.indexOf(k) > -1 ? " checked" : "") + (part.done ? " disabled" : "") + '><span>' + esc(c) + '</span></label>'; }).join("") + '</div>' +
          '<h3>' + esc(s.tModel) + '</h3><div class="t-model">' + W.model.split(/\n/).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + '</div>';
      }
      body += '</div>';
    }
    var foot = '<div class="t-foot">' + (part.type === "grammar" && !part.done ? kbToggleBtn() : "") + '<span id="tMsg" class="muted"></span>';
    if (!part.done) foot += '<button class="btn" id="tSubmit">' + esc(part.type === "writing" && part.submitted ? s.tSaveWriting : s.tSubmit) + '</button>';
    else {
      var sc = partScore(part, lv);
      foot += '<span class="t-score">' + partIcon(part.type) + " " + sc.got + " / " + sc.max + '</span><button class="btn" id="tNext">' + esc(pi === run.parts.length - 1 ? s.tFinish : s.tNext) + '</button>';
    }
    h(head + body + foot + "</div>");

    /* answering */
    if (!part.done) {
      app.querySelectorAll(".tq").forEach(function (el) {
        var i = +el.dataset.i;
        el.querySelectorAll(".opt").forEach(function (b) {
          b.onclick = function () { part.ans[i] = b.dataset.v; el.querySelectorAll(".opt").forEach(function (o) { o.classList.toggle("picked", o === b); }); saveRun(run); };
        });
        var inp = el.querySelector("input"); if (inp) inp.oninput = function () { part.ans[i] = inp.value; saveRun(run); };
      });
    }
    var tw = document.getElementById("tWrite");
    if (tw) tw.oninput = function () { part.text = tw.value; document.getElementById("tWc").textContent = ((tw.value.match(/[A-Za-zА-Яа-яЁё0-9-]+/g) || []).length) + " " + s.tWords; saveRun(run); };
    app.querySelectorAll(".t-check input").forEach(function (cb) {
      cb.onchange = function () { var k = +cb.dataset.k, i = part.checks.indexOf(k); if (cb.checked && i < 0) part.checks.push(k); if (!cb.checked && i > -1) part.checks.splice(i, 1); saveRun(run); };
    });
    var sub = document.getElementById("tSubmit");
    if (sub) sub.onclick = function () {
      if (part.type === "writing") {
        var n = (part.text.match(/[A-Za-zА-Яа-яЁё0-9-]+/g) || []).length;
        if (!part.submitted) {
          if (n < Math.round(T.writing.min * 0.6)) { document.getElementById("tMsg").textContent = s.tWordsNeed.replace("{a}", T.writing.min).replace("{b}", T.writing.max); return; }
          part.submitted = true; saveRun(run); return renderTestRun(lv);
        }
        part.done = true; saveRun(run); return renderTestRun(lv);
      }
      var left = part.qs.filter(function (q, i) { return part.ans[i] == null || part.ans[i] === ""; }).length;
      if (left) { document.getElementById("tMsg").textContent = s.tNotAnswered.replace("{n}", left); return; }
      part.done = true; saveRun(run);
      part.qs.forEach(function (q, i) { if (isRight(testQ(part, lv, i), part.ans[i])) award(true, 5); });
      renderTestRun(lv);
    };
    var nx = document.getElementById("tNext");
    if (nx) nx.onclick = function () { run.part++; if (run.part >= run.parts.length) run.finished = true; saveRun(run); renderTestRun(lv); };

    /* listening player — two plays */
    var pb = document.getElementById("tPlay");
    if (pb) {
      var P = { playing: false, i: 0, token: 0 }, L2b = T.listening;
      var upd = function () {
        pb.textContent = P.playing ? "⏸" : "▶"; pb.classList.toggle("on", P.playing);
        document.getElementById("tPlState").textContent = P.playing ? s.lPause : s.lPlay;
        document.getElementById("tBar").style.width = Math.round(P.i / L2b.lines.length * 100) + "%";
        document.getElementById("tLeft").textContent = part.plays + " " + s.tListensLeft;
        pb.disabled = !P.playing && part.plays <= 0 && !part.done;
      };
      var step = function (tok) {
        if (tok !== P.token || !P.playing) return;
        if (P.i >= L2b.lines.length) { P.playing = false; P.i = 0; upd(); return; }
        upd(); var l = L2b.lines[P.i];
        lineSpeak(l[1], L2b.who[l[0]], 0.9, function () { if (tok !== P.token) return; P.i++; setTimeout(function () { step(tok); }, 400); });
      };
      pb.onclick = function () {
        if (!window.speechSynthesis) return;
        if (P.playing) { P.token++; P.playing = false; speechSynthesis.cancel(); return upd(); }
        if (P.i === 0) { if (part.plays <= 0 && !part.done) return; if (!part.done) { part.plays--; saveRun(run); } }
        speechSynthesis.cancel(); P.playing = true; P.token++; step(P.token);
      };
      window.addEventListener("hashchange", function off() { P.token++; if (window.speechSynthesis) speechSynthesis.cancel(); window.removeEventListener("hashchange", off); });
      upd();
    }
  }

  function renderTestResult(lv, run) {
    var s = L(), got = 0, max = 0, rows = "";
    run.parts.forEach(function (p) {
      var sc = partScore(p, lv); got += sc.got; max += sc.max;
      var pc = Math.round(sc.got / sc.max * 100);
      rows += '<div class="t-row"><span>' + partIcon(p.type) + " " + esc(partName(p.type)) + '</span><div class="bar"><i style="width:' + pc + '%"></i></div><b>' + sc.got + " / " + sc.max + '</b></div>';
    });
    var pct = Math.round(got / max * 100), pass = pct >= 66, all = testBest();
    if (!run.saved) { all[lv] = Math.max(all[lv] || 0, pct); Store.set("tests", all); run.saved = true; run.finished = true; saveRun(run); }
    h('<a class="back" href="#/tests">← ' + esc(s.testsTitle) + '</a><div class="panel center t-result ' + (pass ? "pass" : "fail") + '">' + avState(pass ? "cheer" : "think", "res-av") + '<div class="lv-badge big">' + lv + '</div><h2>' + esc(s.tResultTitle) + '</h2>' +
      '<div class="score-big">' + pct + '%</div><p><b>' + esc(pass ? s.tPass : s.tFail) + '</b><br><span class="muted">' + esc(s.tPassMark) + '</span></p><div class="t-rows">' + rows + '</div>' +
      '<div class="btn-row" style="justify-content:center"><button class="btn" id="tAgain">↻ ' + esc(s.tRestart) + '</button><a class="btn light" href="#/tests">' + esc(s.testsTitle) + '</a></div></div>');
    document.getElementById("tAgain").onclick = function () { saveRun(buildTest(lv)); location.hash = "#/tests/" + lv + "/run"; route(); };
    Buddy.say(pass ? s.comeBack : s.buddyDone, true, 6000);
  }

  function renderReadingHome() {
    var s = L(), done = readScore();
    var html = '<section class="hero hero-small hero-read"><div><h1>📚 ' + esc(s.readTitle) + '</h1><p>' + esc(s.readSub) + '</p></div></section>' +
      '<h2 class="section-title">' + esc(s.chooseLevel) + '</h2>' + levelTabs("#/reading/level/");
    var lt = texts.filter(function (x) { return x.level === state.level; }), ust = unlockState("reading", state.level), open = ust.open;
    html += '<div class="level-head"><div><h2>' + state.level + " · " + esc(tr(LEVEL_NAMES[state.level])) + '</h2><p>' + lt.length + " " + esc(s.texts) + " · " + Math.min(open, lt.length) + " " + esc(s.openNow) + '</p></div></div><div class="grid">';
    lt.forEach(function (x, idx) {
      if (idx >= open && !isAssigned(x.id)) { html += lockedCard(x.icon, x.title.ru, x.title.en, idx, ust); return; }
      var b = done[x.id];
      html += '<a class="card read-card" href="#/reading/' + x.id + '"><div class="icon">' + x.icon + '</div><h3>' + esc(x.title.ru) + '</h3>' +
        '<div class="sub-en">' + esc(x.title.en) + '</div><div class="meta">' +
        x.find.map(function (c) { return '<span class="tag ck-tag c-' + c + '">' + esc(tr(CASES[c])) + '</span>'; }).join("") +
        '</div><div class="best">' + (b != null ? "✅ " + esc(s.rDoneTag) + " · " + b + "%" : "✨ " + esc(s.rNew)) + '</div></a>';
    });
    h(html + "</div>");
  }

  function renderText(x) {
    var s = L(), R = { x: x, find: null, total: 0, answered: 0, right: 0 };
    var nFind = 0; x.find.forEach(function (c) { nFind += (x.text.match(new RegExp("\\|" + c + "\\]", "g")) || []).length; });
    R.total = nFind + x.tf.length + x.mc.length + x.gaps.length;
    var html = '<a class="back" href="#/reading/level/' + x.level + '">← ' + esc(s.rBack) + '</a>' +
      '<div class="topic-head"><div class="icon">' + x.icon + '</div><div><span class="tag">' + x.level + " · " + esc(s.navReading) + '</span><h1>' + esc(x.title.ru) + '</h1><p class="sub-en">' + esc(x.title.en) + '</p></div></div>' +
      '<div class="read-wrap"><div class="read-panel"><div class="read-bar" id="readBar">' + esc(s.rReadMode) + '</div><div class="read-text" id="readText">' + textHTML(x) +
      '</div><div class="gloss-pop" id="glossPop"></div></div><div class="read-tasks">';
    /* 1. find the case */
    html += '<section class="rtask"><h3><span class="num">1</span>' + esc(s.rFind) + '</h3>';
    x.find.forEach(function (c, k) {
      var n = (x.text.match(new RegExp("\\|" + c + "\\]", "g")) || []).length;
      html += '<div class="find-row case-frame c-' + c + '" data-c="' + c + '" data-n="' + n + '"><p>' + esc(s.rFindTask.replace("{case}", tr(CASES[c])).replace("{n}", n)) +
        '<br><small>' + esc(s.rFindHint) + '</small></p><div class="btn-row"><button class="btn small find-go">' + esc(s.rStart) + ' 🔍</button>' +
        '<span class="find-count">0 / ' + n + '</span></div></div>';
    });
    html += '</section>';
    /* 2. true / false */
    html += '<section class="rtask"><h3><span class="num">2</span>' + esc(s.rTF) + '</h3>';
    x.tf.forEach(function (q, k) {
      html += '<div class="ritem" data-tf="' + k + '"><p class="rq">' + esc(q[0]) + '</p><div class="tf-btns"><button class="opt" data-v="1">✔ ' + esc(s.rTrue) + '</button><button class="opt" data-v="0">✘ ' + esc(s.rFalse) + '</button></div><div class="rfb"></div></div>';
    });
    html += '</section>';
    /* 3. questions */
    html += '<section class="rtask"><h3><span class="num">3</span>' + esc(s.rMC) + '</h3>';
    x.mc.forEach(function (q, k) {
      var opts = shuffle(q[1].map(function (o, i) { return { o: o, ok: i === 0 }; }));
      html += '<div class="ritem" data-mc="' + k + '"><p class="rq">' + esc(q[0]) + '</p><div class="options">' +
        opts.map(function (o) { return '<button class="opt" data-ok="' + (o.ok ? 1 : 0) + '">' + esc(o.o) + '</button>'; }).join("") + '</div><div class="rfb"></div></div>';
    });
    html += '</section>';
    /* 4. gaps */
    html += '<section class="rtask"><h3><span class="num">4</span>' + esc(s.rGaps) + '</h3>' + kbToggleBtn();
    x.gaps.forEach(function (q, k) {
      html += '<div class="ritem" data-gap="' + k + '"><p class="rq">' + withGap(q[0]) + ' <span class="hint-base">(' + esc(q[1]) + ')</span></p>' +
        '<div class="gap-row"><input class="answer-input" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn small">' + esc(s.rCheck) + '</button></div><div class="rfb"></div></div>';
    });
    html += '</section><div class="read-progress" id="readProg"></div><div id="readResult"></div></div></div>';
    h(html);

    var textEl = document.getElementById("readText"), bar = document.getElementById("readBar"), pop = document.getElementById("glossPop");
    function prog() {
      document.getElementById("readProg").textContent = R.answered + " / " + R.total + " " + s.rAnswered;
      if (R.answered >= R.total) finish();
    }
    function fb(el, ok, expl, right) {
      var box = el.querySelector(".rfb");
      box.className = "rfb feedback " + (ok ? "ok" : "bad");
      box.innerHTML = "<b>" + esc(ok ? pick(s.right) : s.wrong) + "</b>" +
        (!ok && right ? '<span>' + esc(s.rRight) + ": <b>" + esc(right) + "</b></span>" : "") + (expl ? '<span class="expl">' + esc(expl) + "</span>" : "");
      R.answered++; if (ok) R.right++; award(ok);
      if (Buddy && Math.random() < 0.5) Buddy.say(pick(ok ? s.buddyGood : s.buddyBad), ok, 2200);
      prog();
    }
    /* translations */
    textEl.addEventListener("click", function (e) {
      var w = e.target.closest(".w"); if (!w) return;
      if (R.find) return findClick(w);
      if (!w.classList.contains("gl")) { pop.classList.remove("show"); return; }
      pop.innerHTML = "<b>" + esc(w.textContent) + "</b> — " + esc(glossOf(x, w.textContent));
      var pr = textEl.parentNode.getBoundingClientRect(), wr = w.getBoundingClientRect();
      pop.style.left = Math.max(6, Math.min(wr.left - pr.left, pr.width - 250)) + "px"; pop.style.top = (wr.bottom - pr.top + 6) + "px";
      pop.classList.add("show");
    });
    document.addEventListener("click", function off(e) {
      if (!document.body.contains(textEl)) return document.removeEventListener("click", off);
      if (!e.target.closest(".w")) pop.classList.remove("show");
    });
    /* find mode */
    function setBar() {
      if (!R.find) { bar.className = "read-bar"; bar.textContent = s.rReadMode; textEl.classList.remove("finding"); return; }
      var c = R.find.c;
      bar.className = "read-bar find c-" + c;
      bar.innerHTML = '<span>' + esc(s.rFindMode) + ': <b>' + esc(tr(CASES[c])) + '</b> · ' + R.find.got + " / " + R.find.n + '</span><span class="bar-btns"><button class="btn small light" id="showAns">' + esc(s.rShow) +
        '</button><button class="btn small ghost" id="stopFind">' + esc(s.rStop) + '</button></span><span class="bar-msg" id="barMsg"></span>';
      textEl.classList.add("finding");
      document.getElementById("showAns").onclick = function () { reveal(); };
      document.getElementById("stopFind").onclick = function () { R.find = null; setBar(); };
    }
    function row() { return document.querySelector('.find-row[data-c="' + R.find.c + '"]'); }
    function msg(t, ok) { var m = document.getElementById("barMsg"); if (m) { m.textContent = t; m.className = "bar-msg " + (ok ? "ok" : "bad"); } }
    function endFind(text) {
      var r = row(); r.classList.add("done"); r.querySelector(".find-go").disabled = true;
      r.querySelector(".find-count").textContent = R.find.got + " / " + R.find.n + " · " + text;
      R.find = null; setTimeout(setBar, 1400);
    }
    function findClick(w) {
      var c = R.find.c, wc = w.dataset.c, word = w.textContent;
      if (w.classList.contains("found")) return;
      if (wc === c) {
        w.classList.add("found", "c-" + c); R.find.got++; R.answered++; R.right++; award(true, 5);
        row().querySelector(".find-count").textContent = R.find.got + " / " + R.find.n;
        setBar(); msg("✓ " + word, true);
        if (R.find.got >= R.find.n) { msg(s.rFindDone, true); Buddy.say(s.rFindDone, true, 2500); endFind("🎉"); }
        prog();
      } else {
        w.classList.remove("miss"); void w.offsetWidth; w.classList.add("miss");
        msg(wc && CASES[wc] ? s.rIsCase.replace("{w}", word).replace("{case}", tr(CASES[wc])) : s.rNotNoun.replace("{w}", word).replace("{case}", tr(CASES[c])), false);
      }
    }
    function reveal() {
      var c = R.find.c, left = 0;
      textEl.querySelectorAll('.w[data-c="' + c + '"]').forEach(function (w) { if (!w.classList.contains("found")) { w.classList.add("found", "shown", "c-" + c); left++; } });
      R.answered += left; msg(s.rFindShown, true); endFind(s.rFindShown); prog();
    }
    document.querySelectorAll(".find-go").forEach(function (b) {
      b.onclick = function () {
        var r = b.closest(".find-row");
        R.find = { c: r.dataset.c, n: +r.dataset.n, got: 0 }; pop.classList.remove("show"); setBar();
        if (window.innerWidth < 900) {
          var tb = document.querySelector(".topbar"), th = tb && getComputedStyle(tb).position !== "static" ? tb.offsetHeight : 0;
          document.documentElement.style.setProperty("--th", th + "px");
          window.scrollTo({ top: textEl.parentNode.getBoundingClientRect().top + window.scrollY - th - 8, behavior: "smooth" });
        }
      };
    });
    /* true / false */
    document.querySelectorAll("[data-tf]").forEach(function (el) {
      var q = x.tf[+el.dataset.tf];
      el.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          var ok = (b.dataset.v === "1") === q[1];
          el.querySelectorAll(".opt").forEach(function (o) { o.disabled = true; if ((o.dataset.v === "1") === q[1]) o.classList.add("ok"); });
          if (!ok) b.classList.add("bad");
          fb(el, ok, q[2]);
        };
      });
    });
    /* questions */
    document.querySelectorAll("[data-mc]").forEach(function (el) {
      var q = x.mc[+el.dataset.mc];
      el.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          var ok = b.dataset.ok === "1";
          el.querySelectorAll(".opt").forEach(function (o) { o.disabled = true; if (o.dataset.ok === "1") o.classList.add("ok"); });
          if (!ok) b.classList.add("bad");
          fb(el, ok, q[2]);
        };
      });
    });
    /* gaps */
    document.querySelectorAll("[data-gap]").forEach(function (el) {
      var q = x.gaps[+el.dataset.gap], inp = el.querySelector("input"), btn = el.querySelector("button");
      function check() {
        if (!inp.value.trim() || inp.disabled) return;
        var ok = q[2].some(function (a) { return norm(a) === norm(inp.value); });
        inp.disabled = true; btn.disabled = true; inp.classList.add(ok ? "ok" : "bad");
        el.querySelector(".gap").textContent = ok ? inp.value.trim() : q[2][0];
        el.querySelector(".gap").classList.add("filled");
        fb(el, ok, q[3], ok ? "" : q[2][0]);
      }
      btn.onclick = check;
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
    });
    function finish() {
      if (R.finished) return; R.finished = true;
      var pct = Math.round(R.right / R.total * 100), all = readScore();
      all[x.id] = Math.max(all[x.id] || 0, pct); Store.set("reading", all); markFinished(x.id);
      document.getElementById("readResult").innerHTML = '<div class="read-result"><div class="score-big">' + pct + '%</div><p>' + esc(s.rResult) + ": " + R.right + " / " + R.total +
        '</p><div class="btn-row"><button class="btn" id="readAgain">' + esc(s.rAgain) + '</button><a class="btn light" href="#/reading/level/' + x.level + '">' + esc(s.rBack) + '</a></div></div>';
      document.getElementById("readAgain").onclick = function () { renderText(x); };
      Buddy.say(pct >= 80 ? s.comeBack : s.buddyDone, true, 5000);
    }
    prog();
  }

  /* ---------- Amina, the little helper ---------- */
  var Buddy = (function () {
    var box = document.getElementById("buddy"), timer = null, lastTip = -1;
    box.innerHTML = '<div class="buddy-bubble" role="status"><button class="buddy-x" aria-label="close">×</button><span class="buddy-text"></span></div>' +
      '<button class="buddy-av" aria-label="Amina">' + RWA_AVATAR() + '</button>';
    var bubble = box.querySelector(".buddy-bubble"), text = box.querySelector(".buddy-text"), av = box.querySelector(".buddy-av svg");
    function wink() { av.classList.add("winking"); document.querySelectorAll(".av-slot svg").forEach(function (x) { x.classList.add("winking"); });
      setTimeout(function () { av.classList.remove("winking"); document.querySelectorAll(".av-slot svg").forEach(function (x) { x.classList.remove("winking"); }); }, 700); }
    function hide() { bubble.classList.remove("show"); }
    function say(msg, doWink, ms) {
      text.textContent = msg; bubble.classList.add("show"); box.classList.remove("hop"); void box.offsetWidth; box.classList.add("hop");
      if (doWink) wink();
      clearTimeout(timer); timer = setTimeout(hide, ms || 6000);
    }
    function tip() {
      var t = L().tips, k; do { k = Math.floor(Math.random() * t.length); } while (k === lastTip && t.length > 1); lastTip = k;
      say("💡 " + L().tipLabel + ": " + t[k], true, 9000);
    }
    box.querySelector(".buddy-av").onclick = function () { bubble.classList.contains("show") && text.textContent.indexOf("💡") === 0 ? hide() : tip(); };
    box.querySelector(".buddy-x").onclick = hide;
    setInterval(function () { if (Math.random() < 0.5) wink(); }, 7000);
    setInterval(function () { if (!state.run && window.innerWidth > 600 && !bubble.classList.contains("show") && !document.querySelector(".modal-bg")) tip(); }, 75000);
    return { say: say, tip: tip, wink: wink, hide: hide };
  })();

  /* ---------- start ---------- */
  if (ACC.on) {
    if (window.supabase && window.supabase.createClient) {
      ACC.sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
      Store.onChange = schedulePush;
      ACC.sb.auth.onAuthStateChange(function (ev) {
        if (ev === "PASSWORD_RECOVERY") { ACC.recovery = true; ACC.ready = true; route(); }
      });
      ACC.sb.auth.getSession().then(function (r) {
        var ses = r.data && r.data.session;
        if (ses && !ACC.recovery) return afterLogin(ses.user);
        ACC.ready = true; route();
      }, function () { ACC.ready = true; route(); });
    }
    route();
  } else {
    route();
    if (Store.get("asked", false)) setTimeout(function () { Buddy.say(state.name ? L().buddyHiName.replace("{n}", state.name) : L().buddyHi, true, 6000); }, 1200);
  }
})();
