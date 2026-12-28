/* Study with Amina — small helpers for the public lesson pages (quick check quiz) */
(function () {
  function norm(s) { return String(s || "").toLowerCase().replace(/ё/g, "е").replace(/[.,!?;:«»"']/g, "").replace(/\s+/g, " ").trim(); }
  document.querySelectorAll(".sq").forEach(function (q) {
    var ok = q.getAttribute("data-ok").split("|");
    function done(right) { q.classList.add("done", right ? "right" : "wrong"); }
    if (q.classList.contains("in")) {
      var inp = q.querySelector("input"), btn = q.querySelector(".sq-chk");
      function check() { if (q.classList.contains("done") || !inp.value.trim()) return; done(ok.some(function (a) { return norm(a) === norm(inp.value); })); inp.disabled = true; }
      btn.onclick = check; inp.onkeydown = function (e) { if (e.key === "Enter") check(); };
      return;
    }
    q.querySelectorAll(".sq-o button").forEach(function (b) {
      b.onclick = function () {
        if (q.classList.contains("done")) return;
        var right = b.textContent === ok[0];
        q.querySelectorAll(".sq-o button").forEach(function (x) { if (x.textContent === ok[0]) x.classList.add("ok"); });
        if (!right) b.classList.add("bad");
        done(right);
      };
    });
  });
})();
