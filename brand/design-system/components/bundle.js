/* @ds-bundle: {"format":4,"namespace":"ForgeHQ","components":[{"name":"Button"},{"name":"Link"},{"name":"Eyebrow"},{"name":"Headline"},{"name":"Panel"},{"name":"SiteHeader"},{"name":"Plate"},{"name":"Hero"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) { if (arguments[i]) out.push(arguments[i]); }
    return out.join(' ');
  }
  function pick(props, drop) {
    var out = {};
    for (var k in props) {
      if (Object.prototype.hasOwnProperty.call(props, k) && drop.indexOf(k) < 0) out[k] = props[k];
    }
    return out;
  }
  function assign(a, b) { for (var k in b) { a[k] = b[k]; } return a; }
  var ARROW = '→';

  /* Button: one primary per view; secondary for the alternative. href renders an anchor. */
  function Button(props) {
    var cls = cx('fh-btn', 'fh-btn--' + (props.variant || 'primary'), 'fh-btn--' + (props.size || 'md'), props.className);
    var kids = [props.children];
    if (props.arrow) kids.push(h('span', { key: 'a', className: 'fh-arrow', 'aria-hidden': 'true' }, ARROW));
    var rest = pick(props, ['variant', 'size', 'arrow', 'className', 'children', 'href', 'disabled', 'type']);
    if (props.href) {
      var a = { className: cls };
      if (props.disabled) { a['aria-disabled'] = 'true'; a.tabIndex = -1; } else { a.href = props.href; }
      return h('a', assign(a, rest), kids);
    }
    return h('button', assign({ className: cls, type: props.type || 'button', disabled: !!props.disabled }, rest), kids);
  }

  /* Link: inline text link, underlined, with an optional arrow. */
  function Link(props) {
    var kids = [props.children];
    if (props.arrow) kids.push(h('span', { key: 'a', className: 'fh-arrow', 'aria-hidden': 'true' }, ARROW));
    return h('a', assign({ className: cx('fh-link', props.className), href: props.href }, pick(props, ['arrow', 'className', 'children', 'href'])), kids);
  }

  /* Eyebrow: mono capitals led by an em dash, or by a number. */
  function Eyebrow(props) {
    var lead = props.number != null ? props.number + ' · ' : '— ';
    var kids = [];
    if (props.dot) kids.push(h('span', { key: 'd', className: 'fh-dot', 'aria-hidden': 'true' }));
    kids.push(lead);
    kids.push(props.children);
    return h(props.as || 'p', assign({ className: cx('fh-eyebrow', props.className) }, pick(props, ['as', 'number', 'dot', 'className', 'children'])), kids);
  }

  /* Headline: Instrument Serif display style; wrap the one accent phrase in <em>. */
  function Headline(props) {
    var size = props.size || 'l';
    return h(props.as || 'h2', assign({ className: cx('fh-headline', 'display-' + size, props.className) }, pick(props, ['as', 'size', 'className'])), props.children);
  }

  /* Panel: square container. raised (default), surface (hairline only) or inverse (flipped). */
  function Panel(props) {
    var tone = props.tone || 'raised';
    var kids = [];
    if (props.number != null) kids.push(h('p', { key: 'n', className: 'fh-panel-num' }, props.number));
    if (props.title) kids.push(h('h3', { key: 't', className: 'fh-panel-title display-s' }, props.title));
    if (props.children) kids.push(h('div', { key: 'c', className: 'fh-panel-body body' }, props.children));
    return h(props.as || 'div', assign({ className: cx('fh-panel', 'fh-panel--' + tone, props.className) }, pick(props, ['as', 'tone', 'number', 'title', 'className', 'children'])), kids);
  }

  /* SiteHeader: horizontal lockup left, navigation, one call to action. */
  function SiteHeader(props) {
    var links = props.links || [];
    var logoAlt = props.logoAlt || 'The Forge HQ';
    var logo = [h('img', { key: 'f', className: props.markSrc ? 'fh-logo-full' : '', src: props.logoSrc, alt: logoAlt })];
    if (props.markSrc) logo.push(h('img', { key: 'm', className: 'fh-logo-mark', src: props.markSrc, alt: logoAlt }));
    var kids = [h('a', { key: 'l', className: 'fh-logo', href: props.homeHref || '/', 'aria-label': logoAlt }, logo)];
    if (links.length) {
      kids.push(h('nav', { key: 'n', className: 'fh-nav', 'aria-label': 'Primary' }, links.map(function (l, i) {
        return h('a', { key: i, href: l.href, 'aria-current': l.current ? 'page' : undefined }, l.label);
      })));
    }
    if (props.cta) kids.push(h(Button, { key: 'c', size: 'sm', href: props.cta.href }, props.cta.label));
    return h('header', assign({ className: cx('fh-header', props.className) }, pick(props, ['logoSrc', 'markSrc', 'logoAlt', 'homeHref', 'links', 'cta', 'className'])), kids);
  }

  /* Plate: work shown in true colour on a raised mat with a mono caption. */
  function Plate(props) {
    var ratio = props.ratio || '4:5';
    var size = props.size || 'md';
    var img = h('img', { className: 'fh-plate-img', src: props.src, alt: props.alt || '', loading: 'lazy' });
    var frame = h('div', { className: cx('fh-plate-frame', 'fh-plate-frame--' + ratio.replace(':', 'x')) }, img);
    var media = props.href ? h('a', { className: 'fh-plate-link', href: props.href }, frame) : frame;
    var meta = h('p', { key: 'm', className: 'fh-plate-meta' },
      h('span', null, 'Plate ' + (props.number || '')),
      h('span', null, [props.kind, props.year].filter(Boolean).join(' \u00b7 ')));
    var cap = [meta];
    if (props.title) cap.push(h('h3', { key: 't', className: 'fh-plate-title display-s' }, props.title));
    return h('figure', assign({ className: cx('fh-plate', 'fh-plate--' + size, props.className) },
      pick(props, ['src', 'alt', 'number', 'kind', 'year', 'title', 'ratio', 'size', 'href', 'className'])),
      [h('div', { key: 'x', className: 'fh-plate-mat' }, media), h('figcaption', { key: 'c' }, cap)]);
  }

  /* Hero: an inverse slab with the mark cropped huge behind an eyebrow and headline. */
  function Hero(props) {
    var body = [];
    if (props.eyebrow) body.push(h(Eyebrow, { key: 'e' }, props.eyebrow));
    body.push(h(Headline, { key: 'h', as: props.as || 'h1', size: props.size || 'l' }, props.children));
    return h('section', assign({ className: cx('fh-hero', props.className) },
      pick(props, ['markSrc', 'eyebrow', 'as', 'size', 'className', 'children'])),
      [h('img', { key: 'm', className: 'fh-hero-mark', src: props.markSrc, alt: '', 'aria-hidden': 'true' }),
       h('div', { key: 'b', className: 'fh-hero-body' }, body)]);
  }

  window.ForgeHQ = { Button: Button, Link: Link, Eyebrow: Eyebrow, Headline: Headline, Panel: Panel, SiteHeader: SiteHeader, Plate: Plate, Hero: Hero };
})();
