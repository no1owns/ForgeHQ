/* The Forge HQ | procedural arc, dot and line fields.
   PROCEDURAL GENERATED GRAPHICS. Seeded geometry, not handmade scans (ART-004, ART-006).
   This is not the logo and never alters it (LOGO-003). One Ember accent per field.
   Geometry is plain paths and circles, so it serialises to editable SVG and also draws to canvas. */
window.ForgeProcedural = (function () {
  function rng(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function f(n) { return Math.round(n * 10) / 10; }
  function wobble(ph, irr, a) { return irr * (Math.sin(a * 2 + ph[0]) * 0.5 + Math.sin(a * 3.7 + ph[1]) * 0.3 + Math.sin(a * 6.1 + ph[2]) * 0.2); }

  /* geom: returns {prims:[{t:'p',d,sw,o,e}|{t:'c',x,y,r,o,e}]}
     opts: mode arc|dot|line, seed, variation 0..100, t seconds, pointer {x,y,on} in px */
  function geom(w, h, opts) {
    var mode = opts.mode || 'arc', seed = opts.seed == null ? 2 : opts.seed;
    var v = (opts.variation == null ? 85 : opts.variation) / 100, t = opts.t || 0, ptr = opts.pointer, strength = ptr && ptr.on ? (ptr.strength == null ? 1 : ptr.strength) : 0;
    var R = rng(seed * 7919 + (mode === 'arc' ? 1 : mode === 'dot' ? 2 : 3)), out = [];
    var irr = 0.02 + v * 0.1, rs = opts.reserve || null, fh = rs ? Math.max(120, rs.y) : h, dim = Math.min(w, rs ? fh * 1.7 : fh);
    /* Small canvases (phones) get a calmer field: fewer, fainter, slower marks. Desktop is unchanged. */
    var calm = w < 821, dens = calm ? 0.55 : 1, fade = calm ? 0.6 : 1, slow = calm ? 0.5 : 1;
    if (mode === 'arc') {
      var n = Math.round((8 + v * 14) * dens), emberAt = Math.floor(R() * n);
      var fx = w * ((rs ? 0.55 : 0.45) + R() * 0.3), fy = fh * (0.35 + R() * 0.3);
      for (var i = 0; i < n; i++) {
        var cx = fx + (R() - 0.5) * w * 0.25, cy = fy + (R() - 0.5) * h * 0.25;
        var r = dim * (0.12 + R() * 0.55), a0 = R() * Math.PI * 2, sw = 0.9 + R() * 2.4, speed = (R() - 0.5) * 0.12 * slow;
        var ph = [R() * 6.3, R() * 6.3, R() * 6.3], sweep = 0.5 + R() * 2.4 + v * 0.8;
        if (ptr && ptr.on) { var dx = cx - ptr.x, dy = cy - ptr.y, dd = Math.sqrt(dx * dx + dy * dy) + 1; var k = Math.max(0, 1 - dd / (dim * 0.7)); cx += dx / dd * k * 40 * strength; cy += dy / dd * k * 40 * strength; }
        var s = a0 + t * speed, d = '', N = 48;
        for (var j = 0; j <= N; j++) {
          var a = s + sweep * (j / N), rr = r * (1 + wobble(ph, irr, a));
          d += (j ? 'L' : 'M') + f(cx + Math.cos(a) * rr) + ' ' + f(cy + Math.sin(a) * rr);
        }
        out.push({ t: 'p', d: d, sw: f(sw), o: f((0.35 + R() * 0.55) * fade), e: i === emberAt });
      }
    } else if (mode === 'dot') {
      var g = (46 - v * 20) * (calm ? 1.5 : 1), cols = Math.ceil(w / g) + 1, rows = Math.ceil(h / g) + 1;
      var total = cols * rows, pick = Math.floor(R() * total), idx = 0;
      var ph2 = [R() * 6.3, R() * 6.3, R() * 6.3];
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++, idx++) {
        var jx = (R() - 0.5) * g * v * 0.9, jy = (R() - 0.5) * g * v * 0.9;
        var px = x * g + jx, py = y * g + jy;
        var fld = 0.5 + 0.5 * Math.sin(px * 0.011 + ph2[0] + t * 0.25 * slow) * Math.cos(py * 0.013 + ph2[1] - t * 0.2 * slow);
        var rad = 1.2 + fld * g * 0.16 * (0.4 + v);
        if (ptr && ptr.on) { var ddx = px - ptr.x, ddy = py - ptr.y, q = Math.sqrt(ddx * ddx + ddy * ddy); rad += Math.max(0, 1 - q / 180) * 5 * strength; }
        out.push({ t: 'c', x: f(px), y: f(py), r: f(rad), o: f((0.3 + fld * 0.6) * fade), e: idx === pick });
      }
    } else {
      var m = Math.round((10 + v * 16) * dens), emberLine = Math.floor(R() * m);
      for (var k2 = 0; k2 < m; k2++) {
        var y0 = fh * (0.08 + 0.84 * (k2 / (m - 1))), amp = (6 + R() * 40) * (0.4 + v), ph3 = [R() * 6.3, R() * 6.3, R() * 6.3], fr = 0.004 + R() * 0.006, sp = (R() - 0.5) * 0.5 * slow;
        var dl = '', M = 64;
        for (var q2 = 0; q2 <= M; q2++) {
          var xx = w * q2 / M, yy = y0 + amp * (Math.sin(xx * fr + ph3[0] + t * sp) * 0.6 + Math.sin(xx * fr * 2.3 + ph3[1]) * 0.4) * (0.6 + irr * 4);
          if (ptr && ptr.on) { var pd = yy - ptr.y, px2 = xx - ptr.x, dist = Math.sqrt(pd * pd + px2 * px2); yy += (pd >= 0 ? 1 : -1) * Math.max(0, 1 - dist / 200) * 22 * strength; }
          dl += (q2 ? 'L' : 'M') + f(xx) + ' ' + f(yy);
        }
        out.push({ t: 'p', d: dl, sw: f(0.9 + R() * 1.6), o: f((0.35 + R() * 0.5) * fade), e: k2 === emberLine });
      }
    }
    return out;
  }

  /* Canvas painter. colors: {ink:'#..', ember:'#..'} where ink is the stroke colour. */
  function paint(ctx, w, h, prims, colors, reserve) {
    ctx.clearRect(0, 0, w, h);
    /* A reserved rectangle (the headline and controls) is cut out so no mark ever crosses the copy. */
    ctx.save();
    if (reserve) { ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.rect(reserve.x, reserve.y, reserve.w, reserve.h); ctx.clip('evenodd'); }
    prims.forEach(function (p) {
      ctx.globalAlpha = p.o; var col = p.e ? colors.ember : colors.stroke;
      if (p.t === 'p') { ctx.strokeStyle = col; ctx.lineWidth = p.sw; ctx.stroke(new Path2D(p.d)); }
      else { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill(); }
    });
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  /* Editable SVG string. Each primitive stays a separate path or circle. */
  function svg(w, h, opts) {
    var prims = geom(w, h, opts), c = opts.colors || { stroke: '#d2d3cf', ember: '#ef6c22' };
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" fill="none" role="img" aria-label="' + (opts.label || 'Procedural graphic') + '">';
    var anim = opts.pathLength ? ' pathLength="1"' : '';
    prims.forEach(function (p, i) {
      var col = p.e ? c.ember : c.stroke;
      if (p.t === 'p') s += '<path class="prim" style="--i:' + i + '" d="' + p.d + '" stroke="' + col + '" stroke-width="' + p.sw + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + p.o + '"' + anim + '/>';
      else s += '<circle class="prim" style="--i:' + i + '" cx="' + p.x + '" cy="' + p.y + '" r="' + p.r + '" fill="' + col + '" opacity="' + p.o + '"/>';
    });
    return s + '</svg>';
  }

  /* Animated hero field. Autonomous motion + pointer/touch response. */
  function create(canvas, opts) {
    var ctx = canvas.getContext('2d'), st = {
      mode: opts.mode || 'arc', seed: opts.seed == null ? 2 : opts.seed, variation: opts.variation == null ? 85 : opts.variation,
      paused: !!opts.paused, ptr: { x: 0, y: 0, on: false, strength: 0 }, target: { x: 0, y: 0, on: false }, visible: true, raf: 0, t: 0, last: 0, w: 0, h: 0
    }, reduced = !!opts.reduced;
    function colors() { var cs = getComputedStyle(canvas); return { stroke: cs.getPropertyValue('--field-stroke').trim() || '#d2d3cf', ember: cs.getPropertyValue('--field-ember').trim() || '#ef6c22' }; }
    function size() {
      var r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      st.w = Math.max(1, r.width); st.h = Math.max(1, r.height);
      canvas.width = Math.round(st.w * dpr); canvas.height = Math.round(st.h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function draw() { var rv = opts.reserve ? opts.reserve(canvas) : null; paint(ctx, st.w, st.h, geom(st.w, st.h, { mode: st.mode, seed: st.seed, variation: st.variation, t: st.t, pointer: reduced && st.paused ? null : st.ptr, reserve: rv }), colors(), rv); }
    function loop(ts) {
      st.raf = 0; if (st.paused || !st.visible || document.hidden) return;
      var dt = Math.min(0.05, (ts - (st.last || ts)) / 1000); st.last = ts; st.t += dt * 0.8;
      var a = 1 - Math.exp(-dt * 7);
      st.ptr.x += (st.target.x - st.ptr.x) * a;
      st.ptr.y += (st.target.y - st.ptr.y) * a;
      st.ptr.strength += ((st.target.on ? 1 : 0) - st.ptr.strength) * a;
      st.ptr.on = st.ptr.strength > 0.002; draw(); st.raf = requestAnimationFrame(loop);
    }
    function kick() { if (!st.raf && !st.paused && st.visible && !document.hidden) { st.last = 0; st.raf = requestAnimationFrame(loop); } }
    function move(e) {
      if (st.paused || reduced || (e.pointerType === 'touch' && e.type === 'pointermove')) return;
      var r = canvas.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height || e.target.closest('button,a,input,label')) { st.target.on = false; return; }
      if (!st.ptr.on) { st.ptr.x = x; st.ptr.y = y; }
      st.target.x = x; st.target.y = y; st.target.on = true;
    }
    function leave() { st.target.on = false; }
    var host = opts.host || canvas.parentNode;
    host.addEventListener('pointermove', move, { passive: true });
    host.addEventListener('pointerdown', move, { passive: true });
    host.addEventListener('pointerleave', leave);
    host.addEventListener('pointerup', function (e) { if (e.pointerType === 'touch') leave(); });
    host.addEventListener('pointercancel', leave);
    window.addEventListener('resize', function () { size(); draw(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) { cancelAnimationFrame(st.raf); st.raf = 0; } else kick(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { st.visible = es[0].isIntersecting; if (st.visible) kick(); else { cancelAnimationFrame(st.raf); st.raf = 0; } }).observe(canvas);
    size(); draw(); kick();
    return {
      state: st,
      set: function (k, v) { st[k] = v; draw(); kick(); },
      remix: function () { st.seed = (st.seed * 31 + 17) % 9973; draw(); return st.seed; },
      pause: function () { st.paused = true; leave(); cancelAnimationFrame(st.raf); st.raf = 0; },
      resume: function () { st.paused = false; kick(); },
      setReduced: function (value) { reduced = !!value; if (reduced) { leave(); st.ptr.on = false; st.ptr.strength = 0; } },
      redraw: draw
    };
  }
  return { geom: geom, svg: svg, paint: paint, create: create };
})();
