/* ===== Illustrations for the Culture articles (flat SVG scenes, 400×220) ===== */
(function () {
  var N = "#13254A", B = "#2D6BEF", LB = "#A9C8FF", PB = "#E6F0FF", C = "#EE6A4D", PE = "#F7B58C", CR = "#FFF3E0",
      Y = "#F5C04A", G = "#3BAA7A", DG = "#1F7A55", W = "#FFFFFF", BR = "#9A5B3C", DBR = "#6B3B26";
  var uid = 0;
  function svg(inner, c1, c2) {
    var id = "cg" + (++uid);
    return '<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
      '<rect width="400" height="220" fill="url(#' + id + ')"/>' + inner + "</svg>";
  }
  function snow(n, seed) {
    var s = "", x = seed || 7;
    for (var i = 0; i < n; i++) { x = (x * 9301 + 49297) % 233280; var px = x % 400; x = (x * 9301 + 49297) % 233280; var py = x % 200; s += '<circle cx="' + px + '" cy="' + py + '" r="' + (1.5 + (i % 3)) + '" fill="#fff" opacity=".8"/>'; }
    return s;
  }
  function hills(c1, c2) { return '<path d="M0 170 Q80 140 170 165 T400 155 V220 H0Z" fill="' + c1 + '"/><path d="M0 190 Q120 165 230 188 T400 180 V220 H0Z" fill="' + c2 + '"/>'; }
  function cloud(x, y, s) { s = s || 1; return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')" fill="#fff" opacity=".9"><circle cx="0" cy="0" r="14"/><circle cx="16" cy="-6" r="18"/><circle cx="34" cy="0" r="13"/><rect x="-2" y="0" width="38" height="12" rx="6"/></g>'; }
  function fir(x, y, s, c) { s = s || 1; c = c || DG; return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><rect x="-4" y="0" width="8" height="14" fill="' + DBR + '"/><path d="M0 -70 L-22 -38 H-12 L-30 -10 H-16 L-36 0 H36 L16 -10 H30 L12 -38 H22Z" fill="' + c + '"/></g>'; }

  var ART = {
    "new-year": svg(snow(40, 3) + hills("#DCE8FB", "#F4F8FF") +
      fir(200, 190, 2, DG) +
      '<circle cx="186" cy="80" r="5" fill="' + C + '"/><circle cx="214" cy="110" r="5" fill="' + Y + '"/><circle cx="180" cy="140" r="5" fill="' + LB + '"/><circle cx="222" cy="158" r="5" fill="' + C + '"/><circle cx="196" cy="125" r="4" fill="#fff"/>' +
      '<path d="M200 38 l5 10 11 1-8 7 3 11-11-6-11 6 3-11-8-7 11-1z" fill="' + Y + '"/>' +
      '<rect x="118" y="168" width="34" height="28" rx="3" fill="' + C + '"/><rect x="132" y="168" width="6" height="28" fill="' + Y + '"/><rect x="250" y="172" width="30" height="24" rx="3" fill="' + B + '"/><rect x="262" y="172" width="6" height="24" fill="#fff"/>' +
      '<g transform="translate(330 70)"><circle r="30" fill="#fff" stroke="' + N + '" stroke-width="4"/><path d="M0 0 V-20 M0 0 L10 -14" stroke="' + N + '" stroke-width="4" stroke-linecap="round"/><text y="50" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">00:00</text></g>', "#1C3F8F", "#5B8DEF"),

    food: svg('<rect y="150" width="400" height="70" fill="#E9C9A6"/><rect y="150" width="400" height="8" fill="#D9B48C"/>' +
      '<ellipse cx="170" cy="160" rx="90" ry="22" fill="#fff"/><path d="M95 150 Q170 230 245 150Z" fill="#fff" stroke="#E5E5EA" stroke-width="2"/><ellipse cx="170" cy="150" rx="74" ry="16" fill="#B3263C"/><ellipse cx="180" cy="148" rx="16" ry="6" fill="#fff"/><path d="M150 146 q6 -4 10 0" stroke="' + G + '" stroke-width="3" fill="none"/><path d="M200 152 q6 -4 10 0" stroke="' + G + '" stroke-width="3" fill="none"/>' +
      '<path d="M250 112 L290 40" stroke="#C9CED8" stroke-width="6" stroke-linecap="round"/><ellipse cx="245" cy="118" rx="10" ry="7" fill="#C9CED8"/>' +
      '<path d="M290 175 q0 -40 40 -40 q40 0 40 40z" fill="#C6874E"/><path d="M300 160 q30 -10 60 0" stroke="#A9683A" stroke-width="3" fill="none"/>' +
      '<g fill="#FBEAD0" stroke="#E2C9A2" stroke-width="2"><path d="M40 185 q15 -22 30 0z"/><path d="M60 196 q15 -22 30 0z"/><path d="M28 200 q15 -22 30 0z"/></g>', "#FFE9D2", "#FFF6EC"),

    names: svg('<rect y="180" width="400" height="40" fill="#F2D7B5"/>' + [[90, 1.25, C], [170, 1.05, B], [236, .85, G], [288, .68, Y], [328, .52, C]].map(function (m) {
      return '<g transform="translate(' + m[0] + " 182) scale(" + m[1] + ')"><ellipse cx="0" cy="-40" rx="34" ry="42" fill="' + m[2] + '"/><circle cx="0" cy="-96" r="26" fill="' + m[2] + '"/><circle cx="0" cy="-94" r="17" fill="#FFE4CC"/><circle cx="-6" cy="-96" r="2.2" fill="' + N + '"/><circle cx="6" cy="-96" r="2.2" fill="' + N + '"/><circle cx="-9" cy="-89" r="3" fill="#F7A1A1"/><circle cx="9" cy="-89" r="3" fill="#F7A1A1"/><ellipse cx="0" cy="-36" rx="20" ry="22" fill="#fff" opacity=".9"/><circle cx="0" cy="-38" r="9" fill="' + m[2] + '"/><circle cx="0" cy="-38" r="4" fill="' + Y + '"/></g>';
    }).join(""), "#FFE3D6", "#FFF6F1"),

    "ty-vy": svg('<rect x="40" y="36" width="120" height="70" rx="20" fill="#fff"/><path d="M80 104 l-10 22 26 -22z" fill="#fff"/><text x="100" y="84" text-anchor="middle" font-size="40" font-weight="800" fill="' + B + '" font-family="Nunito,sans-serif">ты</text>' +
      '<rect x="240" y="36" width="120" height="70" rx="20" fill="' + N + '"/><path d="M320 104 l10 22 -26 -22z" fill="' + N + '"/><text x="300" y="84" text-anchor="middle" font-size="40" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">Вы</text>' +
      '<circle cx="120" cy="150" r="20" fill="#FFD9BF"/><rect x="96" y="172" width="48" height="60" rx="20" fill="' + C + '"/><circle cx="280" cy="150" r="20" fill="#E8B48F"/><rect x="256" y="172" width="48" height="60" rx="20" fill="' + B + '"/>' +
      '<path d="M140 196 Q200 180 260 196" stroke="#FFD9BF" stroke-width="12" fill="none" stroke-linecap="round"/>', "#DCEAFF", "#F6FAFF"),

    dacha: svg('<circle cx="330" cy="50" r="26" fill="' + Y + '"/>' + cloud(60, 50) + hills("#8FD3A8", "#5BB884") +
      '<rect x="150" y="100" width="110" height="80" fill="#C9844E"/><path d="M140 104 L205 56 L270 104Z" fill="' + C + '"/><rect x="190" y="138" width="26" height="42" fill="' + DBR + '"/><rect x="160" y="118" width="22" height="20" fill="' + PB + '" stroke="#fff" stroke-width="3"/><rect x="228" y="118" width="22" height="20" fill="' + PB + '" stroke="#fff" stroke-width="3"/>' +
      '<g stroke="#fff" stroke-width="3">' + [20, 34, 48, 62, 76, 90, 104, 118].map(function (x) { return '<line x1="' + x + '" y1="160" x2="' + x + '" y2="196"/>'; }).join("") + '<line x1="14" y1="172" x2="124" y2="172"/></g>' +
      '<g>' + [290, 316, 342, 368].map(function (x) { return '<circle cx="' + x + '" cy="186" r="8" fill="' + C + '"/><path d="M' + x + ' 178 v-10" stroke="' + DG + '" stroke-width="3"/>'; }).join("") + '</g>', "#9CC8FF", "#E6F3FF"),

    superstitions: svg('<circle cx="320" cy="56" r="30" fill="#FFF3C4"/><circle cx="332" cy="48" r="30" fill="#2A3D7A"/>' + snow(14, 11) +
      '<rect y="176" width="400" height="44" fill="#22305E"/>' +
      '<g transform="translate(130 176)"><ellipse cx="0" cy="-30" rx="34" ry="30" fill="#111827"/><circle cx="-24" cy="-66" r="20" fill="#111827"/><path d="M-38 -80 l2 -18 10 12z M-12 -82 l4 -18 6 14z" fill="#111827"/><circle cx="-30" cy="-68" r="3.5" fill="' + Y + '"/><circle cx="-18" cy="-68" r="3.5" fill="' + Y + '"/><path d="M32 -24 q30 -6 22 -40" stroke="#111827" stroke-width="8" fill="none" stroke-linecap="round"/></g>' +
      '<path d="M250 120 a34 34 0 1 1 60 0" stroke="' + Y + '" stroke-width="12" fill="none" stroke-linecap="round"/><g fill="' + N + '"><circle cx="254" cy="106" r="2.5"/><circle cx="262" cy="88" r="2.5"/><circle cx="280" cy="80" r="2.5"/><circle cx="298" cy="88" r="2.5"/><circle cx="306" cy="106" r="2.5"/></g>' +
      '<rect x="230" y="146" width="80" height="34" rx="6" fill="#B8864F"/><rect x="262" y="140" width="16" height="8" rx="3" fill="' + DBR + '"/>', "#2A3D7A", "#4A64B0"),

    may9: svg('<g fill="none" stroke-width="3" stroke-linecap="round">' + [[90, 60, C], [200, 40, Y], [310, 66, LB]].map(function (f) {
      var s = ""; for (var a = 0; a < 12; a++) { var r = a * Math.PI / 6; s += '<line x1="' + (f[0] + Math.cos(r) * 10).toFixed(1) + '" y1="' + (f[1] + Math.sin(r) * 10).toFixed(1) + '" x2="' + (f[0] + Math.cos(r) * 30).toFixed(1) + '" y2="' + (f[1] + Math.sin(r) * 30).toFixed(1) + '" stroke="' + f[2] + '"/>'; } return s;
    }).join("") + '</g>' +
      '<path d="M0 220 V160 h30 v-20 h24 v30 h30 v-50 l14 -16 14 16 v50 h26 v-26 h40 v40 h30 v-70 h8 v-14 h8 v14 h8 v70 h36 v-30 h30 v20 h40 v-40 h26 v50 h36 V220Z" fill="#0E1A3A"/>' +
      '<g transform="translate(320 220)"><path d="M0 0 q-6 -40 -2 -70" stroke="' + G + '" stroke-width="4" fill="none"/><circle cx="-2" cy="-76" r="12" fill="#D92B3A"/><path d="M14 0 q4 -40 14 -60" stroke="' + G + '" stroke-width="4" fill="none"/><circle cx="28" cy="-66" r="12" fill="#D92B3A"/></g>', "#1B2A5C", "#3B4F94"),

    literature: svg('<rect y="176" width="400" height="44" fill="#7A4A2E"/>' +
      '<rect x="80" y="150" width="160" height="26" rx="3" fill="' + B + '"/><rect x="92" y="124" width="140" height="26" rx="3" fill="' + C + '"/><rect x="72" y="98" width="150" height="26" rx="3" fill="' + G + '"/><rect x="100" y="72" width="120" height="26" rx="3" fill="' + Y + '"/>' +
      '<g fill="#fff" opacity=".7"><rect x="90" y="160" width="60" height="5"/><rect x="104" y="134" width="50" height="5"/><rect x="84" y="108" width="54" height="5"/><rect x="112" y="82" width="44" height="5"/></g>' +
      '<path d="M300 176 V100" stroke="#fff" stroke-width="0"/><rect x="286" y="120" width="28" height="56" rx="4" fill="' + CR + '"/><path d="M300 92 q12 14 0 26 q-12 -12 0 -26z" fill="' + Y + '"/><path d="M300 100 q5 7 0 14 q-5 -7 0 -14z" fill="' + C + '"/>' +
      '<path d="M330 172 Q350 90 380 60 Q362 120 340 172z" fill="#fff" stroke="' + LB + '" stroke-width="2"/>', "#2B2140", "#5A3F6E"),

    "idioms-life": svg('<rect x="40" y="40" width="150" height="70" rx="22" fill="#fff"/><path d="M80 108 l-8 22 26 -22z" fill="#fff"/><text x="115" y="84" text-anchor="middle" font-size="22" font-weight="800" fill="' + B + '" font-family="Nunito,sans-serif">Да ладно!</text>' +
      '<rect x="210" y="76" width="150" height="70" rx="22" fill="' + C + '"/><path d="M320 144 l10 22 -26 -22z" fill="' + C + '"/><text x="285" y="120" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">Ну давай!</text>' +
      '<rect x="80" y="150" width="110" height="48" rx="18" fill="' + N + '"/><text x="135" y="181" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">Пока!</text>', "#FFE8DE", "#FFF7F2"),

    maslenitsa: svg('<circle cx="200" cy="70" r="40" fill="' + Y + '"/><circle cx="200" cy="70" r="40" fill="none" stroke="#FFE08A" stroke-width="10" opacity=".6"/>' + hills("#F2F6FF", "#fff") +
      '<rect x="80" y="150" width="240" height="14" rx="7" fill="#C9CED8"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<ellipse cx="200" cy="' + (146 - i * 9) + '" rx="' + (74 - i * 2) + '" ry="10" fill="' + (i % 2 ? "#F0B357" : "#E59E3C") + '"/>'; }).join("") +
      '<path d="M170 104 q30 -12 60 0" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/>' +
      '<g transform="translate(330 200)"><path d="M0 0 V-90" stroke="' + BR + '" stroke-width="5"/><path d="M-20 -60 L20 -60" stroke="' + BR + '" stroke-width="5"/><circle cx="0" cy="-96" r="13" fill="#F3D8A8"/><path d="M-13 -100 q13 -18 26 0" fill="' + C + '"/><path d="M-18 -62 L-28 -10 H28 L18 -62Z" fill="' + C + '"/><path d="M-18 -40 H18" stroke="' + Y + '" stroke-width="4"/></g>', "#FFC98A", "#FFF1DF"),

    tea: svg('<rect y="172" width="400" height="48" fill="#E9C9A6"/>' +
      '<g transform="translate(120 172)"><path d="M-30 0 h60 l-8 -14 h-44z" fill="#B8862F"/><path d="M-40 -14 q0 -66 40 -76 q40 10 40 76z" fill="' + Y + '"/><rect x="-46" y="-56" width="92" height="10" rx="5" fill="#B8862F"/><path d="M-8 -90 h16 l-4 -14 h-8z" fill="#B8862F"/><path d="M40 -40 h18 v8 h-18" fill="#B8862F"/><circle cx="-18" cy="-28" r="5" fill="#fff" opacity=".6"/></g>' +
      '<g transform="translate(260 172)"><path d="M-22 0 h44 l4 -56 h-52z" fill="#fff" opacity=".85"/><path d="M-20 -6 h40 l3 -40 h-46z" fill="#B5592C"/><path d="M-28 -2 h56 v-8 h-56z M-26 -56 h52 v8 h-52z" fill="#C9CED8"/><path d="M26 -46 q22 6 2 30" stroke="#C9CED8" stroke-width="6" fill="none"/><circle cx="6" cy="-38" r="9" fill="' + Y + '" stroke="#fff" stroke-width="2"/></g>' +
      '<path d="M254 104 q-8 -14 0 -28 M268 104 q8 -14 0 -28" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>' +
      '<g transform="translate(340 172)"><ellipse cx="0" cy="-6" rx="30" ry="8" fill="#fff"/><path d="M-22 -10 q22 -26 44 0z" fill="' + C + '"/></g>', "#FFDDC2", "#FFF4EA"),

    banya: svg('<rect width="400" height="220" fill="#7A4A2E" opacity=".25"/>' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<rect x="0" y="' + (i * 36) + '" width="400" height="34" fill="' + (i % 2 ? "#B5784C" : "#A86C42") + '"/>'; }).join("") +
      '<rect x="40" y="140" width="190" height="20" rx="4" fill="#D9A46E"/><rect x="40" y="96" width="190" height="20" rx="4" fill="#D9A46E" opacity=".9"/>' +
      '<g transform="translate(310 190)"><rect x="-40" y="-30" width="80" height="30" fill="#4A4A55"/><ellipse cx="0" cy="-34" rx="44" ry="12" fill="#5D5D6B"/>' + [-26, -8, 10, 26].map(function (x) { return '<circle cx="' + x + '" cy="-40" r="9" fill="#8A8A96"/>'; }).join("") + '</g>' +
      '<g fill="#fff" opacity=".55"><circle cx="300" cy="120" r="20"/><circle cx="320" cy="96" r="24"/><circle cx="296" cy="72" r="18"/><circle cx="324" cy="52" r="14"/></g>' +
      '<g transform="translate(130 70) rotate(-25)"><rect x="-4" y="0" width="8" height="40" rx="3" fill="' + DBR + '"/>' + [-20, -10, 0, 10, 20].map(function (a) { return '<ellipse cx="' + (a * .8) + '" cy="-18" rx="10" ry="22" fill="' + G + '" transform="rotate(' + a + ' 0 0)"/>'; }).join("") + '</g>' +
      '<g transform="translate(70 186)"><path d="M-20 0 h40 l-4 -28 h-32z" fill="#C88A55"/><rect x="-22" y="-20" width="44" height="4" fill="' + DBR + '"/></g>', "#A86C42", "#C08453"),

    guests: svg('<rect x="0" y="0" width="400" height="220" fill="#FFF1E4"/><rect x="0" y="0" width="400" height="140" fill="#F7D9C0"/>' +
      '<rect x="40" y="20" width="90" height="100" rx="4" fill="#9CC8FF"/><path d="M85 20 V120 M40 70 H130" stroke="#fff" stroke-width="5"/>' +
      '<rect x="230" y="28" width="96" height="140" rx="4" fill="' + BR + '"/><circle cx="314" cy="100" r="4" fill="' + Y + '"/>' +
      '<rect x="150" y="160" width="230" height="12" fill="' + C + '"/>' +
      '<g transform="translate(110 196)"><ellipse rx="34" ry="9" fill="' + B + '"/><ellipse cx="-16" cy="-6" rx="16" ry="8" fill="' + B + '"/></g><g transform="translate(180 196)"><ellipse rx="34" ry="9" fill="' + B + '"/><ellipse cx="16" cy="-6" rx="16" ry="8" fill="' + B + '"/></g>' +
      '<g transform="translate(360 120)"><path d="M0 40 V0 M-8 40 l8 -34 M8 40 l-8 -34" stroke="' + G + '" stroke-width="3"/><circle cx="0" cy="-4" r="9" fill="' + C + '"/><circle cx="-10" cy="8" r="9" fill="' + C + '"/><circle cx="10" cy="8" r="9" fill="' + C + '"/></g>' +
      '<text x="278" y="62" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">Добро</text><text x="278" y="82" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">пожаловать!</text>', "#F7D9C0", "#FFF1E4"),

    birthdays: svg('<g>' + [[60, 50, C], [110, 30, Y], [300, 40, B], [350, 70, G]].map(function (b) { return '<ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="22" ry="27" fill="' + b[2] + '"/><path d="M' + b[0] + " " + (b[1] + 27) + " q-6 30 4 60" + '" stroke="#fff" stroke-width="2" fill="none"/>'; }).join("") + '</g>' +
      '<rect y="186" width="400" height="34" fill="#F2D7B5"/><ellipse cx="200" cy="186" rx="110" ry="14" fill="#fff"/>' +
      '<rect x="120" y="130" width="160" height="52" rx="10" fill="' + C + '"/><rect x="140" y="92" width="120" height="44" rx="10" fill="#F8B4A6"/><path d="M120 150 q20 12 40 0 t40 0 t40 0 t40 0" stroke="#fff" stroke-width="6" fill="none"/><path d="M140 108 q15 10 30 0 t30 0 t30 0 t30 0" stroke="#fff" stroke-width="5" fill="none"/>' +
      [170, 200, 230].map(function (x) { return '<rect x="' + (x - 4) + '" y="66" width="8" height="26" rx="3" fill="' + B + '"/><path d="M' + x + ' 52 q8 8 0 14 q-8 -6 0 -14z" fill="' + Y + '"/>'; }).join("") + snow(10, 5).replace(/#fff/g, Y), "#E7EEFF", "#FFF4F7"),

    metro: svg('<path d="M0 0 H400 V90 Q200 -10 0 90Z" fill="#E5C77A"/>' +
      '<path d="M0 90 Q200 -10 400 90" fill="none" stroke="#C9A24C" stroke-width="10"/>' + [80, 200, 320].map(function (x) { return '<g transform="translate(' + x + ' 30)"><path d="M0 0 v14" stroke="' + N + '" stroke-width="2"/><circle cy="22" r="10" fill="#FFF3C4"/><circle cy="22" r="16" fill="#FFF3C4" opacity=".35"/></g>'; }).join("") +
      '<rect y="190" width="400" height="30" fill="#D9D3C7"/>' +
      '<rect x="20" y="110" width="360" height="72" rx="24" fill="' + B + '"/><rect x="20" y="168" width="360" height="14" fill="#1F4FB8"/>' + [60, 130, 200, 270].map(function (x) { return '<rect x="' + x + '" y="124" width="50" height="30" rx="6" fill="' + PB + '"/>'; }).join("") +
      '<rect x="340" y="124" width="30" height="40" rx="6" fill="' + PB + '"/><circle cx="350" cy="174" r="4" fill="' + Y + '"/>' +
      '<g transform="translate(46 70)"><circle r="16" fill="#D92B3A"/><text y="7" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">М</text></g>', "#F0E2C0", "#FBF4E4"),

    "trans-siberian": svg('<path d="M0 130 L60 70 L110 120 L170 50 L240 125 L300 80 L400 130 V220 H0Z" fill="#B9CBEA"/><path d="M150 70 L170 50 L190 72 Z M280 98 L300 80 L318 96Z" fill="#fff"/>' +
      [20, 60, 100, 330, 370].map(function (x, i) { return fir(x, 170 + (i % 2) * 6, .7, i % 2 ? DG : "#2E8B60"); }).join("") +
      '<rect y="182" width="400" height="38" fill="#7E8C9E"/><g stroke="#4A5566" stroke-width="3">' + Array.apply(null, Array(20)).map(function (_, i) { return '<line x1="' + (i * 21) + '" y1="190" x2="' + (i * 21 + 8) + '" y2="204"/>'; }).join("") + '</g>' +
      '<g transform="translate(120 140)"><rect x="0" y="0" width="70" height="40" rx="8" fill="' + C + '"/><rect x="74" y="0" width="70" height="40" rx="8" fill="' + B + '"/><rect x="148" y="-6" width="80" height="46" rx="10" fill="' + N + '"/><path d="M228 6 q24 0 24 34 h-24z" fill="' + N + '"/>' +
      [8, 30, 82, 104].map(function (x) { return '<rect x="' + x + '" y="8" width="16" height="12" rx="2" fill="' + PB + '"/>'; }).join("") + '<rect x="160" y="4" width="30" height="16" rx="3" fill="' + PB + '"/>' +
      [16, 54, 90, 128, 170, 212].map(function (x) { return '<circle cx="' + x + '" cy="42" r="7" fill="#222"/>'; }).join("") + '</g>' +
      '<g fill="#fff" opacity=".8"><circle cx="356" cy="120" r="9"/><circle cx="372" cy="104" r="12"/><circle cx="390" cy="84" r="14"/></g>', "#7FA8E6", "#DCE8FA"),

    music: svg('<g transform="translate(110 206) rotate(-12) scale(.85)"><path d="M0 0 L-60 -6 L-10 -120 Z" fill="#C88A55"/><path d="M-10 -120 L20 -200" stroke="' + DBR + '" stroke-width="10" stroke-linecap="round"/><circle cx="-24" cy="-40" r="9" fill="' + DBR + '"/><path d="M-8 -6 L12 -190 M-20 -6 L4 -192 M-32 -6 L-4 -194" stroke="#fff" stroke-width="1.2" opacity=".8"/></g>' +
      '<g fill="' + N + '"><circle cx="230" cy="120" r="12"/><rect x="238" y="50" width="5" height="70"/><path d="M243 50 q24 10 18 34 q-4 -18 -18 -20z"/><circle cx="290" cy="90" r="12"/><circle cx="340" cy="80" r="12"/><rect x="298" y="20" width="5" height="70"/><rect x="348" y="10" width="5" height="70"/><rect x="298" y="10" width="55" height="10" transform="rotate(-11 298 20)"/></g>' +
      '<path d="M190 170 q60 -30 200 -10" stroke="' + C + '" stroke-width="3" fill="none"/><path d="M190 182 q60 -30 200 -10" stroke="' + C + '" stroke-width="3" fill="none" opacity=".5"/>', "#D9E6FF", "#F6F9FF"),

    "ballet-theatre": svg('<rect width="400" height="220" fill="#5A0E1E"/>' +
      '<path d="M0 0 H140 Q120 110 150 220 H0Z" fill="#B3263C"/><path d="M400 0 H260 Q280 110 250 220 H400Z" fill="#B3263C"/><path d="M0 0 H400 V26 Q300 46 200 30 Q100 46 0 26Z" fill="#8E1A2D"/>' +
      '<g stroke="#8E1A2D" stroke-width="3" opacity=".6"><path d="M30 0 Q22 110 34 220"/><path d="M70 0 Q60 110 76 220"/><path d="M110 0 Q100 110 116 220"/><path d="M370 0 Q378 110 366 220"/><path d="M330 0 Q340 110 324 220"/><path d="M290 0 Q300 110 284 220"/></g>' +
      '<ellipse cx="200" cy="200" rx="70" ry="10" fill="#FFF3C4" opacity=".35"/>' +
      '<g transform="translate(200 198)"><path d="M0 0 L4 -50 M-2 -50 L-30 -18" stroke="#FFE4CC" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="-58" rx="34" ry="8" fill="#fff"/><path d="M-10 -58 L-6 -90 H6 L10 -58Z" fill="#fff"/><circle cx="0" cy="-100" r="9" fill="#FFE4CC"/><circle cx="2" cy="-108" r="6" fill="' + DBR + '"/><path d="M-4 -88 L-30 -116 M4 -88 L30 -118" stroke="#FFE4CC" stroke-width="5" stroke-linecap="round"/></g>' +
      '<path d="M200 36 l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="' + Y + '"/>', "#5A0E1E", "#5A0E1E"),

    cartoons: svg('<rect x="70" y="40" width="200" height="150" rx="24" fill="' + BR + '"/><rect x="88" y="58" width="150" height="114" rx="16" fill="#BFE3FF"/>' +
      '<circle cx="250" cy="80" r="8" fill="' + Y + '"/><circle cx="250" cy="108" r="8" fill="' + Y + '"/><path d="M130 40 L110 14 M170 40 L190 14" stroke="' + N + '" stroke-width="4" stroke-linecap="round"/><rect x="90" y="190" width="14" height="14" fill="' + DBR + '"/><rect x="236" y="190" width="14" height="14" fill="' + DBR + '"/>' +
      '<g fill="#fff"><circle cx="130" cy="100" r="10"/><circle cx="146" cy="96" r="13"/><circle cx="162" cy="102" r="9"/></g><circle cx="200" cy="90" r="14" fill="' + Y + '"/><path d="M88 150 Q140 122 238 148 V172 H88Z" fill="#7CCB91"/>' +
      '<g transform="translate(330 120)"><circle r="40" fill="' + N + '"/><circle r="10" fill="#fff"/>' + [0, 1, 2, 3, 4].map(function (i) { var a = i * 1.2566; return '<circle cx="' + (Math.cos(a) * 24).toFixed(1) + '" cy="' + (Math.sin(a) * 24).toFixed(1) + '" r="9" fill="#fff" opacity=".85"/>'; }).join("") + '</g>' +
      '<path d="M296 168 q40 30 90 10" stroke="' + N + '" stroke-width="10" fill="none" stroke-dasharray="10 6"/>', "#FFF0C9", "#FFF9EC"),

    "march-8": svg('<g transform="translate(200 212)">' + [[-40, -110, "#E8486A"], [-10, -130, C], [24, -116, "#E8486A"], [52, -96, "#F27C9A"], [-64, -88, C]].map(function (f) {
      return '<path d="M0 0 Q' + (f[0] / 2) + " " + (f[1] / 2) + " " + f[0] + " " + (f[1] + 20) + '" stroke="' + G + '" stroke-width="4" fill="none"/><path d="M' + (f[0] - 14) + " " + (f[1] + 4) + " q0 -26 14 -26 q14 0 14 26 q-14 18 -28 0z" + '" fill="' + f[2] + '"/><path d="M' + f[0] + " " + (f[1] - 20) + " v18" + '" stroke="#fff" stroke-width="2" opacity=".5"/>';
    }).join("") + '<path d="M-30 -30 q-30 -10 -40 10 q30 0 40 -10z M30 -40 q30 -14 44 4 q-30 4 -44 -4z" fill="' + G + '"/><path d="M-34 -2 L0 -40 L34 -2Z" fill="#fff" opacity=".9"/><path d="M-34 -2 L0 -40 L34 -2" stroke="' + PB + '" stroke-width="2" fill="none"/></g>' +
      '<g fill="' + Y + '">' + [[70, 60], [84, 50], [96, 64], [80, 74], [60, 80], [320, 50], [334, 62], [318, 72], [344, 46], [306, 60]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7"/>'; }).join("") + '</g>' +
      '<path d="M80 74 q-10 30 -40 60 M320 72 q14 30 40 54" stroke="' + G + '" stroke-width="3" fill="none"/>' +
      '<text x="350" y="196" text-anchor="middle" font-size="40" font-weight="800" fill="#fff" font-family="Nunito,sans-serif" opacity=".9">8</text>', "#FFD3DE", "#FFF2F5"),

    nature: svg('<circle cx="70" cy="50" r="22" fill="#FFF3C4"/>' + cloud(140, 40, .8) +
      '<path d="M210 140 L290 40 L370 140Z" fill="#6B5B73"/><path d="M276 58 L290 40 L304 58 q-7 6 -14 0 q-7 6 -14 0z" fill="#fff"/><path d="M284 40 q6 -20 -4 -34 M296 40 q10 -14 6 -30" stroke="#C9CED8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M0 140 L60 80 L110 120 L160 70 L220 140Z" fill="#8BA6D1"/><path d="M50 90 L60 80 L72 92 Z M150 80 L160 70 L172 82Z" fill="#fff"/>' +
      '<rect y="138" width="400" height="82" fill="#3F7FD9"/><path d="M0 138 h400" stroke="#9CC8FF" stroke-width="3"/><g stroke="#9CC8FF" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M40 166 h40 M140 182 h60 M260 160 h50 M320 196 h50"/></g>' +
      [14, 36, 360, 384].map(function (x, i) { return fir(x, 150, .55, i % 2 ? DG : "#2E8B60"); }).join(""), "#9CC8FF", "#E6F3FF"),

    smile: svg('<g transform="translate(130 120)"><circle r="56" fill="' + Y + '"/><circle cx="-18" cy="-12" r="6" fill="' + N + '"/><circle cx="18" cy="-12" r="6" fill="' + N + '"/><path d="M-18 22 H18" stroke="' + N + '" stroke-width="6" stroke-linecap="round"/></g>' +
      '<path d="M200 118 h20 m-10 -10 l10 10 -10 10" stroke="' + N + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g transform="translate(290 120)"><circle r="56" fill="' + Y + '"/><path d="M-26 -12 q8 -10 16 0 M10 -12 q8 -10 16 0" stroke="' + N + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-26 12 q26 30 52 0z" fill="' + N + '"/><circle cx="-32" cy="8" r="7" fill="#F7A1A1"/><circle cx="32" cy="8" r="7" fill="#F7A1A1"/></g>' +
      '<path d="M330 48 c-6 -14 -26 -10 -18 6 l18 18 18 -18 c8 -16 -12 -20 -18 -6z" fill="' + C + '"/>', "#E2ECFF", "#F7FAFF"),

    "russian-world": svg('<g transform="translate(200 116)"><circle r="76" fill="#3F7FD9"/><path d="M-50 -40 q20 -20 46 -10 q10 20 -10 30 q-24 4 -20 30 q-20 -10 -16 -50z M10 -60 q40 0 56 30 q-10 20 -30 10 q-20 -10 -26 -40z M-10 20 q30 -10 40 20 q-10 30 -30 34 q-14 -20 -10 -54z" fill="#7CCB91"/><circle r="76" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/></g>' +
      [[70, 46, "Привет!", C], [330, 52, "Привет!", B], [62, 176, "Как дела?", G], [336, 180, "Отлично!", N]].map(function (b) {
        return '<g transform="translate(' + b[0] + " " + b[1] + ')"><rect x="-52" y="-18" width="104" height="36" rx="16" fill="' + b[3] + '"/><text y="6" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">' + b[2] + "</text></g>";
      }).join(""), "#DCEAFF", "#F6FAFF")
  };
  RWA.CULTURE_ART = ART;
})();
