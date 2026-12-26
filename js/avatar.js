/* Russian with Amina — cartoon figure of Amina (2D cartoon style, drawn in SVG).
   RWA_AVATAR() returns the SVG as a string (transparent background, viewBox 200 × 290). */
window.RWA_AVATAR = function (opt) {
  opt = opt || {};
  var OL = "#2B1E1E", HAIR = "#3D2418", HAIR_S = "#2C1810", HAIR_L = "#7A4A33", SKIN = "#F7D0B5", SKIN_S = "#EBB89A",
      TOP = "#1B1B22", JEANS = "#8DB6E4", JEANS_D = "#6A95C8";
  var ow = 'stroke="' + OL + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';

  function bumpy(pts, cx, cy, k) {
    var d = "M" + pts[0][0] + " " + pts[0][1];
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = mx - cx, ny = my - cy, L = Math.sqrt(nx * nx + ny * ny) || 1;
      d += " Q" + (mx + nx / L * k).toFixed(1) + " " + (my + ny / L * k).toFixed(1) + " " + b[0] + " " + b[1];
    }
    return d + " Z";
  }
  /* a ringlet lock: tight scalloped edges + curved bands, like a spiral curl */
  function lock(x, y, len, w) {
    var step = 7, n = Math.round(len / step), h = len / n, L = "M" + x + " " + y, R = "", bands = "", i, yy;
    for (i = 1; i <= n; i++) { yy = y + i * h; var sw = (i % 2 ? 1.5 : -1.5); L += " Q" + (x - w / 2 - 4 + sw) + " " + (yy - h / 2) + " " + (x - w / 2 + sw * 0.6) + " " + yy; }
    L += " Q" + x + " " + (y + len + 7) + " " + (x + w / 2) + " " + (y + len);
    for (i = n - 1; i >= 0; i--) { yy = y + i * h; var sw2 = (i % 2 ? -1.5 : 1.5); R += " Q" + (x + w / 2 + 4 + sw2) + " " + (yy + h / 2) + " " + (x + w / 2 + sw2 * 0.6) + " " + yy; }
    for (i = 1; i < n; i++) {
      yy = y + i * h + 1; var d = i % 2 ? 1 : -1;
      bands += '<path d="M' + (x - w / 2 + 1.5) + " " + (yy - 2 * d) + " Q" + x + " " + (yy + 5 * d) + " " + (x + w / 2 - 1.5) + " " + (yy + 1.5 * d) + '" fill="none" stroke="' + OL + '" stroke-width="1.5" stroke-linecap="round"/>' +
               '<path d="M' + (x - w / 4) + " " + (yy - 0.5 * d + 2.5) + " Q" + x + " " + (yy + 3 * d + 2.5) + " " + (x + w / 4) + " " + (yy + 1 * d + 2.5) + '" fill="none" stroke="' + HAIR_L + '" stroke-width="1.6" stroke-linecap="round"/>';
    }
    return '<path d="' + L + R + ' Z" fill="' + HAIR + '" ' + ow + '/>' + bands;
  }
  /* limbs: draw every stroke twice (dark outline, then skin) so arm, palm and fingers merge cleanly */
  function limb(segs) {
    var a = "", b = "";
    segs.forEach(function (s) {
      a += '<path d="' + s[0] + '" fill="none" stroke="' + OL + '" stroke-width="' + (s[1] + 3.8) + '" stroke-linecap="butt" stroke-linejoin="round"/>';
      b += '<path d="' + s[0] + '" fill="none" stroke="' + SKIN + '" stroke-width="' + s[1] + '" stroke-linecap="butt" stroke-linejoin="round"/>';
    });
    return a + b;
  }
  /* a flowing curly strand: wavy centre line, tapering width, curled end */
  function strand(x0, y0, len, w, amp, period, phase, fill, inner) {
    var N = 28, Lp = [], Rp = [], C = [], i;
    for (i = 0; i <= N; i++) {
      var t = i / N, y = y0 + len * t, cx = x0 + amp * Math.sin(2 * Math.PI * (y - y0) / period + phase) * Math.min(1, t * 3 + 0.25);
      var hw = w / 2 * (1 - 0.45 * t);
      Lp.push([cx - hw, y]); Rp.push([cx + hw, y]); C.push([cx, y]);
    }
    var e = C[N], d = "M" + Lp.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L");
    d += " Q" + e[0].toFixed(1) + " " + (e[1] + w * 0.9).toFixed(1) + " " + Rp[N][0].toFixed(1) + " " + Rp[N][1].toFixed(1);
    for (i = N - 1; i >= 0; i--) d += " L" + Rp[i][0].toFixed(1) + " " + Rp[i][1].toFixed(1);
    var c = "M" + C.slice(2, N - 1).map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L");
    var dir = Math.cos(2 * Math.PI * len / period + phase) > 0 ? 1 : -1;
    c += " q" + (dir * 4) + " 5 " + (dir * 1) + " 7 q" + (-dir * 3) + " 1 " + (-dir * 2.5) + " -2.5";
    return '<path d="' + d + ' Z" fill="' + (fill || HAIR) + '" ' + ow + '/>' +
      '<path d="' + c + '" fill="none" stroke="' + (inner || HAIR_L) + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* a natural cartoon hand (drawn pointing down, wrist at 0,0) */
  var HAND = "M-10 0 C-12 10 -13 18 -12 24 C-12.5 30 -12 36 -9.5 37 C-7 38 -6.5 34 -6.5 29 C-6.6 36 -5.8 42 -3 42.5 C-0.4 43 0 38 -0.2 31 " +
    "C0 39 1 45 3.6 45 C6.2 45 6.4 39 6 31 C6.6 38 8 42.5 10.4 42 C12.8 41.5 12.4 35 11.4 28 C12 24 13 20 15.5 22 " +
    "C18.5 25 21 27 21.5 24 C22 21 18 15 15 11 C13 8 11 4 10 0 Z";
  function hand(x, y, sc, rot, flip) {
    var tf = 'transform="translate(' + x + " " + y + ") rotate(" + rot + ") scale(" + (flip ? -sc : sc) + " " + sc + ')"';
    return '<path d="' + HAND + '" fill="' + SKIN + '" ' + tf + '/>' +
      '<rect x="-8" y="-4" width="16" height="6" fill="' + SKIN + '" ' + tf + '/>' +
      '<path d="' + HAND.replace(" Z", "") + '" fill="none" stroke="' + OL + '" stroke-width="' + (1.9 / sc).toFixed(2) + '" stroke-linejoin="round" stroke-linecap="round" ' + tf + '/>';
  }
  /* one finger: a rounded capsule, rotated around its base */
  function finger(x, y, len, ang, w) {
    w = w || 3.7;
    return '<rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + len + '" rx="' + w / 2 + '" fill="' + SKIN + '" ' + ow +
      ' transform="rotate(' + ang + ' ' + x + ' ' + y + ')"/>';
  }
  /* fashion-doll eye: big almond shape, winged liner, lashes growing from the lid line, eyeshadow */
  function eye(cx) {
    var s = cx < 100 ? -1 : 1, outer = cx + s * 12.5, inner = cx - s * 10.5, id = cx < 100 ? "avEyeL" : "avEyeR";
    var cX = cx, cY = 67, y0 = 80, y2 = 81;
    function q(t) { var a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t; return [a * outer + b * cX + c * inner, a * y0 + b * cY + c * y2]; }
    var almond = "M" + outer + " " + y0 + " Q" + cX + " " + cY + " " + inner + " " + y2 + " Q" + cx + " 89.5 " + outer + " " + y0 + " Z";
    var lashes = "";
    [[0.1, 4.6, -2.2], [0.24, 4.4, -3.6], [0.4, 3, -4.4], [0.56, 1.6, -4.2]].forEach(function (l) {
      var p = q(l[0]); lashes += "M" + p[0].toFixed(1) + " " + p[1].toFixed(1) + " q" + (s * l[1] * 0.3).toFixed(1) + " " + (l[2] * 0.7).toFixed(1) + " " + (s * l[1]).toFixed(1) + " " + l[2] + " ";
    });
    return '<g class="av-eye" style="transform-origin:' + cx + 'px 80px">' +
      '<path d="M' + (outer + s * 2) + " " + (y0 - 1) + " Q" + cX + " " + (cY - 7) + " " + (inner - s) + " " + (y2 - 1) + " Q" + cX + " " + (cY + 1) + " " + (outer + s * 2) + " " + (y0 - 1) + ' Z" fill="#B77F86" opacity=".5"/>' +
      '<clipPath id="' + id + '"><path d="' + almond + '"/></clipPath>' +
      '<path d="' + almond + '" fill="#fff"/>' +
      '<g clip-path="url(#' + id + ')"><circle cx="' + cx + '" cy="80" r="6.6" fill="#5C2F1B"/><circle cx="' + cx + '" cy="80" r="6.6" fill="none" stroke="#2B140B" stroke-width="1.1"/>' +
      '<circle cx="' + cx + '" cy="80.3" r="3" fill="#1A0D07"/><circle cx="' + (cx + 2) + '" cy="77.4" r="1.7" fill="#fff"/><circle cx="' + (cx - 2.2) + '" cy="82.8" r=".7" fill="#fff"/>' +
      '<path d="M' + (outer + s * 2) + " " + y0 + " Q" + cX + " " + (cY + 1) + " " + (inner - s) + " " + y2 + " L" + (inner - s) + " 70 L" + (outer + s * 2) + ' 70 Z" fill="#E7B9A3" opacity=".35"/></g>' +
      '<path d="M' + outer + " " + (y0 + 0.2) + " Q" + cX + " " + (cY - 0.6) + " " + inner + " " + y2 + '" fill="none" stroke="' + OL + '" stroke-width="2.9" stroke-linecap="round"/>' +
      '<path d="M' + (outer - s * 1.5) + " " + (y0 - 0.4) + " Q" + (outer + s * 2) + " " + (y0 - 0.2) + " " + (outer + s * 3.6) + " " + (y0 - 2) + '" fill="none" stroke="' + OL + '" stroke-width="2.3" stroke-linecap="round"/>' +
      '<path d="' + lashes + '" fill="none" stroke="' + OL + '" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path d="M' + (outer - s * 1.5) + " " + (y0 + 1) + " Q" + cx + " 90 " + inner + " " + (y2 + 0.8) + '" fill="none" stroke="' + OL + '" stroke-width=".9" opacity=".7"/></g>';
  }
  function sparkle(x, y, r) {
    return '<path d="M' + x + " " + (y - r) + " Q" + (x + r * 0.18) + " " + (y - r * 0.18) + " " + (x + r) + " " + y + " Q" + (x + r * 0.18) + " " + (y + r * 0.18) + " " + x + " " + (y + r) +
      " Q" + (x - r * 0.18) + " " + (y + r * 0.18) + " " + (x - r) + " " + y + " Q" + (x - r * 0.18) + " " + (y - r * 0.18) + " " + x + " " + (y - r) + ' Z" fill="#fff" stroke="#B9C2D2" stroke-width=".6"/>';
  }
  /* moods for different screens: "happy" (closed smiling eyes, open smile), "cheer" (happy + arm up), "think" (raised brow, thought bubble) */
  var mood = opt.mood || "";
  var happy = mood === "happy" || mood === "cheer";
  function closedEye(cx) {
    return '<path d="M' + (cx - 11.5) + ' 81 Q' + cx + ' 70.5 ' + (cx + 11.5) + ' 81" fill="none" stroke="' + OL + '" stroke-width="2.8" stroke-linecap="round"/>' +
      '<path d="M' + (cx + (cx < 100 ? -11 : 11)) + ' 80 l' + (cx < 100 ? -3 : 3) + ' -2.4" fill="none" stroke="' + OL + '" stroke-width="1.6" stroke-linecap="round"/>';
  }
  var eyesSvg = happy ? closedEye(85) + closedEye(115) : eye(85) + '<g class="av-eye-r">' + eye(115) + '</g>';
  var browR = mood === "think" ? '<path d="M105.5 60 Q117 52 126 58.5" fill="none" stroke="#3A2219" stroke-width="2.3" stroke-linecap="round"/>'
    : '<path d="M105.5 62.5 Q117 57.5 126 63.5" fill="none" stroke="#3A2219" stroke-width="2.3" stroke-linecap="round"/>';
  var openSmile = '<path d="M89 100 Q100 98.6 111 100 Q109.6 113.6 100 113.6 Q90.4 113.6 89 100 Z" fill="#7E2F3C" stroke="#7E434C" stroke-width="1.1" stroke-linejoin="round"/>' +
    '<path d="M90.4 100.5 Q100 99.6 109.6 100.5 L108.8 103.4 Q100 104.6 91.2 103.4 Z" fill="#fff"/><ellipse cx="100" cy="110.4" rx="5.4" ry="2.5" fill="#D97B86"/>';
  var thinkMouth = '<path d="M93.5 104 Q100 106 107 102.6" fill="none" stroke="#7E434C" stroke-width="2.2" stroke-linecap="round"/>';
  var bubble = mood === "think" ? '<g fill="#fff" stroke="#9FB0CC" stroke-width="1.2"><circle cx="140" cy="54" r="2.6"/><circle cx="147" cy="44" r="3.8"/><ellipse cx="152" cy="30" rx="8" ry="6"/></g>' +
    '<g fill="#9FB0CC"><circle cx="148.5" cy="30.5" r="1.1"/><circle cx="152" cy="30.5" r="1.1"/><circle cx="155.5" cy="30.5" r="1.1"/></g>' : "";
  var stars = happy ? sparkle(46, 46, 5) + sparkle(154, 58, 4) + sparkle(150, 26, 3) : "";
  var back = [[100, 28], [126, 32], [144, 50], [150, 78], [150, 108], [152, 138], [148, 168], [52, 168], [48, 138], [50, 108], [50, 78], [56, 50], [74, 32], [100, 28]];

  return '<svg class="rwa-avatar' + (opt.crop === "bust" ? " bust" : "") + '" viewBox="' + (opt.crop === "bust" ? "40 22 120 136" : "0 0 200 290") + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Amina">' +
    /* hair behind */
    '<path d="M100 28 Q60 28 54 64 Q49 92 52 122 Q49 150 56 174 L144 174 Q151 150 148 122 Q151 92 146 64 Q140 28 100 28 Z" fill="' + HAIR_S + '" ' + ow + '/>' +
    strand(61, 82, 90, 20, 5, 30, 0, HAIR_S, HAIR) + strand(139, 82, 90, 20, 5, 30, Math.PI, HAIR_S, HAIR) +
    strand(74, 100, 70, 18, 4, 26, 1.5, HAIR_S, HAIR) + strand(126, 100, 70, 18, 4, 26, 1.6, HAIR_S, HAIR) +
    /* light blue jeans */
    '<path d="M81 198 L119 198 Q127 222 129 252 L130 292 L104 292 L101.5 246 L98.5 246 L96 292 L70 292 L71 252 Q73 222 81 198 Z" fill="' + JEANS + '" ' + ow + '/>' +
    '<path d="M81.5 205 L118.5 205" stroke="' + JEANS_D + '" stroke-width="2"/><circle cx="100" cy="202" r="1.8" fill="#E3C46B" stroke="' + OL + '" stroke-width="1"/>' +
    '<path d="M100 205 L100 228 Q97 233 92 234 M86 206 Q88 214 80 218 M114 206 Q112 214 120 218" fill="none" stroke="' + JEANS_D + '" stroke-width="1.6" stroke-linecap="round"/>' +
    /* fitted black sleeveless top with a waist */
    '<path d="M74 146 Q84 139 92 139 Q100 147 108 139 Q116 139 126 146 Q127 156 124 164 Q117 182 119 200 Q100 204 81 200 Q83 182 76 164 Q73 156 74 146 Z" fill="' + TOP + '" ' + ow + '/>' +
    '<path d="M92 140 Q100 149 108 140" fill="none" stroke="#3A3A48" stroke-width="1.8"/>' +
    /* slim arm hanging down (her right) with a relaxed hand */
    (mood === "cheer" ? limb([["M79 149 Q52 144 40 118", 8.5]]) + hand(40, 118, 0.52, 200, true) : limb([["M79 149 Q69 180 62.5 210", 8.5]]) + hand(62.5, 210, 0.52, 12.2, true)) +
    /* slim arm with the hand resting on the hip (her left) */
    limb([["M121 149 Q143 168 142 181 Q138 193 129 199", 8.5]]) + hand(129, 199, 0.52, 56.5, false) +
    /* neck */
    '<path d="M92 112 L92 139 Q100 147 108 139 L108 112 Z" fill="' + SKIN_S + '" ' + ow + '/>' +
    /* curly locks over the shoulders, down to the chest */
    strand(61, 86, 92, 17, 4.5, 28, 0.4) + strand(139, 86, 92, 17, 4.5, 28, Math.PI + 0.4) + strand(70, 96, 70, 12, 3.5, 24, 2) + strand(130, 96, 70, 12, 3.5, 24, Math.PI + 2) +
    '<g transform="translate(100 30) scale(1.1) translate(-100 -30)">' +
    /* face: wide cheeks, small pointed chin */
    '<path d="M66 72 Q66 40 100 40 Q134 40 134 72 Q134 96 120 108 Q108 119.5 100 119.5 Q92 119.5 80 108 Q66 96 66 72 Z" fill="' + SKIN + '" ' + ow + '/>' +
    /* hair on top with a middle part + shine */
    '<path d="M63 92 Q54 38 100 32 Q146 38 137 92 Q134 60 118 48 Q108 42 100 42 Q92 42 82 48 Q66 60 63 92 Z" fill="' + HAIR + '" ' + ow + '/>' +
    '<path d="M100 33 Q98.5 38 100 42" fill="none" stroke="' + HAIR_S + '" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M76 46 Q86 38 96 37 M124 46 Q114 38 104 37 M68 64 Q70 54 76 49 M132 64 Q130 54 124 49" fill="none" stroke="' + HAIR_L + '" stroke-width="2" stroke-linecap="round"/>' +
    /* hoop earrings with sparkles + ears */
    '<circle cx="63.6" cy="95.4" r="4.3" fill="none" stroke="' + OL + '" stroke-width="3.4"/><circle cx="63.6" cy="95.4" r="4.3" fill="none" stroke="#D7DCE4" stroke-width="1.8"/>' +
    '<circle cx="136.4" cy="95.4" r="4.3" fill="none" stroke="' + OL + '" stroke-width="3.4"/><circle cx="136.4" cy="95.4" r="4.3" fill="none" stroke="#D7DCE4" stroke-width="1.8"/>' +
    '<path d="M68 72 Q60 70 60 80 Q60.5 89 65 90.5 Q68.5 91 69 88" fill="' + SKIN + '" ' + ow + '/><path d="M132 72 Q140 70 140 80 Q139.5 89 135 90.5 Q131.5 91 131 88" fill="' + SKIN + '" ' + ow + '/>' +
    sparkle(58.5, 101.5, 3.4) + sparkle(141.5, 101.5, 3.4) +
    /* thin arched brows */
    '<path d="M74 63.5 Q83 57.5 94.5 62.5" fill="none" stroke="#3A2219" stroke-width="2.3" stroke-linecap="round"/>' +
    browR +
    /* eyes — the right one winks (unless a mood changes them) */
    eyesSvg +
    '<g class="av-wink"><path d="M104.5 80.5 Q116 63.5 128.5 79 Q116 70 104.5 80.5 Z" fill="#B77F86" opacity=".55"/>' +
    '<path d="M104.5 81 Q116 87 127 80.4 Q129.2 79.8 130.6 78" fill="none" stroke="' + OL + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M124 82.2 l3 2.2 M120 83.4 l2 2.6 M116 84.4 l.8 3" fill="none" stroke="' + OL + '" stroke-width="1.3" stroke-linecap="round"/></g>' +
    /* soft blush and a tiny nose */
    '<ellipse cx="77" cy="95" rx="7.2" ry="4" fill="#E89A9F" opacity=".38"/><ellipse cx="123" cy="95" rx="7.2" ry="4" fill="#E89A9F" opacity=".38"/>' +
    '<path d="M97.6 93.6 Q100 96.2 102.4 93.6" fill="none" stroke="#9A604F" stroke-width="1.5" stroke-linecap="round"/>' +
    /* soft smile: glossy lips, corners up, a hint of teeth */
    (happy ? openSmile : mood === "think" ? thinkMouth : '<path d="M90.5 101 Q100 109 109.5 101 Q100 106 90.5 101 Z" fill="#fff" stroke="#7E434C" stroke-width=".6"/>' +
    '<path d="M90.5 101 Q94.5 98.4 97.9 99.4 Q100 98.4 102.1 99.4 Q105.5 98.4 109.5 101 Q100 104.8 90.5 101 Z" fill="#B76E79" stroke="#7E434C" stroke-width="1.1" stroke-linejoin="round"/>' +
    '<path d="M90.5 101 Q100 109.2 109.5 101 Q107 110.6 100 110.8 Q93 110.6 90.5 101 Z" fill="#C97E88" stroke="#7E434C" stroke-width="1.1" stroke-linejoin="round"/>' +
    '<path d="M88.6 99.6 Q89.6 101.2 91 101.3 M111.4 99.6 Q110.4 101.2 109 101.3" fill="none" stroke="#9A604F" stroke-width="1" stroke-linecap="round"/>' +
    '<ellipse cx="103.4" cy="108.4" rx="2.6" ry=".9" fill="#fff" opacity=".7"/>') +
    "</g>" + bubble + stars + "</svg>";
};
