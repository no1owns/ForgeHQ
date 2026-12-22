A system for a small studio that makes identities worth keeping. Ink and stone carry every page; ember is a spark, never a surface. Use the tokens in `tokens.json` by name and never type a hex value.

## Content fundamentals

- Write the name in full everywhere: **The Forge HQ**. Not "Forge HQ", not "The Forge" alone, not an acronym. This applies to headlines, the wordmark, footers and handles' display names.
- Speak first to founders, and keep the credibility of a studio that has worked inside larger design teams. Short declarative sentences, concrete nouns, no hype words, no exclamation marks, no emoji.
- Use sentence case for headlines and body. Capitals belong to labels and the wordmark only.
- Put one italic accent phrase in a headline, set in `display-italic` and `accent-text`: "Identities worth *keeping*", "Six capabilities, one *studio practice*."
- Eyebrows and metadata are mono capitals starting with an em dash or a number: `— WHO WE ARE`, `03 · CAPABILITIES`. Collector details such as `LOT 001` and Roman-numeral years (`MMXXVI`) are welcome on covers, never in body copy.
- Voice samples, not facts: "Identities worth keeping, for founders worth backing." "If it's worth making, it's worth forging." "Two weeks, one answer." Never reuse the placeholder client names, prices or contacts from early drafts.

## Visual foundations

**Color.** Set pages on `surface` with `text`; secondary text is `text-muted`; flipped bands use `surface-inverse` with `text-inverse`. The light theme is Stone and the dark theme is Ink; both come from the logo. Use `accent` (ember) once per view as a dot, rule, word or small block, never as a large field and never for small text. Accent words in text use `accent-text`, which is exact ember on stone (display sizes only, 64px and up) and amber on ink. Text on an ember fill is `on-accent`. Launch moments (keynotes, films, press) may leave the two themes for a `forge-black` ground with `cream`, `ember`, `amber` and `ash` only.

**Type.** Headlines in Instrument Serif (`display-*`, regular for statements, italic for the accent phrase). Body and interface text in Hanken Grotesk (`body-l`, `body`, `body-strong`, `caption`). Labels in DM Mono capitals (`label`, `label-l`). The wordmark is Cormorant Garamond 400 capitals at 0.12em tracking (`wordmark`), matching the supplied logo.

The scale steps up by about one third from a 16px body: `caption` 13, `body` 16, `body-l` 21, `display-s` 28, `display-m` 38, `display-l` 64, `display-xl` 96. Use only these steps; do not invent sizes in between. On screens under 640px, step the three largest display styles down to 56, 40 and 28px. Keep headlines at line-height 1 or less, body at 1.5, and body lines under 68 characters. Because display styles run that tight, never clip them: a headline inside a container with `overflow: hidden` (a hero, a card, a reveal animation) needs at least 0.16em of bottom padding, or the descenders of g, p, y and the tail of the Q are cut. Never set body copy in the serif; never set a headline in the sans. Use `body-strong`, not italics or the serif, for emphasis inside body text.

**Layout and surfaces.** Editorial and square. Divide with 1px `rule` hairlines on numbered grids; do not use shadows, gradients or rounded cards. Use `radius-none` for panels, `radius-sm` for images, `radius-round` only for dots and pills. Page gutter `space-5`; section spacing `space-7` on desktop and `space-6` on small screens; gaps inside panels `space-3` or `space-4`.

**The motif.** Concentric arcs that curl into a hook, and a cross of dots in varying sizes, both taken from the logo. Use them as large cropped graphics or as the cut-out pattern inside one block, in `surface` over `surface-inverse` or the reverse. Keep the stroke rhythm; never fill the arcs, never add more than three arcs, never colour them ember.

**States.** Focus is a 2px solid `focus` ring with a 2px offset. Hover on text links underlines; on blocks it flips to `surface-inverse`. No opacity-based disabled states below 4.5:1.

## Logo

The logo is the hand-drawn mark with **THE FORGE HQ** in Cormorant Garamond capitals. Use the lockup files, never retype the name beside the mark.

- **Stacked** (`assets/Logo/forge-lockup-stacked-ink.svg`, `-stone.svg`): mark above name, name as wide as the mark. Use on covers, decks, print, packaging and any space taller than it is wide. Minimum 140px wide.
- **Horizontal** (`assets/Logo/forge-lockup-horizontal-ink.svg`, `-stone.svg`): mark left, name right, cap height one quarter of the mark. Use in the site header, navigation bars, email signatures and any strip under 120px tall. Minimum 200px wide.
- **Mark alone** (`assets/Logo/forge-mark-ink.svg`, `-stone.svg`): favicon, avatar, stamps and small marks. Minimum 24px wide.
- Never set the wordmark alone, without the mark.

Pick the ink file on `surface` (light), `stone-light` and `cream`, and the stone file on `ink`, `ink-raised` and `forge-black`. All logo files are single ink; the wordmark takes the colour of the mark. Keep clear space of at least one-ninth of the stacked lockup's width, or one-third of the horizontal lockup's height, on every side.

The mark is hand-drawn: never redraw, smooth, recolor to ember, add effects, stretch or rearrange it. `assets/Logo/forge-logo-original.png` is the supplied raster for reference only; its wordmark reads "THE FORGE" and predates the full name.

## Imagery

The mark is the page's hero image and the work is shown as plates; nothing else is used as imagery yet.

- **Hero.** Open each page with the `Hero` slab: the mark cropped huge in a single ink, in the opposite tone to the slab (`forge-mark-stone.svg` on the ink slab in Stone, `forge-mark-ink.svg` on the stone slab in Ink), with an `Eyebrow` and a `Headline` over it. One hero per page. No stock photography, gradients or illustrations in its place, and never recolour the mark to ember.
- **Work.** Show work only as `Plate`s: full colour, exactly as delivered, on a `surface-raised` mat with a hairline frame, a mono caption (`Plate 01`, kind, year) and a title. Do not duotone, tint, overlay, round, rotate, shadow or crop client work, and show only work the studio is free to show publicly. Use 4:5 for identity, poster and packaging, 4:3 for product and launch, and 1:1 for marks and type only.
- **Layout.** One large `md` plate beside up to four `sm` plates, or a strip of four, with `space-4` gaps and no more than five plates per view. The plates follow the hero and sit above any call to action.
- **Not defined yet.** Photography of people, process imagery and video have no rules; ask before adding them. Previews use generic placeholder art, which must never ship.

## Iconography

There is no icon set. Use the dot and arc vocabulary of the mark, or typographic glyphs in `label`: the em dash, `→`, `·` and numerals. Never use emoji or filled pictograms.

## Components

Build pages from the `ForgeHQ` bundle before writing custom markup: `Button`, `Link`, `Eyebrow`, `Headline`, `Panel`, `SiteHeader`, `Plate` and `Hero`. They read only tokens, so set `data-theme="light"` (Stone) or `data-theme="dark"` (Ink) on a wrapper and everything follows. To use them, load `tokens.css`, `components/bundle.css`, React 18 and `components/bundle.js`, plus Instrument Serif, Hanken Grotesk and DM Mono from Google Fonts; the components are on `window.ForgeHQ`. Read `components/<Name>/README.md` for each one's props and rules.

Compose a section as `Eyebrow`, then `Headline` with one `<em>` accent phrase, then body copy, then at most one `Button`. Lay out capabilities as numbered `Panel`s on a hairline grid, with at most one `inverse` panel in a group. Put one `SiteHeader` at the top with the horizontal lockup file for the current theme, then one `Hero`. Keep to one ember moment per view at rest: a `dot` on an `Eyebrow`, a single accent block, or nothing; the primary `Button` turns ember only on hover. There are no components yet for forms, footers or slides: build those from the tokens and the rules above, and keep them square, hairline-divided and shadow-free.
