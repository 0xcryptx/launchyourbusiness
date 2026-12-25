/* ============================================================
   Christmas theme for Launch Your Business (limited time)
   Fir garland with lights and baubles, falling snow, a greeting, and
   Santa flying past once per visit.
   It switches itself off at ENDS, so nothing has to be undone by hand.
   Preview after that date: add ?xmas=on to the address. Hide: ?xmas=off
   To remove it for good: delete this file and the <script> tags.
   ============================================================ */
(function () {
  "use strict";
  var ENDS = new Date("2027-01-02T00:00:00+04:00").getTime();
  var force = (/[?&]xmas=(on|off)\b/.exec(location.search) || [])[1];
  if (force === "off" || (force !== "on" && Date.now() >= ENDS)) return;

  var C = {
      "veil": "radial-gradient(80% 75% at 50% 48%,rgba(138,106,79,.5),rgba(48,40,33,.72) 55%,rgba(17,17,17,.88))",
      "hero": ".hero",
      "footer": ".site-footer, .tc-foot",
      "header": ".site-header",
      "drop": 0,
      "greetBefore": "body[data-page=\"home\"] .hero-inner > .eyebrow",
      "footText": "Merry Christmas from Launch Your Business",
      "fir": [
          "#26322b",
          "#4c5c4e"
      ],
      "wire": "#cdb497",
      "snow": "#FFFFFF",
      "lights": [
          "#f3e3cf",
          "#cdb497"
      ],
      "baubles": [
          [
              "#f5e7d6",
              "#cdb497",
              "#8a6a4f"
          ],
          [
              "#ffffff",
              "#d9d9d6",
              "#8c8c8c"
          ]
      ],
      "greetCss": "display:flex;align-items:center;gap:.6em;font-family:\"Cormorant Garamond\",Georgia,serif;line-height:1.2;font-style:italic;font-size:clamp(1.5rem,2.4vw,1.95rem);color:#fff;margin:0 0 .9rem",
      "css": ".hero-inner{padding-top:1.1rem}.hero--page .hero-inner{padding-top:2.6rem}.xm-greet svg{color:#cdb497}.xm-foot .xm-greet{max-width:none}"
  };

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var css =
    ".xm-snow,.xm-garland{position:absolute;left:0;pointer-events:none}" +
    ".xm-snow{top:0;z-index:0;width:100%;height:100%}" +
    ".xm-garland{right:0;z-index:2;height:0}" +
    ".xm-garland canvas{position:absolute;left:0;top:-14px}" +
    ".xm-light{position:absolute;width:6px;height:8px;margin:-4px 0 0 -3px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:var(--c);box-shadow:0 0 5px 1px var(--c),0 0 14px 3px var(--c);animation:xm-twinkle 3.6s ease-in-out var(--d) infinite}" +
    ".xm-bauble{position:absolute;width:var(--s);margin-left:calc(var(--s)/-2);transform-origin:50% 0;animation:xm-swing 5s ease-in-out var(--d) infinite alternate}" +
    ".xm-bauble svg{display:block;width:100%;height:auto;overflow:visible}" +
    ".xm-snowy{position:relative;isolation:isolate}.xm-snowy>.xm-snow{z-index:-1!important}" +
    ".xm-sky{position:fixed;inset:0;z-index:2147483000;overflow:hidden;pointer-events:none}" +
    ".xm-santa{position:absolute;left:0;top:0;will-change:transform;filter:drop-shadow(0 6px 14px rgba(0,0,0,.35))}.xm-santa svg{display:block;width:100%;height:auto;overflow:visible}" +
    ".xm-hop{animation:xm-hop .52s ease-in-out infinite alternate}.xm-a{animation:xm-a .52s ease-in-out infinite alternate}.xm-b{animation:xm-b .52s ease-in-out infinite alternate}" +
    ".xm-sleigh{transform-origin:110px 90px;animation:xm-rock 1.3s ease-in-out infinite alternate}.xm-nose{animation:xm-twinkle .8s ease-in-out infinite}" +
    "@keyframes xm-hop{from{transform:translateY(2px)}to{transform:translateY(-5px)}}@keyframes xm-a{from{transform:rotate(-14deg)}to{transform:rotate(30deg)}}@keyframes xm-b{from{transform:rotate(20deg)}to{transform:rotate(-26deg)}}@keyframes xm-rock{from{transform:rotate(-1.6deg)}to{transform:rotate(1.8deg)}}" +
    ".xm-dust{position:absolute;width:var(--s);height:var(--s);border-radius:50%;background:#ffe3a1;box-shadow:0 0 8px 2px rgba(242,199,92,.7);opacity:0;animation:xm-dust .9s ease-out var(--d) both}" +
    "@keyframes xm-dust{0%{opacity:0;transform:none}12%{opacity:1}100%{opacity:0;transform:translateY(46px) scale(.3)}}" +
    ".xm-curtain{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;padding:0 20px;background:" + C.veil + ";-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);animation:xm-lift 3s linear both}" +
    ".xm-curtain .xm-greet{margin:0;justify-content:center;text-align:center;white-space:nowrap;font-size:clamp(2.1rem,7.6vw,6rem);color:#fff;text-shadow:0 4px 30px rgba(0,0,0,.45);animation:xm-pop .7s cubic-bezier(.22,1,.36,1) .1s both}.xm-curtain .xm-greet svg{width:.7em;height:.7em}" +
    "@media(max-width:560px){.xm-curtain .xm-greet{font-size:12.5vw}.xm-curtain .xm-greet svg{display:none}}" +
    "@keyframes xm-lift{0%,84%{opacity:1}100%{opacity:0}}@keyframes xm-pop{from{opacity:0;transform:translateY(18px) scale(.94)}to{opacity:1;transform:none}}" +
    ".xm-greet{" + C.greetCss + "}" +
    ".xm-greet svg{width:1.05em;height:1.05em;flex:none}" +
    ".xm-foot{position:relative;display:block;text-align:center;padding:84px 20px 42px}" +
    ".xm-foot .xm-greet{margin:0;justify-content:center;text-align:center}" +
    "@media(max-width:560px){.xm-foot{padding-top:66px}.xm-foot .xm-greet{flex-direction:column;gap:.5em;text-wrap:balance}.xm-foot .xm-greet svg:last-child{display:none}}" +
    "@keyframes xm-twinkle{0%,100%{opacity:1}50%{opacity:.35}}" +
    "@keyframes xm-swing{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}" +
    "@media (prefers-reduced-motion:reduce){.xm-light,.xm-bauble{animation:none}}" +
    "@media print{.xm-sky,.xm-snow,.xm-garland,.xm-foot{display:none}}" + C.css;

  var FLAKE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true">' +
    [0, 60, 120, 180, 240, 300].map(function (a) {
      return '<path transform="rotate(' + a + ' 12 12)" d="M12 12V2.5M12 6.5 9.6 4.4M12 6.5l2.4-2.1"/>';
    }).join("") + "</svg>";

  /* small seeded generator: the garland looks the same after every resize */
  function seeded(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

  function bauble(color, i) {
    var id = "xmb" + i + Math.random().toString(36).slice(2, 7);
    return '<svg viewBox="0 0 40 62" aria-hidden="true"><defs><radialGradient id="' + id + '" cx=".34" cy=".3" r=".8">' +
      '<stop offset="0" stop-color="' + color[0] + '"/><stop offset=".45" stop-color="' + color[1] + '"/><stop offset="1" stop-color="' + color[2] + '"/></radialGradient></defs>' +
      '<path d="M20 0V16" stroke="' + C.wire + '" stroke-width="1.4"/><rect x="16" y="15" width="8" height="6" rx="1.5" fill="' + C.wire + '"/>' +
      '<circle cx="20" cy="40" r="20" fill="url(#' + id + ')"/><path d="M1.5 34.5q18.5 9 37 0M1.5 46q18.5 9 37 0" fill="none" stroke="' + color[0] + '" stroke-opacity=".45" stroke-width="1.2"/></svg>';
  }

  /* One garland across the width of `host`, hanging from its top edge */
  function garland(host) {
    var box = document.createElement("div");
    box.className = "xm-garland";
    box.setAttribute("aria-hidden", "true");
    var last = 0;
    function draw() {
      var w = host.clientWidth;
      if (!w || w === last) return;
      last = w;
      box.textContent = "";
      var rnd = seeded(4211), small = w < 700;
      var n = Math.max(2, Math.round(w / 330)), span = w / n, sag = small ? 20 : 30;
      var h = sag + 60, dpr = Math.min(window.devicePixelRatio || 1, 2);
      var cv = document.createElement("canvas");
      cv.width = w * dpr; cv.height = h * dpr;
      cv.style.width = w + "px"; cv.style.height = h + "px";
      box.appendChild(cv);
      var g = cv.getContext("2d");
      g.scale(dpr, dpr); g.translate(0, 14); g.lineCap = "round";
      function at(x) { var t = (x % span) / span; return 4 * sag * t * (1 - t); }
      function slope(x) { var t = (x % span) / span; return Math.atan(4 * sag * (1 - 2 * t) / span); }
      var len = small ? 9 : 12;
      /* dark needles first, lighter ones on top for depth */
      C.fir.forEach(function (color, layer) {
        g.strokeStyle = color; g.lineWidth = layer ? 1 : 1.3;
        g.beginPath();
        for (var x = -6; x < w + 6; x += layer ? 1.5 : 0.8) {
          var px = Math.max(0, Math.min(w - .01, x)), y = at(px);
          var side = rnd() < .5 ? -1 : 1;
          var a = slope(px) + side * (.45 + rnd() * .8), l = len * (.6 + rnd() * .55) * (layer ? .85 : 1);
          g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
        }
        g.stroke();
      });
      var gap = small ? 26 : 34, i = 0;
      for (var lx = gap / 2; lx < w; lx += gap, i++) {
        var li = document.createElement("i");
        li.className = "xm-light";
        li.style.cssText = "left:" + lx + "px;top:" + (at(lx) + (i % 2 ? 4 : -2)) + "px;--c:" + C.lights[i % C.lights.length] + ";--d:-" + (rnd() * 3.6).toFixed(2) + "s";
        box.appendChild(li);
      }
      for (var k = 1; k < n; k++) {             /* a cluster where two swags meet */
        [[-11, 15, 0], [9, 19, 1]].forEach(function (b, j) {
          var el = document.createElement("span"), size = small ? b[1] - 3 : b[1];
          el.className = "xm-bauble";
          el.style.cssText = "left:" + (k * span + b[0]) + "px;top:" + (j ? 3 : 0) + "px;--s:" + size + "px;--d:-" + (rnd() * 5).toFixed(2) + "s";
          el.innerHTML = bauble(C.baubles[(k + j) % C.baubles.length], k * 2 + j);
          box.appendChild(el);
        });
      }
    }
    host.insertBefore(box, host.firstChild);
    draw();
    window.addEventListener("resize", draw);
    return box;
  }

  /* one six-armed snowflake, drawn once and stamped many times */
  function makeCrystal() {
    var c = document.createElement("canvas"), k = c.getContext("2d");
    c.width = c.height = 64;
    k.translate(32, 32); k.strokeStyle = C.snow; k.lineWidth = 3; k.lineCap = "round";
    for (var i = 0; i < 6; i++) {
      k.beginPath(); k.moveTo(0, 0); k.lineTo(0, -28);
      k.moveTo(0, -17); k.lineTo(-8, -24); k.moveTo(0, -17); k.lineTo(8, -24); k.stroke();
      k.rotate(Math.PI / 3);
    }
    return c;
  }

  function snow(host) {
    if (calm) return;
    var crystal = makeCrystal();
    var cv = document.createElement("canvas");
    cv.className = "xm-snow";
    cv.setAttribute("aria-hidden", "true");
    host.insertBefore(cv, host.firstChild);
    var g = cv.getContext("2d"), w = 0, h = 0, flakes = [], raf = 0, last = 0, seen = true;
    function size() {
      var nw = host.clientWidth, nh = host.clientHeight;
      if (nw === w && nh === h) return;
      var d = Math.min(window.devicePixelRatio || 1, 1.5);
      w = nw; h = nh; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
      var want = Math.min(280, Math.round(w * h / 4200));
      while (flakes.length < want) {
        var z = Math.random();
        flakes.push({ x: Math.random() * w, y: Math.random() * h, r: .7 + z * z * 2.3, v: 14 + z * 26, o: .3 + z * .5, p: Math.random() * 6.3, star: Math.random() < .22, a: Math.random() * 6.3 });
      }
      flakes.length = want;
    }
    function frame(t) {
      var dt = Math.min(.05, last ? (t - last) / 1000 : .016);
      last = t;
      g.clearRect(0, 0, w, h);
      g.fillStyle = C.snow;
      flakes.forEach(function (f) {
        f.y += f.v * dt; f.p += dt * .7;
        if (f.y > h + 12) { f.y = -12; f.x = Math.random() * w; }
        if (f.x > w) f.x = Math.random() * w;
        g.globalAlpha = f.o;
        var x = f.x + Math.sin(f.p) * 9;
        if (f.star) {
          var s = 9 + f.r * 4;
          g.save(); g.translate(x, f.y); g.rotate(f.a + f.p * .25);
          g.drawImage(crystal, -s / 2, -s / 2, s, s); g.restore();
        } else { g.beginPath(); g.arc(x, f.y, f.r, 0, 6.29); g.fill(); }
      });
      raf = requestAnimationFrame(frame);
    }
    function toggle() {                           /* rest when nobody can see it */
      cancelAnimationFrame(raf); raf = 0; last = 0;
      if (seen && !document.hidden) raf = requestAnimationFrame(frame);
    }
    size();
    window.addEventListener("resize", size);
    if (window.ResizeObserver) new ResizeObserver(size).observe(host);
    document.addEventListener("visibilitychange", toggle);
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; toggle(); }).observe(host);
    toggle();
  }

  function greeting(text) {
    var p = document.createElement("div");
    p.className = "xm-greet";
    p.innerHTML = FLAKE + "<span></span>" + FLAKE;
    p.querySelector("span").textContent = text;
    return p;
  }

  /* Santa, his sleigh and three reindeer, facing right */
  function santaSvg() {
    function deer(x, y, i) {
      var leg = function (cls, px, py, d, c) {
        return '<g class="xm-leg ' + cls + '" style="transform-origin:' + px + 'px ' + py + 'px;animation-delay:-' + (i * .13).toFixed(2) + 's"><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>';
      };
      return '<g transform="translate(' + x + ' ' + y + ')"><g class="xm-hop" style="animation-delay:-' + (i * .13).toFixed(2) + 's">' +
        leg("xm-b", 26, 58, "M26 58 L15 72 L4 80", "#7d5433") + leg("xm-a", 70, 58, "M70 58 L84 68 L95 64", "#7d5433") +
        '<path d="M16 47q-9-8-12 0 4 6 13 5z" fill="#f3e6d3"/>' +
        '<path d="M14 50C14 38 26 35 42 37C56 38 64 35 72 27C77 21 80 15 86 11C92 7 99 10 104 15C108 18 113 19 114 23C115 28 109 30 103 29C97 28 94 31 91 37C87 47 84 58 74 62C62 66 48 60 36 62C24 65 14 60 14 50Z" fill="#a87447"/>' +
        '<path d="M34 61C48 58 62 65 74 61C80 58 84 50 87 43C76 52 56 54 34 61Z" fill="#d9b48a"/>' +
        '<path d="M86 14q-10-5-13 0 5 6 13 4z" fill="#8d5f39"/>' +
        '<g fill="none" stroke="#e8d3b0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M89 10C86 2 78 0 74-10M82 0C77 1 72-1 69-4M77-5C78-10 81-13 82-17"/><path d="M93 9C93 1 88-5 90-15M91-3C96-6 98-10 98-14"/></g>' +
        '<circle cx="98" cy="17" r="1.8" fill="#24160d"/><circle cx="114" cy="22" r="' + (i === 2 ? 4.4 : 2.8) + '" fill="' + (i === 2 ? "#ff3b30" : "#3a2415") + '"/>' +
        (i === 2 ? '<circle class="xm-nose" cx="114" cy="22" r="9" fill="#ff3b30" opacity=".35"/>' : "") +
        '<path d="M74 27Q83 31 92 36" stroke="#c22a2f" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="84" cy="36" r="3" fill="#f2c75c"/>' +
        '<path d="M46 37Q43 50 47 61" stroke="#c22a2f" stroke-width="4" fill="none"/>' +
        leg("xm-a", 32, 58, "M32 58 L20 69 L12 82", "#a87447") + leg("xm-b", 76, 56, "M76 56 L90 62 L99 74", "#a87447") + "</g></g>";
    }
    return '<svg viewBox="0 -24 640 190" aria-hidden="true">' +
      '<g fill="none" stroke="#f2c75c" stroke-width="1.8"><path d="M196 74Q255 94 314 79Q374 88 434 65Q494 74 554 51"/></g>' +
      deer(268, 30, 0) + deer(388, 16, 1) + deer(508, 2, 2) +
      '<g class="xm-sleigh">' +
      /* sack and presents */
      '<path d="M34 84C20 62 28 38 48 34C46 28 50 24 56 26C62 22 68 26 66 33C88 38 92 62 82 86Z" fill="#8a5a34"/><path d="M47 35Q57 40 67 34" stroke="#f2c75c" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<g transform="rotate(-12 40 70)"><rect x="22" y="56" width="26" height="26" rx="2" fill="#2f7d52"/><path d="M35 56v26M22 68h26" stroke="#f7e3b0" stroke-width="4"/></g>' +
      /* Santa */
      '<path d="M88 96C84 66 94 50 114 50C136 50 144 70 142 98Z" fill="#d3252b"/><path d="M89 83Q116 90 143 82" stroke="#231815" stroke-width="7" fill="none"/><rect x="118" y="80" width="12" height="10" rx="2" fill="none" stroke="#f2c75c" stroke-width="2.6"/>' +
      '<circle cx="121" cy="38" r="14" fill="#f3c3a0"/><path d="M107 40C106 60 118 68 128 64C139 60 140 48 135 43C130 46 126 42 121 45C116 47 111 45 107 40Z" fill="#fff"/><path d="M120 45Q128 40 137 45Q129 50 120 45Z" fill="#f1ece4"/>' +
      '<circle cx="136" cy="39" r="3.4" fill="#e79a7c"/><circle cx="128" cy="35" r="1.7" fill="#24160d"/>' +
      '<path d="M105 30C104 10 122 4 134 24L137 30Z" fill="#d3252b"/><path d="M112 14C102 8 92 14 88 26L94 28C98 22 104 22 108 24Z" fill="#b51d23"/><circle cx="90" cy="29" r="6" fill="#fff"/><path d="M104 31Q121 23 138 30" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<path d="M118 62Q136 78 160 70" stroke="#b51d23" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M158 63l3 14" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="169" cy="69" r="6.5" fill="#231815"/><path d="M170 69Q184 66 198 75" stroke="#f2c75c" stroke-width="1.8" fill="none"/>' +
      /* sleigh */
      '<path d="M12 62C4 58 2 48 10 45C18 43 23 50 20 56C27 80 50 86 84 86H150C172 86 184 78 188 58C190 48 202 46 206 54C209 62 202 66 198 63C200 96 180 124 150 124H62C32 124 14 98 12 62Z" fill="#a3161c"/>' +
      '<path d="M20 60C27 80 50 87 84 87H150C172 87 185 79 190 60" stroke="#f2c75c" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M36 104Q62 114 100 112T172 100" stroke="#f2c75c" stroke-width="2.2" fill="none" opacity=".85"/><path d="M104 93l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="#f2c75c"/>' +
      '<path d="M64 124l-6 18M146 124l6 18" stroke="#c9973c" stroke-width="5"/><path d="M22 142H176C200 142 214 130 210 116C207 107 196 110 199 118" stroke="#f2c75c" stroke-width="5.5" fill="none" stroke-linecap="round"/>' +
      "</g></svg>";
  }

  var FLIGHT = 2800, SHOW = 3000, flying = false;
  /* The opening: page blurred, "Merry Christmas" in the middle, gone after SHOW ms */
  function curtain() {
    var c = document.createElement("div");
    c.className = "xm-curtain";
    c.appendChild(greeting("Merry Christmas"));
    document.body.appendChild(c);
    c.addEventListener("touchmove", function (e) { e.preventDefault(); }, { passive: false });
    c.addEventListener("wheel", function (e) { e.preventDefault(); }, { passive: false });
    setTimeout(function () { c.remove(); }, SHOW);
  }

  function fly() {
    if (calm || flying) return;
    flying = true;
    flying = true;
    var vw = window.innerWidth, vh = window.innerHeight, w = Math.min(620, vw * .95);
    var sky = document.createElement("div"), santa = document.createElement("div");
    sky.className = "xm-sky"; sky.setAttribute("aria-hidden", "true");
    santa.className = "xm-santa"; santa.style.width = w + "px"; santa.innerHTML = santaSvg();
    var at = function (p) { return [-w + (vw + w) * p, vh * .24 - vh * .12 * p + Math.sin(p * 6.28) * 16]; };
    var steps = [];
    for (var i = 0; i <= 24; i++) {
      var a = at(i / 24), n = at(i / 24 + .01);
      steps.push({ transform: "translate(" + a[0].toFixed(1) + "px," + a[1].toFixed(1) + "px) rotate(" + (Math.atan2(n[1] - a[1], n[0] - a[0]) * 28).toFixed(2) + "deg)" });
    }
    for (var k = 0; k < 60; k++) {                /* gold dust left behind the sleigh */
      var p = k / 60, d = document.createElement("i"), q = at(p);
      d.className = "xm-dust";
      d.style.cssText = "left:" + (q[0] + w * .03 + Math.random() * 12) + "px;top:" + (q[1] + w * (.12 + Math.random() * .12)) + "px;--s:" + (2 + Math.random() * 3).toFixed(1) + "px;--d:" + Math.round(p * FLIGHT) + "ms";
      sky.appendChild(d);
    }
    sky.appendChild(santa);
    document.body.appendChild(sky);
    santa.animate(steps, { duration: FLIGHT, fill: "both" });
    setTimeout(function () { flying = false; sky.remove(); }, FLIGHT + 900);
  }

  /* The opening plays once per visit: a refresh or another page doesn't repeat it,
     a new tab does. */
  function arrival() {
    var KEY = "xm-opened", seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
    if (seen || calm) return;
    document.documentElement.classList.remove("show-intro");   /* one opening at a time */
    curtain(); fly();
    setTimeout(function () { try { sessionStorage.setItem(KEY, "1"); } catch (e) {} }, SHOW - 100);
  }

  function start() {
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var hero = document.querySelector(C.hero), foot = document.querySelector(C.footer);
    if (hero) {
      if (getComputedStyle(hero).position === "static") hero.style.position = "relative";
      var g = garland(hero);
      if (C.header) {                             /* fixed navbar: hang just below it */
        var head = document.querySelector(C.header);
        var place = function () { if (window.scrollY < 5) g.style.top = head.offsetHeight + C.drop + "px"; };
        place();
        window.addEventListener("resize", place);
        window.addEventListener("load", place);
      } else g.style.top = "0";
      snow(hero);
      var spot = C.greetBefore && document.querySelector(C.greetBefore);
      if (spot) spot.parentNode.insertBefore(greeting("Merry Christmas"), spot);
    }
    if (foot) {
      var f = document.createElement("div");
      f.className = "xm-foot";
      f.style.marginTop = "-" + getComputedStyle(foot).paddingTop;
      foot.insertBefore(f, foot.firstChild);
      f.appendChild(greeting(C.footText));
      garland(f).style.top = "0";
      foot.classList.add("xm-snowy");
      snow(foot);
    }
    window.dispatchEvent(new Event("resize"));   /* let the page re-measure around the greeting */
    arrival();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
