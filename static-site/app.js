/* DAF International v2.41 — рендер и фильтры */
(function () {
  "use strict";

  var $ = function (sel) { return document.querySelector(sel); };

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  // --- метрики ---
  var platforms = PLATFORMS;
  var ratedCountries = RATING.filter(function (r) { return r.s; }).length;
  $("#stat-platforms").textContent = platforms.length;
  $("#stat-countries").textContent = ratedCountries;

  // --- фазы ---
  var phases = $("#phases");
  PHASES.forEach(function (p) {
    var card = el("div", "phase");
    card.innerHTML =
      '<div class="phase-num">' + esc(p.n) + "</div>" +
      "<h3>" + esc(p.title) + "</h3>" +
      '<p class="phase-period">' + esc(p.period) + "</p>" +
      "<p>" + esc(p.text) + "</p>" +
      "<dl>" +
      "<dt>Страны</dt><dd>" + esc(p.countries) + "</dd>" +
      "<dt>Активы</dt><dd>" + esc(p.assets) + "</dd>" +
      "<dt>Бюджет</dt><dd>" + esc(p.budget) + "</dd>" +
      "<dt>Цель дохода</dt><dd>" + esc(p.goal) + "</dd>" +
      "<dt>Риски</dt><dd>" + esc(p.risks) + "</dd>" +
      "</dl>";
    phases.appendChild(card);
  });

  // --- фильтры ---
  var state = { q: "", region: "", type: "" };
  var regionChips = $("#region-chips");
  var typeChips = $("#type-chips");

  function addChip(box, value, label, isAll, setter) {
    var b = el("button", "chip" + (isAll ? " active" : ""), esc(label));
    b.type = "button";
    b.addEventListener("click", function () {
      box.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
      b.classList.add("active");
      setter(value);
      renderCards();
    });
    box.appendChild(b);
  }

  addChip(regionChips, "", "Все регионы", true, function (v) { state.region = v; });
  REGIONS.forEach(function (r) {
    addChip(regionChips, r, r, false, function (v) { state.region = v; });
  });
  addChip(typeChips, "", "Все типы", true, function (v) { state.type = v; });
  TYPES.forEach(function (t) {
    addChip(typeChips, t, t, false, function (v) { state.type = v; });
  });

  $("#search").addEventListener("input", function (e) {
    state.q = e.target.value.trim().toLowerCase();
    renderCards();
  });

  function renderCards() {
    var box = $("#cards");
    box.innerHTML = "";
    var list = platforms.filter(function (p) {
      if (state.region && p.r !== state.region) return false;
      if (state.type && p.t !== state.type) return false;
      if (state.q) {
        var hay = (p.n + " " + p.c + " " + p.u + " " + p.a + " " + p.l).toLowerCase();
        if (hay.indexOf(state.q) === -1) return false;
      }
      return true;
    });

    $("#found").textContent = "Найдено платформ: " + list.length + " из " + platforms.length;

    list.forEach(function (p) {
      var card = el("article", "card");
      var head =
        '<div class="card-head"><h3>' + esc(p.n) + "</h3>" +
        (p.new ? '<span class="tag-new">Дополнено</span>' : "") +
        (p.prio ? '<span class="tag-prio">' + esc(p.prio) + "</span>" : "") +
        "</div>";
      card.innerHTML = head +
        '<p class="card-country">' + esc(p.c) + "</p>" +
        '<a class="card-url" href="https://' + esc(p.u) + '" target="_blank" rel="noopener">' + esc(p.u) + "</a>" +
        '<p class="card-assets">' + esc(p.a) + "</p>" +
        "<dl>" +
        "<dt>Лотов</dt><dd>" + esc(p.l) + "</dd>" +
        "<dt>Скидка</dt><dd>" + esc(p.d) + "</dd>" +
        "<dt>Тип торгов</dt><dd>" + esc(p.t) + "</dd>" +
        "<dt>Нерезидентам</dt><dd>" + esc(p.nr) + "</dd>" +
        "<dt>Регион</dt><dd>" + esc(p.r) + "</dd>" +
        "</dl>";
      box.appendChild(card);
    });
  }

  renderCards();

  // --- рейтинг ---
  var table = $("#rating-table");
  var head =
    "<thead><tr>" +
    "<th>Страна</th><th>Скидка</th><th>Объём</th><th>Онлайн</th><th>Нерезидент</th>" +
    "<th>Прозрачн.</th><th>Прав. защита</th><th>Вход</th><th>Рост</th>" +
    "<th>Итого</th><th>Рекомендация</th><th>Приоритет</th>" +
    "</tr></thead>";

  var rows = RATING.map(function (r) {
    var scores = r.s
      ? r.s.map(function (v) { return "<td>" + v + "</td>"; }).join("")
      : new Array(9).join("<td>—</td>");
    var total = r.s ? r.s.reduce(function (a, b) { return a + b; }, 0) : "—";
    var badge = r.isNew ? ' <span class="tag-new">🆕</span>' : "";
    return "<tr>" +
      "<td><b>" + esc(r.c) + "</b>" + badge + "</td>" +
      scores +
      "<td><b>" + total + "</b></td>" +
      "<td>" + esc(r.rec) + "</td>" +
      "<td>" + esc(r.p) + "</td>" +
      "</tr>";
  }).join("");

  table.innerHTML = head + "<tbody>" + rows + "</tbody>";

  // --- юр.лица ---
  var legal = $("#legal-grid");
  LEGAL.forEach(function (x) {
    var card = el("div", "mini");
    card.innerHTML =
      "<h3>" + esc(x.icon) + " " + esc(x.t) + "</h3>" +
      "<p>" + esc(x.d) + "</p>" +
      "<dl>" +
      "<dt>Налог</dt><dd>" + esc(x.tax) + "</dd>" +
      "<dt>Регистрация</dt><dd>" + esc(x.reg) + "</dd>" +
      "<dt>Срок</dt><dd>" + esc(x.term) + "</dd>" +
      "<dt>Лучше всего</dt><dd>" + esc(x.best) + "</dd>" +
      "</dl>";
    legal.appendChild(card);
  });

  // --- агенты ---
  var agents = $("#agents-grid");
  AGENTS.forEach(function (x) {
    var card = el("div", "mini");
    card.innerHTML =
      "<h3>" + esc(x.t) + "</h3>" +
      "<dl>" +
      "<dt>Стоимость</dt><dd>" + esc(x.cost) + "</dd>" +
      "<dt>Где искать</dt><dd>" + esc(x.where) + "</dd>" +
      "<dt>Обязателен</dt><dd>" + esc(x.need) + "</dd>" +
      "</dl>";
    agents.appendChild(card);
  });
})();
