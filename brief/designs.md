# The seven looks

CLASS: REFERENCE · Last updated: 2026-11-27

One home page, seven looks. Each look follows one reference shot: its colours, its type,
its layout moves. The words and photos are the coach's own (`content.md`); nothing of the
reference's brand, name or photos is copied.

## What every look keeps

- Folder `site/<n>-<name>/` with `index.html` and `style.css` only. Fonts from Google Fonts.
- Photos by relative path `../shared/photos/<file>`; one script, `<script src="../shared/site.js" defer></script>`
  before `</body>`. No other JavaScript unless a move of the look needs a few lines inline.
- The ten sections of `content.md`, in that order, with the section ids `programs`, `coaching`,
  `calculator`, `coaches`. The id `contact` sits on the contact form itself, nowhere else.
- The calculator: `<form id="calc">` with fields named `gender` (radio `male` / `female`,
  one checked), `age`, `height`, `weight` (number inputs, `required`), `activity` (select with
  values `sedentary`, `light`, `moderate`, `heavy`, `athlete`), a submit button, and an element
  `id="calc-out"` holding the empty-result line. The script fills `#calc-out` with five
  `<div class="calc-row"><span>label</span><strong>number<small> unit</small></strong></div>`; style `.calc-row`.
- The contact form: `<form id="contact">` with a submit button and `<p id="contact-out">` (empty).
- Fills the full width of the screen: no page wrapper has a `max-width`. Above 1600 px
  `site.js` scales the whole page up in proportion (`zoom`, and `--z` for a hero height).
- Works from 360 px to 1600 px wide with no sideways scroll. Every `img` has `alt`, and
  `loading="lazy"` below the hero. Text on a photo stays readable (a dark veil where needed).
  Motion stops under `prefers-reduced-motion`.
- Every look must differ from the other six at a glance: layout, type and colour.

## The colours of look 7

The coach picked look 7. It now has three colour sets, chosen by the link:
`7-stride/?c=green` (white, black, neon green `#39ff14`), `7-stride/?c=orange`
(white, black, neon orange `#ff5f00`) and `7-stride/` (neon red `#ff1a1a`). The four tokens
`--hot`, `--on-hot`, `--hot-text`, `--hot-dark` in `site/7-stride/style.css` hold a set.

## The full site

The coach picked green. `site/final/` is look 7 in green, built out to replace the live site:
`index.html`, `diets.html`, `about.html`, `dan.html`, `erik.html`, `privacy.html`, `terms.html`.
Every page has the same header, phone menu and footer. The words come from the live site, in
English and Bulgarian. An element carries `data-k` (text), `data-h` (markup) or `data-p`
(placeholder) with a key into `bg.js`; `app.js` swaps the text when the language is Bulgarian.
The contact form sends nothing yet. "Client login" and the plan buttons go to Trainerize.

## The looks

| # | Folder | Reference | Colours | Type | The moves that make it |
|---|---|---|---|---|---|
| 1 | `1-ember` | dribbble.com/shots/25411943 (FFL) | near-black `#0e0402` into a burnt-orange glow `#ba4619`, accent `#e8502a`, white text | heavy rounded geometric sans (Montserrat 800) | one rounded dark card as the hero with a pill navigation inside it; the man cut large on the right over a warm radial glow; headline left; orange pill button + "watch" link; a row of outlined pill tags; soft rounded cards all the way down |
| 2 | `2-temple` | dribbble.com/shots/21269502 (ZONIXX) | paper grey `#ececec`, ink `#1c1c1c`, one black band, accent the brand lime `#d7fd44` used sparingly | tall condensed black capitals (Anton or Bebas Neue), small grotesque for text | centred giant two-line headline that runs over a rounded photo, half ink above it and half white on it; four-point star marks between sections; programs as stacked wide rounded photo strips with an arrow; a plain list with plus signs and hairlines; one black band with a centred statement |
| 3 | `3-studio` | dribbble.com/shots/27733825 (WC studio) | black `#0b0a0a`, paper `#ededed`, greys `#5f5e5f` `#a09e9f`, one red `#b42326` | quiet neo-grotesque at light weight for headlines (Inter Tight), tiny uppercase monospace for labels | a rounded photo card as the hero with a small floating navigation, three tiny mono labels across the middle, headline bottom-left and a mono paragraph + red button bottom-right; then light paper sections with a small red mono label left and a large light paragraph right; photo cards with captions; a dark band of coach portraits; a question list |
| 4 | `4-program` | dribbble.com/shots/27737021 (Wellcore program) | same family as 3: black `#060505`, paper `#efeeee`, red `#b61d21`, a pale red `#dfacb1` | same family, everything centred | the programs lead: hero headline centred low on the photo; a centred statement under it; two tall photo cards side by side; dark three-column cards with mono labels top and text bottom; large program cards with a red button on the photo; a dark closing band "not sure where to start?" |
| 5 | `5-redefined` | dribbble.com/shots/27596192 (Pulse) | white `#f8f8f8` with a faint square grid, ink `#0a0909`, greys only, black buttons | an ultra-wide squared display face for one giant word line (Unbounded or Big Shoulders at heavy weight), a plain grotesque for the rest | the giant headline runs edge to edge and the man stands in front of it, cut over the letters; small photos tilted like scattered prints; a round rotating badge; a very large centred mission paragraph with tilted photos at its corners; slanted (parallelogram) photo cards; testimonial cards in a row |
| 6 | `6-lifestyle` | dribbble.com/shots/26326704 (PulseFit) | black `#050403`, soft white text, accent yellow-lime (the brand lime `#d7fd44`), a blurred olive glow behind sections | a light elegant grotesque, large (Instrument Sans or Manrope at 400), mixed case | closest to the live site. Full photo hero with the headline low and large in mixed case, a lime pill button with an arrow circle; small dot + label before each section; a big statement paragraph; services as a large hairline list where the active row is white and the rest grey; small feature tiles; coach cards in a row |
| 7 | `7-stride` | dribbble.com/shots/27801935 (Stride) | white `#ffffff`, cool grey `#e0e2e5`, ink `#0a0707`, one orange-red `#d41907` | tall condensed bold capitals (Bebas Neue / Oswald 700), tiny uppercase sans for navigation | thin vertical guide lines down the page; a huge two-line black headline left with one word in an orange box; the man on the right overlapping the letters; a black block top-right holding the main button; a small number readout with a tiny bar chart; a three-line stacked slogan, the last line orange; a play circle; square, sharp corners everywhere |
