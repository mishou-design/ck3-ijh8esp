(() => {
  "use strict";
  const { categories, videos } = window.CK3_GUIDE;
  const paths = window.CK3_GUIDE.paths || [];
  const main = document.getElementById("main");
  const search = document.getElementById("search");
  const clear = document.getElementById("clear");

  const icons = {
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/><path d="M12 1v2M12 21v2M1 12h2M21 12h2"/>',
    axe: '<path d="M7 22 16 3"/><path d="M13 4c4-2 7-1 9 1-1 4-3 7-7 8l-3-3z"/><path d="M12 6 8 5l1 5 3 1"/>',
    tree: '<path d="M12 22V9M12 9 5 3M12 9l7-6M8 12l-5-2M16 12l5-2M12 22l-5-3M12 22l5-3M12 15l-4-1M12 15l4-1"/>',
    crown: '<path d="m3 7 4.5 4L12 4l4.5 7L21 7l-2 11H5z"/><path d="M5 21h14"/>',
    sword: '<path d="m14 4 6-1-1 6L9 19l-4-4z"/><path d="m4 13 7 7M6 18l-3 3M3 3l6 6M3 3l1 5M21 21l-5-5"/>',
    ship: '<path d="M12 2v15M12 3c5 2 6 6 6 10h-6M11 5C7 7 6 10 6 13h5"/><path d="M2 15h20l-4 5H6z"/>',
    shield: '<path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/><circle cx="12" cy="11" r="3"/>',
    hourglass: '<path d="M6 2h12M6 22h12M7 2v4c0 3 5 4 5 6s-5 3-5 6v4M17 2v4c0 3-5 4-5 6s5 3 5 6v4"/>',
    coins: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 4 16 4 16 0V6M4 12v6c0 4 16 4 16 0v-6"/>',
    mountain: '<path d="m2 20 7-13 4 7 3-4 6 10z"/><path d="m7 11 2 1 2-1"/>',
    cross: '<circle cx="12" cy="10" r="6"/><path d="M12 2v20M5 10h14"/>',
    scroll: '<path d="M6 3h12a3 3 0 0 1 3 3v2h-5M18 3v15a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-2h12v2a3 3 0 0 0 6 0"/><path d="M6 3a3 3 0 0 0-3 3v12M8 8h6M8 12h6"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    lotus: '<path d="M12 21c-5 0-9-3-9-7 3 0 5 1 6 3-1-3-1-7 3-11 4 4 4 8 3 11 1-2 3-3 6-3 0 4-4 7-9 7z"/>',
    horse: '<path d="M4 20c0-6 3-9 7-10l2-5 2 3 4 1-2 3v3l-3 2v3"/><path d="M11 10 8 8"/>',
    camp: '<path d="M12 3 3 20h18z"/><path d="M12 9v11M9 20l3-5 3 5"/>',
    dagger: '<path d="m14 3 7 7-9 9-3-3z"/><path d="m9 16-5 5M6 13l5 5"/>',
    alert: '<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/>'
  };
  const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (icons[name] || icons.shield) + '</svg>';
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
  const link = (target, label) => {
    const [id, sec] = target.split("/");
    const p = paths.find(x => x.id === id);
    const c = categories.find(x => x.id === id);
    const text = label || (p ? p.name : c ? c.name : target);
    return '<a class="inline-link" href="#/' + esc(id) + (sec ? "/" + esc(sec) : "") + '">' + esc(text) + '</a>';
  };
  const fmt = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, t, l) => link(t, l))
    .replace(/\{\{dlc:([^}]+)\}\}/g, (m, d) => '<span class="dlc dlc-no">Needs ' + d + ' DLC (you don\'t have it)</span>')
    .replace(/\{\{have:([^}]+)\}\}/g, (m, d) => '<span class="dlc dlc-yes">' + d + ' (you have it)</span>');
  const plain = s => String(s).replace(/\*\*/g, "")
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, t, l) => l || t)
    .replace(/\{\{dlc:([^}]+)\}\}/g, (m, d) => "Needs " + d + " DLC (you don't have it)")
    .replace(/\{\{have:([^}]+)\}\}/g, (m, d) => d + " (you have it)");
  const norm = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ð/gi, "d").replace(/þ/gi, "th").replace(/ø/gi, "o").toLowerCase();

  let lastSearch = "";
  let returnToSearch = false;

  const emblem = '<svg class="emblem" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="60" cy="60" r="47" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 5"/><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M60 22v55M60 26c22 8 27 25 27 40H60M57 34C40 42 35 53 35 66h22"/><path d="M22 68c2 17 15 25 38 25s36-8 38-25c-6 5-13 7-20 8H42c-7-1-14-3-20-8z"/><path d="M98 68c6-3 7-12 1-15-5-2-8 3-5 6M22 68c-5-2-6-7-3-10M35 101c8-4 16-4 25 0s17 4 25 0"/></g><g fill="currentColor"><circle cx="43" cy="80" r="2.5"/><circle cx="60" cy="82" r="2.5"/><circle cx="77" cy="80" r="2.5"/></g></svg>';

  const groups = [
    { key: "start", title: "Start Here", ids: ["start", "dlc", "faq"] },
    { key: "core", title: "Core Systems", ids: ["succession", "titles", "vassals", "army", "war", "raiding", "currency", "stress", "lifestyles", "schemes", "council", "faith", "culture", "economy", "dread", "factions", "travel", "events", "legacies", "government", "kingdoms"] },
    { key: "paths", title: "Paths & Starts", ids: ["ivar", "catholic"] }
  ];

  const card = (c, href, label) => '<a class="card" href="' + href + '"><span class="card-icon">' + icon(c.icon) + '</span><span class="card-body"><span class="card-title">' + esc(c.name) + '</span><span class="card-desc">' + esc(c.short) + '</span>' + (label ? '<span class="card-tag">' + esc(label) + '</span>' : '') + '</span><span class="chev" aria-hidden="true">›</span></a>';

  function home() {
    const used = new Set();
    let chapters = "";
    for (const g of groups) {
      const list = g.ids.map(id => categories.find(c => c.id === id)).filter(Boolean);
      list.forEach(c => used.add(c.id));
      chapters += '<div class="list-heading sub"><h2>' + esc(g.title) + '</h2><span>' + list.length + ' chapters</span></div><nav class="cards" aria-label="' + esc(g.title) + '">' + list.map(c => card(c, "#/" + c.id)).join("") + '</nav>';
    }
    const rest = categories.filter(c => !used.has(c.id));
    if (rest.length) chapters += '<nav class="cards">' + rest.map(c => card(c, "#/" + c.id)).join("") + '</nav>';
    const ohno = categories.find(c => c.id === "ohno");
    return '<section class="hero">' + emblem +
      '<p class="eyebrow">Crusader Kings III · 1.21.2</p>' +
      '<h1>The Ruler’s<br>Handbook</h1>' +
      '<p class="hero-copy">Pick a path and get a roadmap for it, or dig into any system. Hopping between characters is a great way to learn.</p>' +
      '<a class="primary" href="#/paths">Pick your path <span aria-hidden="true">→</span></a>' +
      '</section>' +
      '<nav class="quick" aria-label="Quick links">' +
      '<a href="#/paths"><span class="card-icon">' + icon("compass") + '</span><span><strong>Pick your path</strong><small>' + paths.length + ' ways to play</small></span></a>' +
      (ohno ? '<a href="#/ohno"><span class="card-icon alert">' + icon("alert") + '</span><span><strong>Oh No! Quick Fixes</strong><small>Realm split, broke, revolts…</small></span></a>' : '') +
      '<a href="#/dlc"><span class="card-icon">' + icon("scroll") + '</span><span><strong>Your DLC</strong><small>What you have and what needs DLC</small></span></a>' +
      '</nav>' +
      '<div class="list-heading"><h2>Chapters</h2><span>' + categories.length + ' topics</span></div>' +
      chapters +
      '<details class="install"><summary>Add this guide to your iPhone</summary><p>In Safari, tap the Share button, then <strong>Add to Home Screen</strong>.</p></details>';
  }

  function pathList() {
    return '<a class="back" href="#/">← Home</a>' +
      '<section class="chapter-head"><span class="chapter-icon">' + icon("compass") + '</span><p class="eyebrow">Pick your path</p><h1>Ways to Play</h1><p>Choose the kind of game you want. Each path explains why things work the way they do and gives a roadmap, but leaves the choices to you.</p></section>' +
      '<nav class="cards" aria-label="Paths">' + paths.map(p => card(p, "#/" + p.id)).join("") + '</nav>';
  }

  function videoHTML(id) {
    const v = videos[id];
    const url = "https://www.youtube.com/watch?v=" + encodeURIComponent(id);
    return '<article class="video">' +
      '<div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '" title="' + esc(v.title) + '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>' +
      '<div class="video-info"><h3>' + esc(v.title) + '</h3><p class="meta">' + esc(v.author) + ' · ' + esc(v.year) + (v.flag ? ' <span class="badge">' + (v.flag === "dlc" ? "extra DLC" : esc(v.flag)) + '</span>' : '') + '</p>' +
      (v.note ? '<p class="video-note">' + esc(v.note) + '</p>' : '') +
      '<a class="watch" href="' + url + '" target="_blank" rel="noopener noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a></div></article>';
  }

  function category(c, isPath) {
    const list = isPath ? paths : categories;
    const idx = list.indexOf(c);
    const prev = list[idx - 1], next = list[idx + 1];
    const backHref = isPath ? "#/paths" : "#/";
    const backText = isPath ? "← All paths" : "← All chapters";
    const eyebrow = isPath ? "Path " + (idx + 1) + " of " + paths.length : "Chapter " + (idx + 1) + " of " + categories.length;
    return (returnToSearch ? '<button type="button" class="back" id="back-search">← Back to search results</button>' : '<a class="back" href="' + backHref + '">' + backText + '</a>') +
      '<section class="chapter-head"><span class="chapter-icon">' + icon(c.icon) + '</span><p class="eyebrow">' + eyebrow + '</p><h1>' + esc(c.name) + '</h1><p>' + fmt(c.intro) + '</p></section>' +
      '<details class="toc"><summary>In this ' + (isPath ? 'path' : 'chapter') + '</summary><ul>' +
      c.sections.map(s => '<li><a href="#/' + c.id + '/' + s.id + '">' + esc(s.title) + '</a></li>').join("") +
      (c.videos.length ? '<li><a href="#/' + c.id + '/videos">Watch and learn</a></li>' : '') + '</ul></details>' +
      c.sections.map(s => '<section class="section" id="' + s.id + '"><h2>' + esc(s.title) + '</h2><p>' + fmt(s.text) + '</p>' +
        (s.items.length ? '<ul>' + s.items.map(x => '<li>' + fmt(x) + '</li>').join("") + '</ul>' : '') +
        (s.note ? '<p class="note">' + fmt(s.note) + '</p>' : '') +
        (s.trythis ? '<div class="try"><strong class="try-label">Try this</strong><p>' + fmt(s.trythis) + '</p></div>' : '') +
        '</section>').join("") +
      (c.videos.length ? '<section class="videos" id="videos"><p class="eyebrow">Watch and learn</p><h2>Videos</h2>' + c.videos.map(videoHTML).join("") + '</section>' : '') +
      (isPath ? '<p class="path-save">Manual save! Save before a big war, a risky scheme, or when your ruler gets old.</p>' : '') +
      '<nav class="pager" aria-label="' + (isPath ? "More paths" : "More chapters") + '">' +
      (prev ? '<a href="#/' + prev.id + '"><small>Previous ' + (isPath ? "path" : "chapter") + '</small>' + esc(prev.name) + '</a>' : '') +
      (next ? '<a href="#/' + next.id + '"><small>Next ' + (isPath ? "path" : "chapter") + '</small>' + esc(next.name) + '</a>' : '') +
      '</nav>';
  }

  const index = [];
  index.push({ c: { name: "Pick your path" }, title: "Pick your path: ways to play", text: paths.map(p => p.name + ": " + p.short).join(" · "), href: "#/paths" });
  for (const c of paths) {
    index.push({ c: { name: "Path · " + c.name }, title: c.name, text: c.short + " " + plain(c.intro), href: "#/" + c.id });
    for (const s of c.sections) {
      index.push({ c: { name: "Path · " + c.name }, title: s.title, text: [s.text, ...s.items, s.note, s.trythis].filter(Boolean).map(plain).join(" · "), href: "#/" + c.id + "/" + s.id });
    }
    for (const id of c.videos) {
      const v = videos[id];
      index.push({ c: { name: "Path · " + c.name }, title: v.title, text: "Video · " + v.author + " · " + v.year + " · " + v.note, href: "#/" + c.id + "/videos" });
    }
  }
  for (const c of categories) {
    index.push({ c, title:c.name, text:c.short + " " + plain(c.intro), href:"#/" + c.id });
    for (const s of c.sections) {
      index.push({ c, title:s.title, text:[s.text, ...s.items, s.note, s.trythis].filter(Boolean).map(plain).join(" · "), href:"#/" + c.id + "/" + s.id });
    }
    for (const id of c.videos) {
      const v = videos[id];
      index.push({ c, title:v.title, text:"Video · " + v.author + " · " + v.year + " · " + v.note, href:"#/" + c.id + "/videos" });
    }
  }
  for (const e of index) { e.nt = norm(e.title); e.nx = norm(e.text); e.nc = norm(e.c.name); }

  const synonyms = {
    "holy site":["holy sites"], "capital":["capital"], "maa":["men-at-arms"],
    "feudalism":["feudal"], "money":["gold"], "inheritance":["succession"],
    "monk":["monastic"], "vikings":["viking"], "asatru":["asatru"],
    "broke":["gold", "income"], "money":["gold"], "revolt":["faction"], "revolting":["faction"],
    "muslim":["clan", "islam"], "islam":["muslim"], "india":["hindu", "indian"], "hindu":["india"],
    "republic":["republican", "merchant"], "merchant":["trade", "republic"], "adventurer":["landless", "camp"],
    "nomad":["nomadic", "steppe"], "byzantine":["administrative", "byzantium"], "pope":["head of faith", "clergy"],
    "tall":["playing tall"], "split":["partition", "succession"], "heir":["succession", "heir"]
  };

  function highlight(text, terms) {
    // Highlight on original text by mapping normalized characters back to source indices.
    let n = "", map = [];
    for (let i = 0; i < text.length; i++) {
      const part = norm(text[i]);
      for (let j = 0; j < part.length; j++) { n += part[j]; map.push(i); }
    }
    const ranges = [];
    for (const t of terms) {
      if (!t) continue;
      let p = 0;
      while ((p = n.indexOf(t, p)) !== -1) {
        ranges.push([map[p], map[p + t.length - 1] + 1]);
        p += t.length;
      }
    }
    ranges.sort((a,b) => a[0] - b[0]);
    let out = "", end = 0;
    for (const [a,b] of ranges) {
      if (a < end) {
        if (b > end) { out += esc(text.slice(end,b)); end = b; }
        continue;
      }
      out += esc(text.slice(end,a)) + "<mark>" + esc(text.slice(a,b)) + "</mark>";
      end = b;
    }
    return out + esc(text.slice(end));
  }

  function results(q) {
    const nq = norm(q.trim());
    const terms = nq.split(/\s+/).filter(Boolean);
    const found = [];
    for (const e of index) {
      let score = 0, ok = true;
      for (const t of terms) {
        const variants = [t, ...(synonyms[t] || [])];
        let s = 0;
        for (const v of variants) {
          if (e.nt.includes(v)) s = Math.max(s, 10);
          if (e.nx.includes(v)) s = Math.max(s, s + 3);
          if (e.nc.includes(v)) s = Math.max(s, 2);
        }
        if (!s) { ok = false; break; }
        score += s;
      }
      if (ok) {
        if (e.nt.includes(nq)) score += 12;
        if (e.nx.includes(nq)) score += 5;
        found.push({e,score});
      }
    }
    found.sort((a,b) => b.score - a.score);
    let html = '<section class="results"><div class="list-heading"><h1>Search results</h1><span>' + found.length + (found.length === 1 ? ' result' : ' results') + '</span></div>';
    if (!found.length) html += '<p class="empty">Nothing found for “' + esc(q.trim()) + '”. Try a shorter word, like “raid”, “heir”, or “capital”.</p>';
    for (const {e} of found) {
      let start = 0;
      const positions = terms.map(t => e.nx.indexOf(t)).filter(p => p >= 0);
      if (positions.length) {
        const first = Math.min(...positions);
        if (first > 70) start = first - 55;
      }
      // Normalized text is usually the same length; fall back if it differs.
      if (norm(e.text).length !== e.text.length) start = 0;
      if (start > 0) {
        const sp = e.text.indexOf(" ", start);
        if (sp >= 0) start = sp + 1;
      }
      let excerpt = e.text.slice(start, start + 210);
      if (start + 210 < e.text.length) {
        const sp = excerpt.lastIndexOf(" ");
        if (sp > 120) excerpt = excerpt.slice(0,sp);
        excerpt += "…";
      }
      if (start > 0) excerpt = "…" + excerpt;
      html += '<a class="result" href="' + e.href + '"><span class="result-cat">' + esc(e.c.name) + '</span><span class="result-title">' + highlight(e.title,terms) + '</span><span class="result-text">' + highlight(excerpt,terms) + '</span></a>';
    }
    return html + '</section>';
  }

  function parse() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const c = categories.find(x => x.id === parts[0]);
    const p = paths.find(x => x.id === parts[0]);
    return { c, p, list: parts[0] === "paths", target: parts[1] || "" };
  }

  function render(opts = {}) {
    const {c,p,list,target} = parse();
    const q = search.value.trim();
    const page = c || p;
    clear.hidden = !q;
    document.getElementById("home-link").hidden = !page && !list && !q;
    document.querySelector(".topbar .version").hidden = !!page || !!list || !!q;
    if (opts.searching && q) {
      main.innerHTML = results(q);
      document.title = "Search · CK3 Handbook";
      return;
    }
    if (p) {
      main.innerHTML = category(p, true);
      document.title = p.name + " · CK3 Handbook";
      const b = document.getElementById("back-search");
      if (b) b.addEventListener("click", () => {
        search.value = lastSearch;
        render({searching:true});
        window.scrollTo(0,0);
      });
    } else if (list) {
      main.innerHTML = pathList();
      document.title = "Pick your path · CK3 Handbook";
    } else if (c) {
      main.innerHTML = category(c);
      document.title = c.name + " · CK3 Handbook";
      const b = document.getElementById("back-search");
      if (b) b.addEventListener("click", () => {
        search.value = lastSearch;
        render({searching:true});
        window.scrollTo(0,0);
      });
    } else {
      main.innerHTML = home();
      document.title = "CK3 Handbook";
    }
    if (page && target) {
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({block:"start"});
        el.classList.add("flash");
        setTimeout(() => el.classList.remove("flash"), 1800);
        return;
      }
    }
    window.scrollTo(0,0);
  }

  search.addEventListener("input", () => {
    const q = search.value.trim();
    if (q) lastSearch = search.value;
    render({searching:!!q});
  });
  search.addEventListener("keydown", e => {
    if (e.key === "Enter") search.blur();
    if (e.key === "Escape") { search.value = ""; render(); }
  });
  clear.addEventListener("click", () => { search.value = ""; render(); search.focus(); });

  document.addEventListener("click", e => {
    const a = e.target.closest("a[href^='#/']");
    if (!a) return;
    if (a.classList.contains("result")) {
      lastSearch = search.value;
      returnToSearch = true;
      search.value = "";
      if (a.getAttribute("href") === location.hash) { e.preventDefault(); render(); }
    } else {
      if (search.value) { search.value = ""; }
      if (!a.closest(".toc")) {
        // Keep the return-to-search option only for the chapter opened from search.
        const current = parse().c;
        const dest = a.getAttribute("href").split("/")[1];
        const cur = current || parse().p;
        if (!cur || cur.id !== dest) returnToSearch = false;
      }
      if (a.getAttribute("href") === location.hash) { e.preventDefault(); render(); }
    }
    search.blur();
  });

  window.addEventListener("hashchange", () => { search.value = ""; render(); });
  document.querySelector(".brand-mark").innerHTML = icon("ship");
  render();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => { navigator.serviceWorker.register("./sw.js").then(r => r.update()).catch(() => {}); });
  }
})();
