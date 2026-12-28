# Anti-slop: the design craft

Read this before writing markup. Motion and WebGL are covered elsewhere; this
file is about the static design that everything else sits on. If the static
frames are generic, no amount of animation saves them.

## What "AI slop" actually looks like (avoid every one)

Recognize the tells so you can consciously reject them:

- Centered hero, big gradient headline, one-line subhead, two buttons.
- A row of three (or four) identical rounded cards with an icon, a bold title,
  and two lines of grey text — usually right under the hero.
- Purple→blue or teal→indigo gradient on everything (text, buttons, blobs).
- Glassmorphism (frosted translucent cards with a subtle border) used as the
  answer to every surface.
- Inter / Roboto / system-ui at basically one weight and near one size.
- Emoji as bullet points or section icons.
- Perfect bilateral symmetry, even margins everywhere, no focal tension.
- Vague filler copy ("Empower your workflow", "Seamlessly scale") and lorem.
- Soft drop shadows on every element to fake depth.
- A "features / testimonials / pricing / FAQ / CTA" stack in that exact order.

The fix is never "add more effects." It is *intention*: every type size, every
margin, every color chosen for a reason.

## Typography — the single biggest lever

Type is what most cheaply signals "designed by a human who cares."

**Use a modular scale, not arbitrary sizes.** Pick a ratio and generate sizes
from a base. Good ratios: 1.2 (minor third, calm), 1.25 (major third,
versatile), 1.333 (perfect fourth, editorial), 1.5–1.618 (dramatic, for bold
display). Example with base 1rem and ratio 1.25:

```css
:root {
  --step--1: 0.8rem;
  --step-0:  1rem;
  --step-1:  1.25rem;
  --step-2:  1.5625rem;
  --step-3:  1.953rem;
  --step-4:  2.441rem;
  --step-5:  3.052rem;
  --step-6:  3.815rem;
}
/* Better: fluid type with clamp so it scales with viewport */
h1 { font-size: clamp(2.5rem, 6vw + 1rem, 6rem); }
```
Use a fluid-type tool mindset: `clamp(min, preferred-with-vw, max)` for
display sizes so headlines feel proportioned on every screen.

**Pair, or pick a character font.** Two reliable moves:
- A distinctive display face for headings + a clean workhorse for body
  (e.g. a grotesque or serif display + a neutral sans body).
- One good *variable* font used across a wide weight/width range so contrast
  comes from the font itself.

Avoid Inter/Roboto-at-one-weight. Free characterful options: Fontshare
(Clash Display, Cabinet Grotesk, General Sans, Satoshi), Google's editorial
serifs (Fraunces, Instrument Serif), or expressive sans (Space Grotesk,
Bricolage Grotesque). Self-host via Fontsource or Fontshare for control and
speed; preload the display face.

**Set it like a typographer:**
- Display headings: tighten letter-spacing (`-0.02em` to `-0.04em`) and pull
  leading in (`line-height: 0.95–1.05`). Big type wants tight spacing.
- Body: `line-height: 1.5–1.7`, measure `max-width: 60–75ch`, never full-bleed
  paragraphs.
- Use real typographic detail: proper quotes/dashes, tabular figures for data,
  optical sizing on variable fonts.
- Numbers and single words can be *huge* — an oversized figure or year is a
  classic editorial focal point.

## Color — discipline over variety

**One palette, ruthlessly limited.** A dominant neutral ground, a near-black
or off-white for text, and **one** accent (a second, quieter accent at most).
Restraint reads as expensive; a rainbow reads as a template.

- Prefer near-blacks and off-whites over pure `#000`/`#fff` — e.g. `#0a0a0a`,
  `#f4f1ea`. Slight warmth or coolness gives a designed feel.
- Derive tints/shades in a perceptual space (OKLCH) so steps feel even:
  `oklch(0.7 0.15 250)`. This avoids muddy midtones.
- If you use gradient, make it subtle and single-hue, or a mesh used as
  atmosphere behind content — not as headline fill.
- Dark themes read as premium when the "black" is a very dark tinted neutral
  and the accent is used sparingly for emphasis.

**Depth without glassmorphism.** Create hierarchy with scale, spacing, and one
consistent light direction — or with real 3D. If you use shadow, make it one
considered, physically-plausible shadow, not a soft blur on everything.

## Layout — tension and space

**Break the symmetry.** Centered-everything is the fastest route to generic.
Use an asymmetric grid: offset images, text set to one column of a 12-col grid,
a headline that starts left and a supporting block low-right.

**Negative space is a feature, not wasted room.** Give hero type and key
moments room to breathe. Cramped, evenly-packed sections feel like a template;
generous, uneven whitespace feels art-directed.

**Create one moment of tension per view.** Something that breaks the grid: an
oversized number, an image bleeding off the edge, overlapping layers, a
horizontal band inside a vertical scroll. The eye needs a focal point.

**Escape the section-stack.** Instead of hero→cards→testimonials→CTA:
- Interleave media and text in alternating asymmetric blocks.
- Use a pinned section that transforms as you scroll (see gsap-patterns).
- Use a horizontal-scroll act inside the vertical flow.
- Let one section be almost entirely a single image or 3D object with a few
  words.

**Grid logic to lean on:** a 12-column grid with real gutters; a baseline
rhythm so vertical spacing is consistent; a spacing scale (4/8-based or a
modular scale) so margins aren't arbitrary.

## Motion — purpose, not decoration

(Mechanics are in gsap-/motion-/webgl-patterns; this is the *taste*.)

- **Every animation earns its place.** It should guide attention, express
  brand personality, or provide feedback. Motion for its own sake is noise.
- **Custom easing, always.** The default `ease`/linear is a tell. Use crafted
  curves — expressive `cubic-bezier` or spring physics. Fast out, settle in.
  Award-feel motion is usually *quick and confident*, not slow and floaty.
- **Don't make the user wait to read.** Entrance animations should be short
  (150–500ms typically) and never block comprehension. Staggering is elegant;
  a 2-second reveal before text is legible is not.
- **Continuity.** Elements that relate should move with shared timing/easing so
  the site feels like one system. Shared-element transitions (Motion's
  `layoutId`, GSAP Flip) make navigation feel crafted.
- **Weight and inertia.** Things with mass accelerate and decelerate; nothing
  premium moves at constant speed. This is what makes a WebGL hero object or a
  smooth-scroll feel physical rather than mechanical.
- **Respect intent.** No scroll-jacking that traps the user or fights their
  scroll speed. Enhance the scroll; don't hijack it.

## Reduced motion & accessibility (non-negotiable)

Award juries and real users both care. This is part of craft, not a checkbox.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
In JS, branch on it and provide a *complete* static experience — reveals should
resolve to their final visible state, not stay hidden:

```js
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
```
Also: keep semantic HTML and heading order, maintain focus states (don't remove
outlines — restyle them), ensure interactive targets are keyboard-reachable,
and never convey meaning with color or motion alone.

## A quick self-audit

Look at the static design with fresh eyes and ask: *Would a design studio put
this in their portfolio?* If the honest answer is "it looks like a decent
template," the type scale, the palette discipline, or the layout tension is
missing — fix those before touching animation.
