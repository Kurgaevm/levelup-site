/* Новогоднее оформление leveln8n.ru (1 дек — 15 янв): гирлянда, снег, Огненная Коза 2027. */
(function () {
  "use strict";
  var now = new Date();
  var m = now.getMonth();
  if (!(m === 11 || (m === 0 && now.getDate() <= 15))) return;
  if (window.__newyear) return;
  window.__newyear = true;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // фон страницы светлый? -> бледно-голубой снег, иначе белый
  var bg = "";
  try {
    bg = getComputedStyle(document.body).backgroundColor || "";
  } catch (e) {}
  var rgb = bg.match(/\d+/g);
  var light = false;
  if (rgb && rgb.length >= 3) light = (+rgb[0] + +rgb[1] + +rgb[2]) / 3 > 160;

  var NS = "http://www.w3.org/2000/svg";
  var PALETTE = ["#FF5A6E", "#FFD86B", "#5ED7A0", "#6FB6FF", "#C89BFF"];

  function el(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  function goat(variant, gradId) {
    var badge = variant === "badge";
    var svg = el("svg", { viewBox: badge ? "0 0 220 195" : "0 0 220 150", width: badge ? "132" : "190", "aria-hidden": "true" });
    var defs = el("defs", {});
    var grad = el("linearGradient", { id: gradId, x1: "0", y1: "1", x2: "0", y2: "0" });
    [["0", "#E5484D"], [".55", "#FF9838"], ["1", "#FFD86B"]].forEach(function (p) {
      grad.appendChild(el("stop", { offset: p[0], "stop-color": p[1] }));
    });
    defs.appendChild(grad);
    svg.appendChild(defs);

    var g = el("g", { "class": "ny-glow" });
    if (badge) {
      [["120", "50", "3", "#FFD86B", "14px", ""], ["140", "56", "2.5", "#FF9838", "-10px", "ny-f2"], ["105", "54", "2", "#FF5A6E", "6px", "ny-f3"]].forEach(function (p) {
        var c = el("circle", { cx: p[0], cy: p[1], r: p[2], fill: p[3], "class": "ny-spark " + p[5] });
        c.style.setProperty("--ny-dx", p[4]);
        svg.appendChild(c);
      });
    }
    function flame(cls, d) {
      g.appendChild(el("path", { d: d, "class": cls, fill: "url(#" + gradId + ")" }));
    }
    // хвост-пламя
    flame("ny-flame", badge ? "M186,64 q14,-24 5,-48 q17,20 11,50 q-8,11 -16,-2z" : "M193,66 q13,-26 5,-50 q17,20 11,52 q-8,12 -16,-2z");
    flame("ny-flame ny-f3", badge ? "M182,70 q10,-15 5,-32 q13,15 6,34 q-7,8 -11,-2z" : "M189,72 q10,-16 5,-33 q13,15 6,35 q-7,8 -11,-2z");
    // корпус, голова
    g.appendChild(el("path", { d: badge ? "M80,76 C84,56 112,46 138,50 C166,46 188,54 192,70 C196,86 188,100 170,106 C138,116 100,112 84,102 C72,94 76,86 80,76 Z" : "M84,78 C88,58 116,48 140,52 C168,48 190,56 194,72 C198,88 190,102 172,108 C140,118 104,114 88,104 C76,96 80,88 84,78 Z", fill: "url(#" + gradId + ")" }));
    g.appendChild(el("path", { d: badge ? "M24,70 C20,56 30,44 46,42 C60,40 70,46 72,58 C74,70 66,80 52,82 C38,84 26,82 24,70 Z" : "M28,72 C24,58 34,46 50,44 C64,42 74,48 76,60 C78,72 70,82 56,84 C42,86 30,84 28,72 Z", fill: "url(#" + gradId + ")" }));
    // рога
    g.appendChild(el("path", { d: badge ? "M42,44 C36,24 52,10 72,12" : "M46,46 C40,26 56,12 76,14", fill: "none", stroke: "#FFD86B", "stroke-width": "7", "stroke-linecap": "round" }));
    g.appendChild(el("path", { d: badge ? "M54,44 C52,26 66,16 84,20" : "M58,46 C56,28 70,18 88,22", fill: "none", stroke: "#FF9838", "stroke-width": "6", "stroke-linecap": "round" }));
    // ухо, борода, глаз
    g.appendChild(el("path", { d: badge ? "M62,50 q14,-8 22,2 q-8,8 -22,4z" : "M66,52 q14,-8 22,2 q-8,8 -22,4z", fill: "#FF9838" }));
    g.appendChild(el("path", { d: badge ? "M30,86 q2,13 -6,19 q-4,-11 -2,-19z" : "M34,88 q2,13 -6,19 q-4,-11 -2,-19z", fill: "#FFD86B" }));
    g.appendChild(el("circle", { cx: badge ? "48" : "52", cy: badge ? "62" : "64", r: "3.4", fill: "#2B090D" }));
    // ноги
    var legs = badge ? [[94, 106, 92, 140], [112, 108, 112, 142], [158, 106, 162, 140], [180, 102, 184, 136]] : [[96, 108, 88, 138], [112, 110, 108, 140], [160, 108, 168, 138], [180, 104, 180, 136]];
    legs.forEach(function (p) {
      g.appendChild(el("line", { x1: p[0], y1: p[1], x2: p[2], y2: p[3], stroke: "#D63A3F", "stroke-width": "10", "stroke-linecap": "round" }));
    });
    // грива
    flame("ny-flame ny-f2", badge ? "M104,52 q-8,-20 4,-32 q2,16 12,24 q-8,4 -16,8z" : "M108,54 q-8,-20 4,-32 q2,16 12,24 q-8,4 -16,8z");
    flame(badge ? "ny-flame" : "ny-flame ny-f4", badge ? "M132,48 q-6,-18 6,-28 q0,14 10,22 q-8,3 -16,6z" : "M136,50 q-6,-18 6,-28 q0,14 10,22 q-8,3 -16,6z");
    flame("ny-flame ny-f4", badge ? "M158,52 q-4,-15 8,-23 q-1,12 9,19 q-8,3 -17,4z" : "M162,54 q-4,-15 8,-23 q-1,12 9,19 q-8,3 -17,4z");
    svg.appendChild(g);
    if (badge) {
      var t = el("text", { x: "110", y: "185", "class": "ny-year" });
      t.textContent = "2027";
      svg.appendChild(t);
    }
    return svg;
  }

  // гирлянда
  var garland = document.createElement("div");
  garland.className = "ny-garland";
  garland.setAttribute("aria-hidden", "true");
  var svg = el("svg", { viewBox: "0 0 1200 64", preserveAspectRatio: "none" });
  var wire = el("path", { d: "M0,8 Q150,44 300,14 T600,14 T900,14 T1200,8", fill: "none", stroke: "#3A2B3F", "stroke-width": "3" });
  var bulbs = el("g", {});
  svg.appendChild(wire);
  svg.appendChild(bulbs);
  garland.appendChild(svg);
  document.body.appendChild(garland);
  var L = wire.getTotalLength();
  for (var i = 1; i <= 26; i++) {
    var p = wire.getPointAtLength((L * i) / 27);
    var color = PALETTE[(i - 1) % PALETTE.length];
    bulbs.appendChild(el("line", { x1: p.x, y1: p.y, x2: p.x, y2: p.y + 7, stroke: "#3A2B3F", "stroke-width": "2" }));
    var c = el("circle", { cx: p.x, cy: p.y + 13, r: "6", fill: color, "class": "ny-bulb" });
    c.style.animationDelay = ((i % 5) * 0.3) + "s";
    c.style.filter = "drop-shadow(0 0 6px " + color + ")";
    bulbs.appendChild(c);
  }

  // значок козы в углу
  var badge = document.createElement("div");
  badge.className = "ny-badge";
  badge.setAttribute("aria-hidden", "true");
  badge.appendChild(goat("badge", "nyFireB"));
  document.body.appendChild(badge);

  // пробег по низу + снег — только если движение разрешено
  if (!reduced) {
    var runner = document.createElement("div");
    runner.className = "ny-runner";
    runner.setAttribute("aria-hidden", "true");
    var bob = document.createElement("div");
    bob.className = "ny-bob";
    bob.appendChild(goat("runner", "nyFireR"));
    runner.appendChild(bob);
    document.body.appendChild(runner);

    var cv = document.createElement("canvas");
    cv.className = "ny-snow";
    cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d");
    var W = 0, H = 0, flakes = [];
    function reset(f, top) {
      f.x = Math.random() * W;
      f.y = top ? -10 : Math.random() * H;
      f.r = 1 + Math.random() * 2.6;
      f.s = 0.4 + Math.random() * 1.1;
      f.dx = Math.random() * 0.7 - 0.35;
      f.a = Math.random() * Math.PI * 2;
    }
    function size() {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      if (!flakes.length) for (var j = 0; j < 90; j++) { var f = {}; reset(f, false); flakes.push(f); }
    }
    window.addEventListener("resize", size);
    size();
    (function tick() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, W, H);
        for (var k = 0; k < flakes.length; k++) {
          var f = flakes[k];
          f.y += f.s; f.a += 0.01; f.x += f.dx + Math.sin(f.a) * 0.3;
          if (f.y > H + 10) reset(f, true);
          ctx.globalAlpha = (light ? 0.5 : 0.35) + f.r / 6;
          ctx.fillStyle = light ? "rgba(129,154,205,.95)" : "rgba(255,255,255,.9)";
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, 7);
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    })();
  }
})();
