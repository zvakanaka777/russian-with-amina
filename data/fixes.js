/* ===== Corrections and missing explanations after the content review (Dec 2026) =====
   FIX(topicId, index, { e: "explanation", o: [...], q: "...", a: [...] }) changes one exercise. */
function FIX(id, i, ch) {
  var t = (RWA.topics || []).filter(function (x) { return x.id === id; })[0];
  if (!t || !t.items[i]) return;
  Object.keys(ch).forEach(function (k) { t.items[i][k] = ch[k]; });
}
function EXPL(id, map) { Object.keys(map).forEach(function (i) { FIX(id, +i, { e: map[i] }); }); }

/* --- B1 --- */
EXPL("b1-reported-speech", {
  5: "A yes/no question → ли right after the word in question: знаем ли мы. The pronoun changes: вы → мы.",
  6: "A command → чтобы + past tense: чтобы мы открыли.",
  7: "A question with a question word → keep it: когда начинается. No ли.",
  9: "Yes/no question → ли after the verb: нравится ли мне.",
  10: "A request or advice → чтобы + past tense: чтобы я не ел.",
  11: "Russian keeps the tense of the original words; only the person changes: молчишь → молчу.",
  12: "Russian keeps the original future tense: «я позвоню» → что он позвонит.",
  13: "Yes/no question → ли after the key word: можно ли."
});
EXPL("b1-svoy", {
  3: "The owner (студенты) is the subject of the same clause → свои.",
  6: "Masha tells about her own trip → о своей поездке (Prepositional).",
  8: "The grandma belongs to the subject (дети) → свою. «их бабушку» would be someone else's grandma.",
  10: "With каждый the owner is the subject → свою работу.",
  11: "Pyotr's own parents → со своими родителями (Instrumental plural).",
  12: "The subject is «я», the husband is Anna's → её мужа. «своего мужа» would mean my husband.",
  13: "Her own phone, subject «она» → свой телефон.",
  14: "Their own car, subject «друзья» → на своей машине (Prepositional)."
});
EXPL("b1-stress", {
  3: "Norm: докумЕнт — the stress never moves: докумЕнты, докумЕнтов.",
  6: "бАнт → бАнты: the stress stays on the stem.",
  7: "шАрф → шАрфы: the stress stays on the stem.",
  9: "Masculine and plural past keep the stress early: пОнял, пОняли — but понялА.",
  10: "From German Quartal — stress on the last syllable: квартАл.",
  11: "Norm: щавЕль, щавЕля.",
  17: "Stress on the second syllable: экспЕрт, экспЕрты.",
  18: "Norm: украИнский — like Украина (украИна in the standard language).",
  19: "Stress on the end: портфЕль, портфЕли."
});

/* --- B2 --- */
EXPL("b2-concession", {
  0: "Before a full clause (subject + verb) → хотя.",
  3: "Before a full clause → несмотря на то что. «несмотря на» needs a noun.",
  5: "что бы ни + past tense = whatever.",
  6: "где бы ни + past tense = wherever.",
  8: "The second part contrasts with the first → хотя (although).",
  9: "несмотря на + Accusative: несмотря на все трудности.",
  11: "сколько бы ни + past tense = however much.",
  12: "кто бы ни + past tense = whoever.",
  14: "хоть и + adverb = though: «хоть и неохотно»."
});
EXPL("b2-prefixed-verbs", {
  8: "потратить = to spend (money). «перетратил / дотратил» are not standard verbs here.",
  12: "выполнить задание = to complete a task. «заполнить» is for forms: заполнить анкету.",
  13: "до- = to the very end: дочитать книгу до конца."
});
FIX("b2-prefixed-verbs", 12, { o: ["выполнили", "заполнили", "довыполнили"] });
EXPL("b2-time-clauses", {
  4: "после того как = after (+ a full clause).",
  7: "пока не + perfective future = until: пока не закончишь.",
  8: "как только + perfective future for a future event: как только наступит весна.",
  11: "A period in the past → когда + imperfective: когда я учился."
});
FIX("b2-time-clauses", 13, { q: "По мере того как ___ темнее, становилось холоднее.", e: "по мере того как = as (gradually) → an imperfective process: становилось темнее." });

/* --- C1 --- */
EXPL("c1-punctuation", {
  4: "Participle phrase after the noun → commas on both sides: Студенты, сдавшие экзамен, …",
  8: "A verbal-adverb phrase at the start → comma after it.",
  9: "Participle phrase after the noun → commas on both sides.",
  11: "A verbal-adverb phrase is always separated by commas.",
  13: "A verbal-adverb phrase at the end → comma before it: …, задумавшись о будущем.",
  14: "Participle phrase after the noun → commas on both sides (don't forget the second one).",
  19: "Participle phrase after the noun in the middle of a sentence → a comma before and after it."
});
EXPL("c1-ne-ni", {
  4: "кто бы ни = whoever → НИ.",
  9: "как ни = however (hard) → НИ."
});
EXPL("c1-complex-prepositions", {
  9: "в связи с = in connection with, because of — two words + Instrumental.",
  10: "в отличие от = unlike — two words, ends in -е."
});

/* --- C2 --- */
EXPL("c2-word-order", {
  1: "The question is «what?» → the new information («Войну и мир») goes last.",
  2: "The question is «when?» → the new information (вчера) goes last.",
  3: "The question is «who?» → the new information (брат) goes last.",
  4: "The question is «where?» → the place goes last.",
  5: "The question is «what is on the table?» → the new thing (ключи) goes last.",
  7: "In emotional speech the emphasised word moves to the front: «Сам он это предложил!» With strong stress, «Он это предложил сам» is also possible, but fronting is the typical emotional order.",
  9: "Answering «как зовут?» → the name (new information) goes last.",
  10: "«Who?» → the new information (мама) goes last.",
  11: "«What did mum do?» → the action goes last.",
  14: "только stands right before the word it limits: только кофе.",
  15: "только stands right before the word it limits: только я.",
  17: "«весна» is already known (it is the topic) → it goes first; the new part (уже пришла) follows."
});
EXPL("c2-orthoepy", {
  0: "Norm: ходАтайство, ходАтайствовать.",
  2: "Norm: оптОвый (Оптовый is also listed as acceptable in some dictionaries).",
  3: "начАвший — like начАть.",
  6: "Norm: углубИть, углублЁнный — like облегчИть.",
  7: "Norm: кровоточАщий, кровоточИть.",
  8: "From French — stress on the end: диспансЕр.",
  9: "Norm: мастерскИ (adverb).",
  10: "Norm: Исстари (исстарИ is also acceptable).",
  11: "Norm: донЕльзя.",
  12: "Norm: обеспЕчение — like обеспЕчить.",
  13: "Norm: приговОр, приговОры.",
  14: "Norm: созЫв.",
  15: "Norm: Иконопись (иконОпись is also acceptable).",
  16: "Norm: завИдно."
});

/* --- A1 --- */
FIX("a1-languages", 17, { q: "Какой язык вы ___? (study)", e: "«Какой язык?» + изучать: какой язык вы изучаете? With говорить you'd ask «На каком языке вы говорите?»" });
FIX("a1-u-menya-est", 16, { en: "Masha has a friend." });
FIX("a1-mozhno-nado", 3, { q: "Ты устал. Тебе ___ отдохнуть." });

/* --- A2 --- */
FIX("a2-adjectives", 11, { en: "There is a blue sea there." });
FIX("a2-dative-verbs", 7, { en: "He promised his sister he would come." });
FIX("a2-connectors", 19, { q: "Он ___ не пришёл. (not yet)", en: "He hasn't come yet." });

/* --- B1 (2) --- */
FIX("b1-imperative", 12, { q: "___ (вставать, ты), пора в школу!", a: ["вставай", "встань"], e: "вставать → вставай (verbs in -авать keep -вай: давай, вставай). From встать you can also say «встань», but «вставай» is the usual everyday form." });
FIX("b1-sya-verbs", 11, { q: "Они всегда ___ .", o: ["улыбаются", "улыбают", "улыбаться"], e: "улыбаться exists only with -ся: они улыбаются.", en: "They always smile." });

/* --- B2 (2) --- */
FIX("b2-prefix-sya", 15, { q: "Я так ___ , что упал на диван. (на-…-ся: работать)", a: ["наработался", "наработалась"] });
FIX("b2-prefix-sya", 17, { q: "Я наконец ___ до бабушки. (до-…-ся: звонить)", a: ["дозвонился", "дозвонилась"] });

/* --- C1 (2) --- */
FIX("c1-collocations", 9, { o: ["высказать", "произнести", "заявить"] });
FIX("c1-complex-prepositions", 5, { en: "At the end of the report, the author drew conclusions." });
