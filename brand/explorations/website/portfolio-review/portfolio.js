/* Private portfolio review prototype (WEB-004 to WEB-010, PORT-001). Reads sequence.json and projects.json.
   Artwork is served from the git-ignored assets/ folder. Missing artwork renders an honest fallback tile.
   Navigation never depends on this script: header links and the noscript list work without it. */
window.PortfolioReview = (function () {
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { n.appendChild(c); });
    return n;
  }
  function getJSON(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r.json(); }); }
  function load() {
    return Promise.all([getJSON('projects.json'), getJSON('sequence.json'), getJSON('case-data.json')]).then(function (a) {
      var by = {}, cd = a[2].projects;
      a[0].projects.forEach(function (p) {
        var c = cd[p.slug]; if (!c) return;
        var st = {}; c.plates.forEach(function (x) { st[x.id] = x; });
        /* PORT-002 and PORT-003: only plates that passed the per-plate review are shown. Held plates are listed apart. */
        var pass = [], held = [];
        p.media.forEach(function (m) {
          var r = st[m.id]; if (!r) return;
          if (r.status === 'pass') pass.push(Object.assign({}, m, { kind: r.kind, caption: r.caption || m.caption }));
          else if (r.status === 'hold') held.push(m);
        });
        by[p.slug] = Object.assign({}, p, { media: pass, held: held, cover: c.cover });
      });
      return a[1].sequence.map(function (s) { var p = by[s.slug]; return p ? Object.assign({}, s, { project: p }) : null; })
        .filter(function (x) { return x && x.project.media && x.project.media.length; }); /* PORT-001: omit a project with no passing plate rather than show it empty */
    });
  }
  function cover(p) { return p.media.filter(function (m) { return m.id === p.cover; })[0] || p.media[0]; }
  function img(m) {
    var i = el('img', { src: m.src, alt: m.alt, width: m.width, height: m.height, loading: 'lazy', decoding: 'async' });
    i.addEventListener('error', function () {
      var fb = el('p', { 'class': 'todo', role: 'img', 'aria-label': 'Asset unavailable', text: 'Asset unavailable in this preview' });
      if (i.parentNode) i.parentNode.replaceChild(fb, i);
    });
    return i;
  }

  /* WEB-006 scroll reveal. Desktop only, one-way (never shrinks on exit), transform and opacity only. */
  function reveal(plates) {
    if (reduced || !matchMedia('(min-width: 901px)').matches) return;
    document.documentElement.classList.add('reveal-on');
    var items = plates.map(function (n) { return { n: n, p: 0 }; }), tick = false;
    function update() {
      tick = false; var vh = innerHeight;
      items.forEach(function (it) {
        if (it.p >= 1) return;
        var top = it.n.getBoundingClientRect().top;
        var p = Math.max(0, Math.min(1, (vh * 0.98 - top) / (vh * 0.4)));
        if (p > it.p) { it.p = p; it.n.style.setProperty('--p', p.toFixed(3)); }
      });
    }
    function req() { if (!tick) { tick = true; requestAnimationFrame(update); } }
    items.forEach(function (it) { it.n.style.setProperty('--p', '0'); });
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); update();
  }

  /* WEB-008 hero controls and WEB-010 behaviour. */
  function hero() {
    var cv = document.getElementById('field'); if (!cv || !window.ForgeProcedural) return;
    var KEY = 'forge.review.paused', saved = null;
    try { saved = sessionStorage.getItem(KEY); } catch (e) {}
    var paused = saved === null ? reduced : saved === '1'; /* reduced motion starts paused; the user's choice persists for the session */
    var f = ForgeProcedural.create(cv, { mode: 'arc', seed: 2, variation: 85, paused: paused, reduced: reduced });
    var pb = document.getElementById('pause');
    function showPause() { pb.setAttribute('aria-pressed', paused ? 'true' : 'false'); pb.textContent = paused ? 'Resume' : 'Pause'; }
    showPause();
    pb.addEventListener('click', function () {
      paused = !paused; if (paused) f.pause(); else f.resume(); showPause();
      try { sessionStorage.setItem(KEY, paused ? '1' : '0'); } catch (e) {}
    });
    var modes = document.querySelectorAll('[data-mode]');
    modes.forEach(function (b) { b.addEventListener('click', function () {
      modes.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); f.set('mode', b.dataset.mode);
    }); });
    document.getElementById('var').addEventListener('input', function (e) { f.set('variation', +e.target.value); });
    document.getElementById('remix').addEventListener('click', function () { f.remix(); });
    document.getElementById('jump').addEventListener('click', function () {
      var w = document.getElementById('work'); w.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); w.focus({ preventScroll: true });
    });
  }

  function home() {
    hero();
    var host = document.getElementById('projects');
    load().then(function (list) {
      var plates = [];
      list.forEach(function (s, i) {
        var p = s.project, c = cover(p), n = String(i + 1).padStart(2, '0');
        var fig = el('figure', { 'class': 'plate' }, [img(c)]); plates.push(fig);
        var cap = el('div', { 'class': 'tcap' }, [
          el('span', { 'class': 'num', text: n }),
          el('h3', { text: s.title }),
          el('span', { 'class': 'tags', text: s.tags.join(' / ') }),
          el('p', { text: s.caption }),
          el('span', { 'class': 'open', text: 'Open case study', 'aria-hidden': 'true' })
        ]);
        var a = el('a', { 'class': 'tile', href: 'case.html?p=' + encodeURIComponent(s.slug), 'aria-label': s.title + '. ' + s.tags.join(' and ') + '. ' + s.caption + ' Open case study.' }, [fig, cap]);
        var cls = 'project ' + s.layout + (s.side === 'right' ? ' side-right' : '') + ' s-' + (s.surface === 'raised' ? 'raised' : s.surface === 'stone' ? 'stone' : 'light');
        host.appendChild(el('section', { 'class': cls, 'aria-label': s.title }, [a]));
      });
      reveal(plates);
    }).catch(function () {
      host.appendChild(el('section', { 'class': 'band s-raised' }, [el('p', { text: 'Project data could not load. Open a project directly:' }),
        el('p', {}, [el('a', { href: 'case.html?p=ambient-ai', text: 'Ambient.ai' })])]));
    });
  }

  var TODO = 'To be verified by the owner before any publication.';
  function caseStudy() {
    var slug = new URLSearchParams(location.search).get('p'), main = document.getElementById('case');
    load().then(function (list) {
      var i = list.findIndex(function (s) { return s.slug === slug; });
      if (i < 0) { document.title = 'The Forge HQ | Project not found'; main.appendChild(el('div', { 'class': 'case-head' }, [el('h1', { text: 'Project not found' }), el('p', {}, [el('a', { href: 'index.html#work', text: 'Back to selected work' })])])); return; }
      var s = list[i], p = s.project; document.title = 'The Forge HQ | ' + s.title + ' (private)';
      var dl = el('dl', { 'class': 'facts' }, [
        el('div', {}, [el('dt', { text: 'Role' }), el('dd', { text: TODO })]),
        el('div', {}, [el('dt', { text: 'Disciplines' }), el('dd', { text: s.tags.join(' / ') + ' (tags per PORT-001, verify against scope)' })]),
        el('div', {}, [el('dt', { text: 'Deliverables' }), el('dd', { text: TODO })])
      ]);
      main.appendChild(el('header', { 'class': 'case-head' }, [
        el('p', { 'class': 'eyebrow', text: s.title + ' / ' + p.discipline }),
        el('h1', { text: s.title }),
        el('p', { 'class': 'lead', text: s.caption }),
        el('p', { 'class': 'todo', text: 'Project headline, role and deliverables are not verified. Provisional text for private review only.' }), dl
      ]));
      [['The challenge', 'Context and creative problem.'], ['The approach', 'Key decisions, creative direction and design rationale.']].forEach(function (x) {
        main.appendChild(el('section', { 'class': 'case-sec' }, [el('h2', { text: x[0] }), el('p', { 'class': 'todo', text: x[1] + ' ' + TODO })]));
      });
      main.appendChild(el('section', { 'class': 'case-sec', 'aria-label': 'The work' }, [el('h2', { text: 'The work' })]));
      var g = el('div', { 'class': 'gallery' });
      p.media.forEach(function (m, k) {
        var wide = k === 0 || m.width / m.height > 1.9;
        var cap = el('figcaption', {}, [el('span', { 'class': 'kind', text: m.kind }), el('span', { text: m.caption })]);
        g.appendChild(el('figure', { 'class': wide ? 'wide' : '' }, [img(m), cap]));
      });
      main.appendChild(g);
      if (new URLSearchParams(location.search).get('held') === '1' && p.held.length) {
        main.appendChild(el('section', { 'class': 'case-sec', 'aria-label': 'Held for owner check' }, [el('h2', { text: 'Held for owner check' }),
          el('p', { 'class': 'todo', text: 'Private review only. These plates did not pass the per-plate checks yet and are not part of the cleared set.' })]));
        var hg = el('div', { 'class': 'gallery' });
        p.held.forEach(function (m) { hg.appendChild(el('figure', { 'class': 'wide' }, [img(m), el('figcaption', {}, [el('span', { 'class': 'kind', text: 'Held' }), el('span', { text: m.caption })])])); });
        main.appendChild(hg);
      }
      /* The Outcome section is omitted: no verified outcome is available (COPY-002). */
      var nx = list[(i + 1) % list.length];
      main.appendChild(el('section', { 'class': 'case-sec next' }, [el('p', { 'class': 'eyebrow', text: 'Next project' }),
        el('h2', {}, [el('a', { href: 'case.html?p=' + nx.slug, text: nx.title })])]));
      main.appendChild(el('nav', { 'class': 'pager', 'aria-label': 'Projects' }, [el('a', { href: 'index.html#work', text: 'Selected work' })]));
    }).catch(function () { main.appendChild(el('div', { 'class': 'case-head' }, [el('h1', { text: 'Project data could not load' })])); });
  }

  /* CL-011 accessible mobile menu. */
  function menu() {
    var b = document.getElementById('menu'), n = document.getElementById('nav'); if (!b) return;
    b.addEventListener('click', function () { var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && n.classList.contains('open')) { n.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.focus(); } });
  }
  return { home: home, caseStudy: caseStudy, menu: menu };
})();
