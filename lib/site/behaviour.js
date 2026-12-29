/* NYMO Occupational Health: interactive product screens (made-up employees and companies only).
   Called by <NymoBehaviour/> after initCore, once per page view. Every listener is tied to `signal`,
   so nothing runs on after the visitor leaves the page.
   Each block is driven by a data-attribute and works without the others. */
export function initSite(signal) {
  "use strict";
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var track = function (e, x) { window.nymoTrack && window.nymoTrack(e, x || {}); };
  var on = function (el, ev, fn) { if (el) el.addEventListener(ev, fn, { signal: signal }); };
  function flash(el) { if (reduce || !el) return; el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  function nowTime() { var t = new Date(); return ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2); }
  function press(group, btn) { group.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); }); }
  function pressed(b) { return b.getAttribute("aria-pressed") === "true"; }
  function say(p, text) { $("span", p).textContent = text; p.hidden = false; flash(p); }

  /* ---------- tabs: arrows, Home and End move between tabs, select follows focus ---------- */
  $$("[data-tabset]").forEach(function (s) {
    var tabs = $$('[role="tab"]', s), panels = $$('[role="tabpanel"]', s);
    function select(i) {
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach(function (p, k) { p.hidden = k !== i; });
    }
    tabs.forEach(function (t, i) {
      on(t, "click", function () { select(i); });
      on(t, "keydown", function (e) {
        var n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); n = (n + tabs.length) % tabs.length; select(n); tabs[n].focus();
      });
    });
  });

  /* ---------- lines that tick, with a "x of y" count ---------- */
  $$("[data-tick]").forEach(function (t) {
    on(t, "click", function () {
      t.setAttribute("aria-pressed", pressed(t) ? "false" : "true");
      var c = t.closest("[data-consent]"); if (!c) return;
      var all = $$("[data-tick]", c), n = all.filter(pressed).length, out = $("[data-count]", c), full = n === all.length;
      out.textContent = n + " of " + all.length + " recorded"; out.className = "pill " + (full ? "pill-ok" : "pill-info");
    });
  });

  /* ---------- one-off actions: the button's message appears beside it ---------- */
  $$("[data-do]").forEach(function (b) {
    on(b, "click", function () { say(b.parentNode.querySelector(".done-msg"), b.dataset.do); b.disabled = true; });
  });

  /* ---------- filters ---------- */
  $$("[data-filter]").forEach(function (s) {
    var btns = $$("[data-f]", s), rows = $$("[data-s]", s);
    btns.forEach(function (b) {
      on(b, "click", function () { press(btns, b); rows.forEach(function (r) { r.hidden = b.dataset.f !== "all" && r.dataset.s !== b.dataset.f; }); });
    });
  });

  /* ---------- choose one, see what sits behind it: clients, questions, roles, jobs ---------- */
  $$("[data-pick]").forEach(function (s) {
    var btns = $$("[data-pick-btn]", s), outs = $$("[data-out]", s);
    btns.forEach(function (b) {
      on(b, "click", function () {
        var v = JSON.parse(b.dataset.pickBtn); press(btns, b);
        outs.forEach(function (o) { o.textContent = v[o.dataset.out]; }); flash(outs[0]);
      });
    });
  });

  /* ---------- two-sided view (signature): consent opens and closes the employer's side ----------
     Each changing text holds both versions: [without consent, with consent] */
  $$("[data-two]").forEach(function (s) {
    var b = $("[data-two-toggle]", s), texts = $$("[data-two-text]", s);
    on(b, "click", function () {
      var yes = s.dataset.agreed !== "true"; s.dataset.agreed = yes ? "true" : "false";
      texts.forEach(function (t) { t.textContent = JSON.parse(t.dataset.twoText)[yes ? 1 : 0]; });
      $$("[data-two-gate]", s).forEach(flash); track("demo_consent", { agreed: yes });
    });
  });

  /* ---------- consent: the report stays held until the employee has read it ---------- */
  $$("[data-hold]").forEach(function (s) {
    var b = $("[data-hold-btn]", s), pill = $("[data-hold-pill]", s), msg = $("[data-hold-msg]", s);
    on(b, "click", function () {
      pill.className = "pill pill-ok"; $("span", pill).textContent = "Ready to share"; msg.textContent = "Recorded. The agreed report can go to the manager.";
      b.disabled = true; flash(pill); track("demo_report_released", {});
    });
  });

  /* ---------- employer portal: start a referral ---------- */
  $$("[data-new-ref]").forEach(function (b) {
    on(b, "click", function () { var m = $("[data-new-msg]", b.closest(".browser")); m.hidden = false; b.disabled = true; flash(m); });
  });

  /* ---------- connected platform diagram ---------- */
  $$("[data-hub]").forEach(function (s) {
    var nodes = $$("[data-node]", s), wires = $$("[data-wire]", s), line = $("[data-hub-line]", s);
    nodes.forEach(function (n, i) {
      on(n, "click", function () { press(nodes, n); wires.forEach(function (w, k) { w.classList.toggle("on", k === i); }); line.textContent = n.dataset.line; flash(line); });
    });
  });

  /* ---------- status trails: referral, new starter ---------- */
  $$("[data-trail]").forEach(function (s) {
    var li = $$("li", s), b = $("[data-trail-next]", s), live = $("[data-trail-live]", s), label = $("span", b), idle = label.textContent;
    var start = li.findIndex(function (l) { return l.className === "now"; }), at = start;
    on(b, "click", function () {
      at = at >= li.length - 1 ? start : at + 1;
      li.forEach(function (l, i) { l.className = i < at ? "done" : i === at ? "now" : ""; });
      label.textContent = at === li.length - 1 ? "Start again" : idle;
      live.textContent = "Step " + (at + 1) + " of " + li.length;
    });
  });

  /* ---------- recall periods ---------- */
  $$("[data-sched]").forEach(function (s) {
    var p = $$("[data-point]", s), out = $("[data-sched-count]", s);
    p.forEach(function (b) {
      on(b, "click", function () {
        b.setAttribute("aria-pressed", pressed(b) ? "false" : "true");
        var n = p.filter(pressed).length; out.textContent = n + (n === 1 ? " risk set" : " risks set");
        var save = $("[data-do]", s); save.disabled = false; $(".done-msg", s).hidden = true;
      });
    });
  });

  /* ---------- AI documentation: the same line lights up in both letters; the clinician approves ---------- */
  $$("[data-ai]").forEach(function (a) {
    var state = $("[data-ai-state]", a), stamp = $("[data-approved]", a), wait = $("[data-ai-wait]", a), appr = $("[data-approve]", a), reset = $("[data-ai-reset]", a), lines = $$("[data-line]", a);
    lines.forEach(function (p) {
      on(p, "pointerenter", function () { lines.forEach(function (q) { q.classList.toggle("lit", q.dataset.line === p.dataset.line); }); });
      on(p, "pointerleave", function () { lines.forEach(function (q) { q.classList.remove("lit"); }); });
    });
    on(reset, "click", function () { stamp.hidden = true; wait.hidden = false; state.textContent = "Waiting for approval"; state.className = "pill pill-warn"; a.classList.add("is-waiting"); appr.focus(); });
    on(appr, "click", function () {
      $("[data-approved-time]", a).textContent = "Today, " + nowTime();
      state.textContent = "Approved"; state.className = "pill pill-ok"; stamp.hidden = false; wait.hidden = true; a.classList.remove("is-waiting");
      flash(stamp); reset.focus(); track("demo_ai_approved", {});
    });
  });

  /* ---------- pricing quote builder ---------- */
  $$("[data-quote]").forEach(function (q) {
    var out = $("[data-q-summary]", q), link = $("[data-q-link]", q), size = $("[data-q-size]", q), sizeOut = $("[data-q-size-out]", q);
    on(q, "submit", function (e) { e.preventDefault(); }); // builder only, nothing to send
    function upd() {
      var svc = ($('input[name="svc"]:checked', q) || {}).value || "";
      $$("[data-svc-card]", q).forEach(function (c) { c.classList.toggle("on", $("input", c).checked); });
      var n = +size.value, team = n + (n === 1 ? " person" : " people");
      sizeOut.textContent = team;
      var mods = $$('input[name="mod"]:checked', q).map(function (m) { return m.value; });
      out.innerHTML = '<div class="q-line"><span>Service</span><b>' + svc + '</b></div><div class="q-line"><span>Team size</span><b>' + team + '</b></div><div class="q-line"><span>Products</span><b>' + (mods.length ? mods.join(", ") : "None yet") + "</b></div>";
      link.href = "/book-a-demo/?intent=quote&package=" + encodeURIComponent(svc + ", " + team + (mods.length ? ", " + mods.join(", ") : ""));
    }
    on(q, "input", upd); on(q, "change", upd); upd();
  });
}
