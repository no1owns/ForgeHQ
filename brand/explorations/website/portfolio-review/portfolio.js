/* Private portfolio review prototype. Reads projects.json; artwork is served from the
   git-ignored assets/portfolio/ folder. Missing artwork renders an honest fallback tile. */
window.PortfolioReview = (function () {
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { n.appendChild(c); });
    return n;
  }
  function load() {
    return fetch('projects.json').then(function (r) { return r.json(); });
  }
  function plate(m, extra) {
    var img = el('img', { src: m.src, alt: m.alt, width: m.width, height: m.height, loading: 'lazy', decoding: 'async' });
    var fig = el('figure', { 'class': 'plate' + (extra ? ' ' + extra : '') }, [img]);
    img.addEventListener('error', function () {
      var fb = el('div', { 'class': 'eyebrow', role: 'img', 'aria-label': 'Asset unavailable', text: 'Asset unavailable in this preview' });
      fb.style.padding = '96px 16px'; fig.replaceChild(fb, img);
    });
    var cap = el('figcaption', {}, [el('span', { text: m.caption })]);
    if (m.flags && m.flags.length) cap.appendChild(el('span', { 'class': 'flags', text: 'Review: ' + m.flags.join(', ') }));
    fig.appendChild(cap);
    return fig;
  }
  function reveal(nodes) {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(function (n) { n.classList.add('in'); }); return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.25 });
    nodes.forEach(function (n) { io.observe(n); });
  }
  function home() {
    load().then(function (d) {
      var main = document.getElementById('work'), plates = [];
      d.projects.forEach(function (p, i) {
        var cover = p.media.filter(function (m) { return m.id === p.cover; })[0] || p.media[0];
        var meta = el('div', { 'class': 'meta' }, [
          el('p', { 'class': 'eyebrow', text: String(i + 1).padStart(2, '0') + ' · ' + p.discipline }),
          el('h2', { text: p.title }),
          el('p', { text: p.media.length + ' selected ' + (p.media.length === 1 ? 'plate' : 'plates') }),
          el('a', { 'class': 'btn', href: 'case.html?p=' + encodeURIComponent(p.slug), text: 'Open case study →', 'aria-label': 'Open case study: ' + p.title })
        ]);
        var wrap = el('div', { 'class': 'plate-wrap' }); var pl = plate(cover); wrap.appendChild(pl); plates.push(pl);
        main.appendChild(el('section', { 'class': 'project', 'aria-label': p.title }, [meta, wrap]));
      });
      reveal(plates);
    });
  }
  function caseStudy() {
    var slug = new URLSearchParams(location.search).get('p');
    load().then(function (d) {
      var i = d.projects.findIndex(function (p) { return p.slug === slug; });
      var main = document.getElementById('case');
      if (i < 0) { main.appendChild(el('h1', { text: 'Project not found' })); return; }
      var p = d.projects[i]; document.title = 'The Forge HQ | ' + p.title + ' (private)';
      main.appendChild(el('div', { 'class': 'head' }, [
        el('h1', { text: p.title }),
        el('p', { text: p.discipline + '. ' + p.media.length + ' selected plates, shown exactly as delivered. Context, role and results are added only once verified by the owner.' })
      ]));
      var g = el('div', { 'class': 'grid' });
      p.media.forEach(function (m, k) {
        var wide = m.width / m.height > 1.9 || k === 0;
        g.appendChild(plate(m, wide ? 'wide' : ''));
      });
      main.appendChild(g);
      var prev = d.projects[(i + d.projects.length - 1) % d.projects.length], next = d.projects[(i + 1) % d.projects.length];
      main.appendChild(el('nav', { 'class': 'pager', 'aria-label': 'Projects' }, [
        el('a', { href: 'case.html?p=' + prev.slug, text: '← ' + prev.title }),
        el('a', { href: 'index.html#work', text: 'Selected work' }),
        el('a', { href: 'case.html?p=' + next.slug, text: next.title + ' →' })
      ]));
    });
  }
  return { home: home, caseStudy: caseStudy };
})();
