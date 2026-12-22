/* The Forge HQ site script (WEB-004 to WEB-010, PORT-001). Reads work/sequence.json, work/projects.json and work/case-data.json.
   URLs are built from this script's own location, so pages work at any depth and under any base path.
   Navigation never depends on this script: header links and the noscript list work without it. */
window.PortfolioReview = (function () {
  var ROOT = new URL('../../', document.currentScript.src).href, WORK = ROOT + 'work/', SITE = 'https://theforgehq.com/';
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
    return Promise.all([getJSON(WORK + 'projects.json'), getJSON(WORK + 'sequence.json'), getJSON(WORK + 'case-data.json')]).then(function (a) {
      var by = {}, cd = a[2].projects;
      a[0].projects.forEach(function (p) {
        var c = cd[p.slug]; if (!c) return;
        var st = {}; c.plates.forEach(function (x) { st[x.id] = x; });
        /* PORT-002 and PORT-003: only plates that passed the per-plate review are shown. Held plates are listed apart. */
        var pass = [];
        p.media.forEach(function (m) {
          var r = st[m.id]; if (!r) return;
          if (r.status === 'pass') pass.push(Object.assign({}, m, { src: WORK + m.src, kind: r.kind, caption: r.caption || m.caption }));
          
        });
        by[p.slug] = Object.assign({}, p, { media: pass, cover: c.cover });
      });
      return a[1].sequence.map(function (s) { var p = by[s.slug]; return p ? Object.assign({}, s, { project: p }) : null; })
        .filter(function (x) { return x && x.project.media && x.project.media.length; }); /* PORT-001: omit a project with no passing plate rather than show it empty */
    });
  }
  function cover(p) { return p.media.filter(function (m) { return m.id === p.cover; })[0] || p.media[0]; }
  /* Approved photographic covers exported from Figma Portfolio Studio.
     Original artwork remains unchanged in the case-study galleries. */
  function coverComposition(p) {
    var specs = {
      'still-spring': { src: 'assets/still-spring/cover-figma-54-7.png', alt: 'Photographic mockup of the original Still Spring Coaching homepage on a laptop.', width: 1200, height: 750 },
      'apollo': { src: 'assets/apollo/cover-figma-54-3.png', alt: 'Photographic auditorium mockup displaying original Apollo welcome-screen artwork.', width: 1200, height: 750 }
    };
    var spec = specs[p.slug];
    if (!spec) return img(cover(p));
    return img(Object.assign({}, spec, { src: WORK + spec.src }));
  }
  function img(m) {
    var i = el('img', { src: m.src, alt: m.alt, width: m.width, height: m.height, loading: 'lazy', decoding: 'async' });
    i.addEventListener('error', function () {
      var fb = el('p', { 'class': 'todo', role: 'img', 'aria-label': 'Asset unavailable', text: 'Asset unavailable in this preview' });
      if (i.parentNode) i.parentNode.replaceChild(fb, i);
    });
    return i;
  }

  /* WEB-006: one-way, eased reveal, measured against untransformed layout.
     Mobile and reduced motion remain fully visible. Keyboard focus settles a tile. */
  function reveal(plates) {
    if (!plates.length) return;
    var desktop = matchMedia('(min-width: 901px)'), motion = matchMedia('(prefers-reduced-motion: reduce)');
    var items = plates.map(function (n) { return { n: n, anchor: n.closest('.tile') || n.parentNode, p: 0 }; }), tick = 0;
    function settle(it, p) {
      it.p = p;
      it.n.style.setProperty('--p', p.toFixed(3));
      if (p >= 1) it.n.classList.add('settled');
    }
    function update() {
      tick = 0;
      if (!desktop.matches || motion.matches) return;
      var vh = innerHeight;
      items.forEach(function (it) {
        if (it.p >= 1) return;
        var top = it.anchor.getBoundingClientRect().top;
        var raw = Math.max(0, Math.min(1, (vh * 0.98 - top) / (vh * 0.4)));
        var p = raw * raw * (3 - 2 * raw);
        if (p > it.p) settle(it, p);
      });
    }
    function req() { if (!tick && desktop.matches && !motion.matches) tick = requestAnimationFrame(update); }
    function sync() {
      var enabled = desktop.matches && !motion.matches;
      document.documentElement.classList.toggle('reveal-on', enabled);
      if (!enabled) { if (tick) cancelAnimationFrame(tick); tick = 0; items.forEach(function (it) { settle(it, 1); }); }
      else req();
    }
    items.forEach(function (it) {
      settle(it, 0);
      it.anchor.addEventListener('focusin', function () { settle(it, 1); });
    });
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
    desktop.addEventListener('change', sync); motion.addEventListener('change', sync);
    sync(); update();
  }

  /* Case-study images settle once, without scaling or cropping the artwork. */
  function galleryMotion(gallery) {
    if (!('IntersectionObserver' in window)) return;
    var desktop = matchMedia('(min-width: 901px)'), motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!desktop.matches || motion.matches) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('plate-entered'); observer.unobserve(e.target); }
      });
    }, { threshold: 0.05 });
    Array.prototype.forEach.call(gallery.children, function (fig, i) {
      if (i === 0 || fig.getBoundingClientRect().top < innerHeight) return;
      fig.classList.add('plate-pending'); observer.observe(fig);
    });
    function disable() {
      if (!desktop.matches || motion.matches) {
        observer.disconnect();
        gallery.querySelectorAll('.plate-pending').forEach(function (fig) { fig.classList.remove('plate-pending'); });
      }
    }
    desktop.addEventListener('change', disable); motion.addEventListener('change', disable);
  }

  /* WEB-008 hero controls and WEB-010 behaviour. */
  function hero() {
    var cv = document.getElementById('field'); if (!cv || !window.ForgeProcedural) return;
    var hero = cv.parentNode; /* Line keeps the cut-out layout; Arc and Dot run full-bleed under an Ink marker behind the words. */
    var KEY = 'forge.paused', saved = null;
    try { saved = sessionStorage.getItem(KEY); } catch (e) {}
    var paused = saved === null ? reduced : saved === '1'; /* reduced motion starts paused; the user's choice persists for the session */
    /* Desktop: keep the field clear of the headline and controls (the mobile layout already separates them). */
    function reserve(c) {
      if (window.matchMedia('(max-width:820px)').matches || !hero.classList.contains('cut')) return null;
      var h1 = document.querySelector('.hero h1'), lab = document.querySelector('.hero .lab'), hint = document.querySelector('.hero .hint');
      if (!h1 || !lab || !hint) return null;
      var cr = c.getBoundingClientRect(), a = lab.getBoundingClientRect(), b = hint.getBoundingClientRect();
      var rng = document.createRange(); rng.selectNodeContents(h1); var tr = rng.getBoundingClientRect(), pad = 16;
      var x0 = Math.min(a.left, tr.left) - cr.left - pad, x1 = Math.max(tr.right, document.querySelector('.hero .ctrl').getBoundingClientRect().right) - cr.left + pad;
      var y0 = a.top - cr.top - pad;
      return { x: x0, y: y0, w: x1 - x0, h: b.bottom - cr.top + pad - y0 };
    }
    var f = ForgeProcedural.create(cv, { mode: 'arc', seed: 2, variation: 85, paused: paused, reduced: reduced, reserve: reserve });
    var pb = document.getElementById('pause');
    function showPause() { pb.setAttribute('aria-pressed', paused ? 'true' : 'false'); pb.textContent = paused ? 'Resume' : 'Pause'; }
    showPause();
    pb.addEventListener('click', function () {
      paused = !paused; if (paused) f.pause(); else f.resume(); showPause();
      try { sessionStorage.setItem(KEY, paused ? '1' : '0'); } catch (e) {}
    });
    var modes = document.querySelectorAll('[data-mode]');
    modes.forEach(function (b) { b.addEventListener('click', function () {
      modes.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      hero.setAttribute('data-mode', b.dataset.mode); hero.classList.toggle('cut', b.dataset.mode === 'line'); f.set('mode', b.dataset.mode);
    }); });
    document.getElementById('var').addEventListener('input', function (e) { f.set('variation', +e.target.value); });
    document.getElementById('remix').addEventListener('click', function () { f.remix(); });
    var ex = document.getElementById('explore'), ct = document.getElementById('ctrl');
    if (ex) ex.addEventListener('click', function () { var o = ct.classList.toggle('open'); ex.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    document.getElementById('jump').addEventListener('click', function () {
      var w = document.getElementById('work'); w.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); w.focus({ preventScroll: true });
    });
  }

  function home(limit) {
    hero();
    var host = document.getElementById('projects');
    load().then(function (list) {
      var plates = [];
      (limit ? list.slice(0, limit) : list).forEach(function (s, i) {
        var p = s.project, c = cover(p), n = String(i + 1).padStart(2, '0');
        var fig = el('figure', { 'class': 'plate' }, [coverComposition(p)]); plates.push(fig);
        var cap = el('div', { 'class': 'tcap' }, [
          el('span', { 'class': 'num', text: n }),
          el('h3', { text: s.title }),
          el('span', { 'class': 'tags', text: s.tags.join(' / ') }),
          el('p', { text: s.caption }),
          el('span', { 'class': 'open', text: 'Open case study', 'aria-hidden': 'true' })
        ]);
        var a = el('a', { 'class': 'tile', href: WORK + 'case.html?p=' + encodeURIComponent(s.slug), 'aria-label': s.title + '. ' + s.tags.join(' and ') + '. ' + s.caption + ' Open case study.' }, [fig, cap]);
        var cls = 'project ' + s.layout + (s.side === 'right' ? ' side-right' : '');
        host.appendChild(el('section', { 'class': cls, 'aria-label': s.title }, [a]));
      });
      reveal(plates);
    }).catch(function () {
      host.appendChild(el('section', { 'class': 'band s-light' }, [el('p', { text: 'Project data could not load. Open a project directly:' }),
        el('p', {}, [el('a', { href: WORK + 'case.html?p=ambient-ai', text: 'Ambient.ai' })])]));
    });
  }

  var TODO = 'To be verified by the owner before any publication.';
  function caseStudy() {
    var slug = new URLSearchParams(location.search).get('p'), main = document.getElementById('case');
    load().then(function (list) {
      var i = list.findIndex(function (s) { return s.slug === slug; });
      if (i < 0) { document.title = 'The Forge HQ | Project not found'; main.appendChild(el('div', { 'class': 'case-head' }, [el('h1', { text: 'Project not found' }), el('p', {}, [el('a', { href: WORK, text: 'Back to selected work' })])])); return; }
      var s = list[i], p = s.project; document.title = 'The Forge HQ | ' + s.title;
      function meta(sel, v) { var m = document.querySelector(sel); if (m) m.setAttribute('content', v); }
      var d = s.title + ': ' + s.caption + ' A case study from The Forge HQ.', u = SITE + 'work/case.html?p=' + s.slug;
      meta('meta[name=description]', d); meta('meta[property="og:title"]', document.title); meta('meta[property="og:description"]', d); meta('meta[property="og:url"]', u);
      meta('meta[name="twitter:title"]', document.title); meta('meta[name="twitter:description"]', d);
      var cl = document.querySelector('link[rel=canonical]'); if (cl) cl.setAttribute('href', u);
      var credit = el('p', { 'class': 'eyebrow', text: s.slug === 'apollo' ? 'Creative by The Forge HQ' : s.tags.join(' / ') });
      main.appendChild(el('header', { 'class': 'case-head' }, [
        el('p', { 'class': 'eyebrow', text: s.title + ' / ' + p.discipline }),
        el('h1', { text: s.title }),
        el('p', { 'class': 'lead', text: s.caption }),
        credit
      ]));
      main.appendChild(el('section', { 'class': 'case-sec', 'aria-label': 'The work' }, [el('h2', { text: 'The work' })]));
      var g = el('div', { 'class': 'gallery' });
      p.media.forEach(function (m, k) {
        var wide = k === 0 || m.width / m.height > 1.9;
        var cap = el('figcaption', {}, [el('span', { 'class': 'kind', text: m.kind }), el('span', { text: m.caption })]);
        g.appendChild(el('figure', { 'class': wide ? 'wide' : '' }, [img(m), cap]));
      });
      main.appendChild(g); galleryMotion(g);
      /* The Outcome section is omitted: no verified outcome is available (COPY-002). */
      var nx = list[(i + 1) % list.length];
      main.appendChild(el('section', { 'class': 'case-sec next' }, [el('p', { 'class': 'eyebrow', text: 'Next project' }),
        el('h2', {}, [el('a', { href: WORK + 'case.html?p=' + nx.slug, text: nx.title })])]));
      main.appendChild(el('nav', { 'class': 'pager', 'aria-label': 'Projects' }, [el('a', { href: WORK, text: 'Selected work' })]));
    }).catch(function () { main.appendChild(el('div', { 'class': 'case-head' }, [el('h1', { text: 'Project data could not load' })])); });
  }

  /* WEB-012: one-time formation; static markup remains visible without JS. */
  function closingMotion() {
    var section = document.getElementById('closing');
    if (!section || !('IntersectionObserver' in window) || !matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)').matches) return;
    var observer = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { section.classList.add('formed'); observer.disconnect(); }
    }, { threshold: 0, rootMargin: '0px 0px -15% 0px' });
    observer.observe(section.querySelector('.close-grid'));
  }

  /* CL-011 accessible mobile menu. */
  function menu() {
    closingMotion();
    var b = document.getElementById('menu'), n = document.getElementById('nav'); if (!b) return;
    b.addEventListener('click', function () { var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && n.classList.contains('open')) { n.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.focus(); } });
  }
  return { home: home, caseStudy: caseStudy, menu: menu };
})();
