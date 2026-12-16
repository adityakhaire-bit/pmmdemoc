/* fx.js: scroll-driven 3D hook wall and pinned reels showcase.
   Exposes PMM.fx.hookHtml(), PMM.fx.reelsHtml(), PMM.fx.mount(root) and PMM.fx.unmount(). */
(function () {
  "use strict";

  var P = window.PMM;
  var S = P.site;
  var catLabel = {};
  S.cats.forEach(function (c) { catLabel[c.id] = c.label; });

  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // Brands on the opening wall: two columns of four.
  var WALL_LEFT = ["batti", "pg", "maniac", "philips"];
  var WALL_RIGHT = ["zepto", "chaleya", "vmart", "marico"];

  // Reels showcase, in scroll order. Figures and taglines come from the brand records.
  var REELS = ["batti", "maniac", "vmart", "pg", "chaleya"];

  // Wall geometry in px. A card is 190 x 260 with a 40px gap, so the pitch is 300.
  // The gap is wider than the tilt needs, so neighbouring cards never touch at any scroll position.
  var CARD_W = 190, CARD_H = 260, GAP = 40;
  var PITCH = CARD_H + GAP;
  var PERIOD = 4 * PITCH;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function wrap(x, m) { return ((x % m) + m) % m; }
  function all(root, sel) { return [].slice.call(root.querySelectorAll(sel)); }

  function brandById(id) {
    for (var i = 0; i < P.brands.length; i++) {
      if (P.brands[i].id === id) return P.brands[i];
    }
    return null;
  }

  // 0 at the top of the section, 1 at its end, measured across the pinned range.
  function progressOf(el) {
    var range = el.offsetHeight - window.innerHeight;
    return range > 0 ? clamp(-el.getBoundingClientRect().top / range, 0, 1) : 0;
  }

  /* ---------- Opening hook markup ---------- */
  function wallCard(b) {
    return '<a class="wall-card" href="#brand-' + esc(b.id) + '" style="--tc:' + esc(b.color) + '">' +
      '<span class="wc-name">' + esc(b.name) + '</span>' +
      '<span class="wc-sub">' + esc(catLabel[b.cat]) + '</span></a>';
  }

  function wallCol(side, ids) {
    var cards = ids.map(function (id) {
      var b = brandById(id);
      return b ? wallCard(b) : "";
    }).join("");
    return '<div class="wall-col ' + side + '">' + cards + '</div>';
  }

  function hookHtml() {
    return '<section class="fx-hook" id="home" data-fx="hook" aria-label="Introduction" style="height:calc(100vh + 180vh)">' +
      '<div class="fx-stage">' +
        wallCol("l", WALL_LEFT) +
        wallCol("r", WALL_RIGHT) +
        '<div class="fx-center">' +
          '<span class="fx-badge">Creator campaigns across India</span>' +
          '<h1 class="fx-title">Purple <span>Mango</span><br>Media</h1>' +
          '<p class="fx-sub">Influencer, meme and edit-page campaigns for brands that want to be talked about.</p>' +
          '<div class="hero-cta"><a class="btn" href="#work">Explore the work</a><a class="btn ghost" href="#contact">Let’s connect</a></div>' +
        '</div>' +
        '<p class="fx-hint" aria-hidden="true">Scroll to move the wall</p>' +
      '</div></section>';
  }

  /* ---------- Reels showcase markup ---------- */
  function reelsHtml() {
    var list = REELS.map(brandById).filter(Boolean);
    var n = list.length;
    function each(fn) { return list.map(fn).join(""); }

    var bgs = each(function (b, i) {
      return '<div class="rl-bg" data-i="' + i + '" style="--c:' + esc(b.color) + '"></div>';
    });
    var left = each(function (b, i) {
      return '<p class="rl-word" data-i="' + i + '">' + esc(b.name.split(" ")[0]) + '</p>';
    });
    var right = each(function (b, i) {
      return '<p class="rl-word rl-metric" data-i="' + i + '">' + esc(b.hl) + '</p>';
    });
    var screens = each(function (b, i) {
      return '<div class="screen" data-i="' + i + '" style="--c:' + esc(b.color) + '">' +
        '<div class="scr-top"><span class="pill">Reel ' + pad(i + 1) + '</span><span class="pill">' + esc(catLabel[b.cat]) + '</span></div>' +
        '<div class="scr-brand">' + esc(b.name) + '</div>' +
        '<div class="scr-bottom"><span class="scr-metric">' + esc(b.hl) + '</span><span class="shutter" aria-hidden="true"></span></div>' +
        '</div>';
    });
    var items = each(function (b, i) {
      return '<div class="rl-item" data-i="' + i + '"><p class="rl-line">' + esc(b.tag) + '</p>' +
        '<a class="rl-link" href="#brand-' + esc(b.id) + '">Open case study →</a></div>';
    });
    var dots = each(function (b, i) {
      return '<button type="button" class="rl-dot" data-go="' + i + '" data-i="' + i + '" aria-label="Reel ' + (i + 1) + ': ' + esc(b.name) + '"></button>';
    });

    return '<section class="fx-reels" id="reels" data-fx="reels" aria-label="Reels we have produced" style="height:calc(100vh + ' + (n * 90) + 'vh)">' +
      '<div class="rl-stage">' + bgs +
        '<div class="rl-top"><span class="rl-eyebrow">Reels we have produced</span>' +
          '<span class="rl-count"><span class="rl-cur">01</span> / ' + pad(n) + '</span></div>' +
        '<div class="rl-grid">' +
          '<div class="rl-side rl-l"><div class="rl-words">' + left + '</div></div>' +
          '<div class="rl-center"><div class="phone">' +
            '<span class="phone-island" aria-hidden="true"></span>' +
            '<div class="phone-screens">' + screens + '</div>' +
          '</div></div>' +
          '<div class="rl-side rl-r"><div class="rl-words">' + right + '</div></div>' +
        '</div>' +
        '<div class="rl-foot">' +
          '<div class="rl-info">' + items + '</div>' +
          '<div class="rl-ctrl">' +
            '<button type="button" class="rl-nav" data-step="-1" aria-label="Previous reel">←</button>' +
            '<div class="rl-dots">' + dots + '</div>' +
            '<button type="button" class="rl-nav" data-step="1" aria-label="Next reel">→</button>' +
          '</div>' +
        '</div>' +
      '</div></section>';
  }

  /* ---------- Hook: two columns that move against each other ---------- */
  function hookJob(el, isStatic) {
    var stage = el.querySelector(".fx-stage");
    var cols = all(el, ".wall-col").map(function (col) {
      return { dir: col.classList.contains("l") ? -1 : 1, cards: all(col, ".wall-card") };
    });
    var cur = isStatic ? 0 : progressOf(el);

    function paint() {
      var half = (stage.clientHeight / 2) || 1;
      cols.forEach(function (c) {
        // The left column rises as the page scrolls and the right column falls.
        var shift = c.dir < 0 ? -cur * PERIOD : -(1 - cur) * PERIOD;
        c.cards.forEach(function (card, i) {
          var y = wrap(i * PITCH + shift + PERIOD / 2, PERIOD) - PERIOD / 2; // centre offset from the stage middle
          var u = y / half;
          var au = Math.abs(u);
          card.style.transform = "translate3d(" + (-CARD_W / 2) + "px," + (y - CARD_H / 2).toFixed(1) + "px," +
            (-au * 120).toFixed(1) + "px) rotateX(" + (u * -12).toFixed(2) + "deg)";
          // Full opacity out to 90% of the half-height, then a soft fade, so cards leave the frame quietly.
          card.style.opacity = clamp(1 - (au - 0.9) / 0.5, 0, 1).toFixed(3);
        });
      });
    }

    paint();
    return {
      update: function () {
        if (isStatic) return;
        var r = el.getBoundingClientRect();
        if (r.bottom <= 0 || r.top >= window.innerHeight) return;
        cur += (progressOf(el) - cur) * 0.12; // ease toward the scroll position
        paint();
      }
    };
  }

  /* ---------- Reels: a pinned phone that changes reel as you scroll ---------- */
  function reelJob(el, isStatic) {
    var items = all(el, ".rl-item"), words = all(el, ".rl-word"), screens = all(el, ".screen");
    var bgs = all(el, ".rl-bg"), dots = all(el, ".rl-dot"), n = items.length;
    var phone = el.querySelector(".phone");
    var left = el.querySelector(".rl-l .rl-words");
    var right = el.querySelector(".rl-r .rl-words");
    var counter = el.querySelector(".rl-cur");
    var idx = -1;
    var cur = isStatic ? 0 : progressOf(el);

    function setIndex(i) {
      if (i === idx) return;
      idx = i;
      [items, words, screens, bgs, dots].forEach(function (list) {
        list.forEach(function (node) {
          node.classList.toggle("on", Number(node.getAttribute("data-i")) === i);
        });
      });
      counter.textContent = pad(i + 1);
    }

    function paint(p) {
      setIndex(Math.min(n - 1, Math.floor(p * n)));
      var ry = isStatic ? 0 : -22 + 44 * p;                 // the phone turns through the whole sequence
      var rx = isStatic ? 0 : 3 * Math.cos(p * Math.PI * 2);
      var s = isStatic ? 1 : 1.12 - 0.12 * clamp(p * 6, 0, 1); // it settles from a larger frame
      phone.style.transform = "perspective(1400px) rotateY(" + ry.toFixed(2) + "deg) rotateX(" +
        rx.toFixed(2) + "deg) scale(" + s.toFixed(3) + ")";
      var drift = isStatic ? 0 : p * 40;
      left.style.transform = "translate3d(" + (-drift).toFixed(1) + "px,0,0)";
      right.style.transform = "translate3d(" + drift.toFixed(1) + "px,0,0)";
    }

    function goTo(i) {
      i = clamp(i, 0, n - 1);
      if (isStatic) { paint((i + 0.5) / n); return; }
      var r = el.getBoundingClientRect();
      var range = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: window.scrollY + r.top + range * ((i + 0.5) / n), behavior: "smooth" });
    }

    el.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-go], [data-step]");
      if (!btn || !el.contains(btn)) return;
      if (btn.hasAttribute("data-go")) goTo(Number(btn.getAttribute("data-go")));
      else goTo(idx + Number(btn.getAttribute("data-step")));
    });

    paint(isStatic ? 0.5 / n : cur);
    return {
      update: function () {
        if (isStatic) return;
        var r = el.getBoundingClientRect();
        if (r.bottom <= 0 || r.top >= window.innerHeight) return;
        cur += (progressOf(el) - cur) * 0.12;
        paint(cur);
      }
    };
  }

  /* ---------- Mounting ---------- */
  var state = null;

  function tick() {
    if (!state) return;
    state.jobs.forEach(function (j) { j.update(); });
    state.raf = window.requestAnimationFrame(tick);
  }

  function unmount() {
    if (state) window.cancelAnimationFrame(state.raf);
    state = null;
  }

  // Reduced motion and phone widths get a static layout: no pinning, no scroll-linked motion.
  function mount(root) {
    unmount();
    var narrow = !!(window.matchMedia && window.matchMedia("(max-width: 760px)").matches);
    var isStatic = reduce || narrow;
    var jobs = [];
    var hookEl = root.querySelector('[data-fx="hook"]');
    var reelEl = root.querySelector('[data-fx="reels"]');
    if (hookEl) {
      hookEl.classList.toggle("is-static", isStatic);
      jobs.push(hookJob(hookEl, isStatic));
    }
    if (reelEl) {
      reelEl.classList.toggle("is-static", isStatic);
      jobs.push(reelJob(reelEl, isStatic));
    }
    state = { jobs: jobs, raf: 0 };
    if (!isStatic) tick();
  }

  P.fx = { hookHtml: hookHtml, reelsHtml: reelsHtml, mount: mount, unmount: unmount };
})();
