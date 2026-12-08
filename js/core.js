/* Russian with Amina — data helpers.
   To add exercises, open a file in /data and use:
   M("question with ___", ["correct", "wrong", "wrong"], "explanation")   multiple choice (correct answer FIRST, it is shuffled automatically)
   I("question with ___ (hint)", "answer" or ["answer", "alternative"], "explanation")   type the word
   O("Full correct sentence.", "English translation", ["alternative order"])   build the sentence
   C("front (Russian)", "back (translation)")   flashcard
*/
window.RWA = { topics: [], texts: [] };
function topic(d) { RWA.topics.push(d); }
/* Reading texts: [word|case] marks a noun in that case (nom gen dat acc ins pre) */
function READ(d) { RWA.texts.push(d); }
/* Listening: lines = [["A", "Реплика."], ...]; who = { A: "f", B: "m" } (female / male voice) */
function LISTEN(d) { (RWA.listen = RWA.listen || []).push(d); }
/* Level tests: TEST({ level, reading: {...}, listening: {...}, writing: {...} }) — see data/tests-*.js */
function TEST(d) { (RWA.tests = RWA.tests || {})[d.level] = d; }
function M(q, o, e) { return { t: "mc", q: q, o: o, e: e || "" }; }
function I(q, a, e) { return { t: "in", q: q, a: [].concat(a), e: e || "" }; }
function O(s, tr, alts) { return { t: "order", s: s, tr: tr || "", alts: alts || [] }; }
function C(f, b) { return { t: "card", f: f, b: b }; }
/* word card with an example: W("слово", "word", "Пример с этим словом.", "An example with this word.") */
function W(f, b, x, xe) { return { t: "card", f: f, b: b, x: x, xe: xe }; }
/* examples for older word decks, in the same order as their cards: EXAMPLES("deck-id", [["Пример.", "Example."], ...]) */
function EXAMPLES(id, list) { (RWA.examples = RWA.examples || {})[id] = list; }

/* Order of topics inside each level (teaching sequence). Move an id up or down to change the order.
   New topics that are not in this list appear at the end of their level. */
RWA.order = [
  /* A1 */ "a1-alphabet", "a1-greetings", "a1-pronouns", "a1-kto-chto", "a1-gender", "a1-plural", "a1-possessive", "a1-demonstratives",
  "a1-present", "a1-languages", "a1-prepositional", "a1-numbers", "a1-family", "a1-about-me", "a1-professions",
  "a1-countries", "a1-clothes", "a1-food", "a1-school",
  /* A2 */ "a2-adjectives", "a2-adverbs", "a2-prep-adjectives", "a2-ova-verbs", "a2-want-can", "a2-study-verbs",
  "a2-accusative", "a2-past", "a2-whose", "a2-genitive", "a2-gde-kuda", "a2-dative", "a2-dative-verbs", "a2-like-love",
  "a2-short-forms", "a2-instrumental", "a2-motion", "a2-future", "a2-connectors", "a2-city", "a2-shopping", "a2-work", "a2-airport", "a2-vacation"
];

/* ===== Theory helpers =====
   theory("topic-id", [ H("Heading"), P("text"), TBL([...headers], [[row], [row]]), ... ]);
   In Russian words, wrap endings in <b>…</b> to highlight them: книг<b>а</b>. */
RWA.theory = {};
function theory(id, blocks) { RWA.theory[id] = blocks.join(""); }
function H(t) { return "<h3>" + t + "</h3>"; }
function P(t) { return "<p>" + t + "</p>"; }
function TBL(head, rows) {
  return '<div class="tt-wrap"><table class="tt"><thead><tr>' + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") +
    "</tr></thead><tbody>" + rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") +
    "</tbody></table></div>";
}
function NOTE(t) { return '<div class="box note"><span>💡</span><div>' + t + "</div></div>"; }
function WARN(t) { return '<div class="box warn"><span>⚠️</span><div>' + t + "</div></div>"; }
function CARDS(list) { return '<div class="tcards">' + list.map(function (c) { return '<div class="tcard"><h4>' + c[0] + "</h4><p>" + c[1] + "</p></div>"; }).join("") + "</div>"; }
function FLOW(steps) { return '<div class="flow">' + steps.map(function (s) { return '<div class="step"><span>' + s + "</span></div>"; }).join('<div class="arrow">→</div>') + "</div>"; }
function EX(pairs) { return '<ul class="ex">' + pairs.map(function (p) { return '<li><span class="ru">' + p[0] + '</span><span class="en">' + (p[1] || "") + "</span></li>"; }).join("") + "</ul>"; }
function CHIPS(words) { return '<div class="wchips">' + words.map(function (w) { return "<span>" + w + "</span>"; }).join("") + "</div>"; }

/* Case colours for topics in the levels that are about cases (they get a coloured frame) */
RWA.caseOf = {
  "a1-prepositional": "pre", "a2-prep-adjectives": "pre", "a2-accusative": "acc", "a2-genitive": "gen", "a2-whose": "gen",
  "a2-dative": "dat", "a2-dative-verbs": "dat", "a2-instrumental": "ins", "a2-gde-kuda": "all", "b2-government": "all", "b2-numerals": "gen"
};
