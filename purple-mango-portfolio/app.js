(function () {
  "use strict";

  var P = window.PMM;
  var S = P.site;
  var view = document.getElementById("view");
  var catLabel = {};
  S.cats.forEach(function (c) { catLabel[c.id] = c.label; });
  var workState = { cat: "all", q: "" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function brandById(id) {
    for (var i = 0; i < P.brands.length; i++) {
      if (P.brands[i].id === id) return P.brands[i];
    }
    return null;
  }

  function sectionHead(eyebrow, title, lede) {
    return '<div class="section-head">' +
      '<div class="eyebrow">' + esc(eyebrow) + '</div>' +
      '<h2 class="h-lg">' + esc(title) + '</h2>' +
      '<span class="bar" aria-hidden="true"></span>' +
      (lede ? '<p class="lede">' + esc(lede) + '</p>' : '') +
      '</div>';
  }

  /* ---------- Home ---------- */
  function renderHome() {
    var highlights = S.highlights.map(brandById).filter(Boolean);

    // Opening hook (scroll-driven 3D wall) and the pinned reels showcase, both built in fx.js.
    var hook = P.fx.hookHtml() +
      '<div class="wrap"><p class="hook-bio">For FY25–26 we have run <mark>350+</mark> campaigns across <mark>15+</mark> verticals, drawing on a network of <mark>50,000+</mark> creators to deliver <mark>200M+</mark> content reach across Instagram and YouTube.</p></div>';
    var reels = P.fx.reelsHtml();

    var hero =
      '<div class="wrap"><section class="hero" id="hero"><div>' +
        '<div class="eyebrow">Creator &amp; meme marketing agency</div>' +
        '<h2 class="h-xl">Creator-led campaigns that move people</h2>' +
        '<p class="lede">We plan, produce and amplify influencer, meme and edit-page campaigns for brands across beauty, food, travel, retail, auto, films and music. Open any brand to see the work behind it.</p>' +
        '<div class="hero-cta"><a class="btn" href="#work">Explore the work</a><a class="btn ghost" href="#contact">Let’s connect</a></div>' +
      '</div>' +
      '<div class="hero-art" aria-hidden="true">' +
        '<p class="big">Purple <span>Mango</span> Media</p>' +
        '<p>From the first brief to the final report, every campaign is run end to end with clear, measurable results.</p>' +
        '<span class="dot two"></span><span class="dot"></span>' +
      '</div></section></div>';

    var stats =
      '<div class="wrap"><div class="stats">' +
      S.stats.map(function (s) {
        return '<div class="stat"><div class="num">' + esc(s[0]) + '</div><div class="lab">' + esc(s[1]) + '</div><div class="sub">' + esc(s[2]) + '</div></div>';
      }).join("") +
      '</div></div>';

    var best =
      '<section class="section"><div class="wrap">' +
      sectionHead("Best campaigns", "Our biggest results", "A selection of the highest-performing work in the deck, ranked by headline reach. Each card opens the full case study.") +
      '<div class="grid-cards">' +
      highlights.map(function (b) {
        return '<a class="hl-card" href="#brand-' + esc(b.id) + '">' +
          '<span class="k">' + esc(catLabel[b.cat]) + '</span>' +
          '<span class="m">' + esc(b.hl) + '</span>' +
          '<span class="t">' + esc(b.name) + '</span>' +
          '<span class="d">' + esc(b.tag) + '</span>' +
          '<span class="go">Open case study →</span></a>';
      }).join("") +
      '</div>' +
      '<p class="note"><a href="#work" style="color:var(--purple-ink);font-weight:700">See all ' + P.brands.length + ' case studies →</a></p>' +
      '</div></section>';

    var services =
      '<section class="section" id="services"><div class="wrap">' +
      sectionHead("What we do", "Services", "Creator, meme and community activations, built to reach the right audience at every touchpoint.") +
      '<div class="grid-cards">' +
      S.services.map(function (s) {
        return '<div class="svc"><span class="ic" aria-hidden="true">→</span><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></div>';
      }).join("") +
      '</div>' +
      '<h3 class="subhead">Music, film &amp; entertainment</h3>' +
      '<div class="grid-cards">' +
      S.entServices.map(function (s) {
        return '<div class="svc"><span class="ic" aria-hidden="true">♪</span><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></div>';
      }).join("") +
      '</div></div></section>';

    var roster = (function () {
      var items = S.roster.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join("");
      return '<div class="roster" aria-label="Brands we have worked with">' +
        '<div class="roster-track"><div>' + items + '</div><div aria-hidden="true">' + items + '</div></div></div>';
    })();

    var network =
      '<section class="section" id="network"><div class="wrap">' +
      sectionHead("Influencer network", "A network built in tiers", "From celebrities to nano creators, we can match the right voice to the right budget and audience.") +
      '<div class="table-wrap"><table class="tiers">' +
      '<thead><tr><th scope="col">Tier</th><th scope="col">Category</th><th scope="col">Followers</th><th scope="col">Available creators</th><th scope="col">Platforms</th></tr></thead><tbody>' +
      S.tiers.map(function (t) {
        return '<tr><td class="tier">' + esc(t[0]) + '</td><td>' + esc(t[1]) + '</td><td>' + esc(t[2]) + '</td><td>' + esc(t[3]) + '</td><td>Instagram / YouTube / Twitter</td></tr>';
      }).join("") +
      '</tbody></table></div>' +
      '<p class="note">An influencer pool of 50,000+ creators, divided across these categories:</p>' +
      '<div class="pills">' + S.verticals.map(function (v) { return '<span>' + esc(v) + '</span>'; }).join("") + '</div>' +
      '</div></section>';

    var process =
      '<section class="section" id="process"><div class="wrap">' +
      sectionHead("How we work", "Our execution model", "Seven steps from brief to report, with a clear owner and timeline at each stage.") +
      '<ol class="steps">' +
      S.steps.map(function (s, i) {
        return '<li class="step"><span class="n">' + (i + 1) + '</span><div><h3>' + esc(s[0]) + '</h3><p>' + esc(s[2]) + '</p></div><span class="when">' + esc(s[1]) + '</span></li>';
      }).join("") +
      '</ol>' +
      '<h3 class="subhead">Why partner with us</h3>' +
      '<div class="why">' +
      S.why.map(function (w) {
        return '<div class="card"><h3>' + esc(w[0]) + '</h3><p>' + esc(w[1]) + '</p></div>';
      }).join("") +
      '</div></div></section>';

    var connect =
      '<div class="wrap" id="contact"><section class="connect">' +
      '<div><div class="eyebrow" style="color:#fff;opacity:.85">Get in touch</div>' +
      '<h2 class="h-xl">Let’s <span>connect</span></h2>' +
      '<p>Tell us about the brand, the audience and the outcome you want. We will come back with a plan, a creator shortlist and a timeline.</p></div>' +
      '<div><a class="btn mango" href="mailto:' + esc(S.email) + '">Email us</a>' +
      '<div class="mail">' + esc(S.email) + '</div></div>' +
      '</section></div>';

    view.innerHTML = hook + reels + hero + stats + best + services + roster + network + process + connect;
    P.fx.mount(view);
  }

  /* ---------- Work grid ---------- */
  function tileHtml(b) {
    return '<a class="tile" href="#brand-' + esc(b.id) + '" style="--tc:' + esc(b.color) + '" aria-label="' + esc(b.name) + ': case study">' +
      '<span class="wm">' + esc(b.name) + '</span>' +
      '<span class="sub">' + esc(catLabel[b.cat]) + '</span>' +
      '<span class="reveal" aria-hidden="true"><span class="m">' + esc(b.hl) + '</span><span class="cta">Open case study →</span></span>' +
      '</a>';
  }

  function renderTiles() {
    var q = workState.q;
    var list = P.brands.filter(function (b) {
      var okCat = workState.cat === "all" || b.cat === workState.cat;
      var hay = (b.name + " " + b.short + " " + b.tag + " " + b.camps.map(function (c) { return c.n; }).join(" ")).toLowerCase();
      return okCat && (!q || hay.indexOf(q) !== -1);
    });
    document.getElementById("tiles").innerHTML = list.map(tileHtml).join("");
    document.getElementById("empty").hidden = list.length !== 0;
  }

  function renderWork() {
    var chips = [{ id: "all", label: "All brands" }].concat(S.cats);
    view.innerHTML =
      '<div class="wrap">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a> / Work</nav>' +
      '<div class="section-head" style="margin-top:24px">' +
        '<div class="eyebrow">Case studies</div>' +
        '<h1 class="h-xl">Our work</h1>' +
        '<span class="bar" aria-hidden="true"></span>' +
        '<p class="lede">Each brand opens its own case study: the objective, what we did, the results and the campaigns behind them. Hover a tile to see its headline result.</p>' +
      '</div>' +
      '<label for="q" class="legend" style="display:block">Search brands or campaigns</label>' +
      '<input class="search" id="q" type="search" placeholder="e.g. Swiggy, Holi, music" autocomplete="off">' +
      '<div class="chips" id="chips" role="group" aria-label="Filter by category">' +
      chips.map(function (c) {
        return '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + (c.id === workState.cat) + '">' + esc(c.label) + '</button>';
      }).join("") +
      '</div>' +
      '<div class="tiles" id="tiles"></div>' +
      '<p class="empty" id="empty" hidden>No brands match that search.</p>' +
      '</div>';

    var input = document.getElementById("q");
    input.value = workState.q;
    input.addEventListener("input", function () {
      workState.q = input.value.trim().toLowerCase();
      renderTiles();
    });

    document.getElementById("chips").addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-cat]");
      if (!btn) return;
      workState.cat = btn.getAttribute("data-cat");
      Array.prototype.forEach.call(this.querySelectorAll("button[data-cat]"), function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderTiles();
    });

    renderTiles();
  }

  /* ---------- Brand case study ---------- */
  function col(title, text) {
    if (!text) return "";
    return '<div class="col"><h2>' + esc(title) + '</h2><p>' + esc(text) + '</p></div>';
  }

  function renderBrand(id) {
    var b = brandById(id);
    if (!b) {
      view.innerHTML = '<div class="wrap"><div class="section-head" style="margin-top:48px"><h1 class="h-xl">Case study not found</h1><p class="lede">That brand is not in the portfolio yet.</p><div class="hero-cta"><a class="btn" href="#work">Back to all work</a></div></div></div>';
      return;
    }

    var kpis = b.kpis.length
      ? '<div class="kpis">' + b.kpis.map(function (k) {
          return '<div class="kpi"><div class="v">' + esc(k[0]) + '</div><div class="l">' + esc(k[1]) + '</div></div>';
        }).join("") + '</div>'
      : "";

    var camps = b.camps.map(function (c) {
      return '<article class="camp' + (c.best ? ' best' : '') + '">' +
        (c.best ? '<span class="badge">Best work</span>' : '') +
        '<h3>' + esc(c.n) + '</h3>' +
        '<p>' + esc(c.d) + '</p>' +
        (c.m ? '<div class="m">' + esc(c.m) + '</div>' : '') +
        '</article>';
    }).join("");

    var sibs = P.brands.filter(function (x) { return x.cat === b.cat; });
    var idx = sibs.indexOf(b);
    var pager = "";
    if (sibs.length > 1) {
      var prev = sibs[(idx - 1 + sibs.length) % sibs.length];
      var next = sibs[(idx + 1) % sibs.length];
      pager = '<nav class="pager" aria-label="More case studies in this category">' +
        '<a href="#brand-' + esc(prev.id) + '">← ' + esc(prev.name) + '</a>' +
        '<a href="#work">All work</a>' +
        '<a href="#brand-' + esc(next.id) + '">' + esc(next.name) + ' →</a>' +
        '</nav>';
    }

    view.innerHTML =
      '<div class="wrap">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a> / <a href="#work">Work</a> / ' + esc(b.name) + '</nav>' +
      '<header class="brand-head">' +
        '<div class="brand-badge" style="--bc:' + esc(b.color) + '"><span class="wm">' + esc(b.name) + '</span></div>' +
        '<div>' +
          '<div class="eyebrow">' + esc(catLabel[b.cat]) + '</div>' +
          '<h1>' + esc(b.name) + '</h1>' +
          '<p class="tag">' + esc(b.tag) + '</p>' +
          kpis +
        '</div>' +
      '</header>' +
      '<div class="cols">' + col("Objective", b.obj) + col("What we did", b.did) + col("Results", b.res) + '</div>' +
      '<h2 class="subhead">Campaigns</h2>' +
      '<div class="camps">' + camps + '</div>' +
      '<p class="legend">Gold-edged cards mark the best work, picked by the headline numbers in our pitch deck.</p>' +
      pager +
      '</div>';
  }

  /* ---------- Routing (plain #name hashes only) ---------- */
  function setNav(page) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-nav]"), function (a) {
      if (a.getAttribute("data-nav") === page) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function route() {
    P.fx.unmount();
    var h = decodeURIComponent((location.hash || "").replace(/^#/, "")) || "home";
    var page = "home";

    if (h.indexOf("brand-") === 0) {
      renderBrand(h.slice(6));
      page = "work";
      window.scrollTo(0, 0);
    } else if (h === "work") {
      renderWork();
      page = "work";
      window.scrollTo(0, 0);
    } else {
      renderHome();
      var target = document.getElementById(h);
      if (target && h !== "home") {
        target.scrollIntoView({ block: "start" });
      } else {
        window.scrollTo(0, 0);
      }
      if (h === "services" || h === "network" || h === "process" || h === "contact" || h === "reels") page = h;
    }
    setNav(page);
  }

  window.addEventListener("hashchange", route);
  route();
})();
