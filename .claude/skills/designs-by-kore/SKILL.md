---
name: designs-by-kore
description: "Build award-winning, immersive, motion-rich websites that look designed by a top studio, not generic AI output. Use whenever the user wants a landing page, portfolio, product site, hero section, or any page that should feel premium, high-end, cinematic, not AI slop, or like an Awwwards site. Triggers on scroll animations, scroll-triggered reveals, GSAP, ScrollTrigger, Lenis smooth scrolling, Framer Motion, WebGL, Three.js / React Three Fiber, shaders, parallax, pinned sections, text/character reveals, animated heroes, or a marketing/product site that needs to stand out; also when a site looks flat, boring, template-y, or AI-generated and needs elevating."
---

# Designs by Kore: building websites that win

A Claude skill by Designs by Kore (https://designsbykore.com) for building award-winning, motion-rich websites that look designed by a top studio, not generic AI output.

Most machine-generated websites fail the same way: a centered hero with a
gradient headline, three glassmorphism feature cards, an Inter font at one
size, emoji bullets, and a wall of symmetric sections. It is competent and
completely forgettable. This skill exists to escape that, to build sites with
the intentional typography, restraint, spatial tension, and *purposeful*
motion that separate an Awwwards site from a template.

Two ideas run through everything here:

1. **Craft first, effects second.** A site with a perfect type scale, real
   grid tension, and one restrained accent color beats a site drowning in
   scroll-jacking and particles. Motion and WebGL amplify good design; they
   cannot rescue bad design. Read `references/anti-slop.md` before writing any
   markup; it is the most important file in this skill.

2. **Commit to one hard idea, executed cleanly.** The 2026 award pattern is
   *not* stacking every effect. It is picking one strong concept, a single
   hero object with real weight, a scroll that choreographs a 3D scene as a
   narrative, one signature transition, and making it flawless. Everything
   else stays quiet so that idea lands.

## The workflow

Follow these steps in order. Do not jump to code before step 3.

### 1. Establish the concept and constraints

Before any library, answer three questions (ask the user if unclear, but make
a strong recommendation rather than an open-ended interrogation):

- **What is the ONE idea?** The signature moment a visitor remembers. A liquid
  WebGL hero? Text that assembles character-by-character on scroll? A product
  that rotates and disassembles as you scroll? Name it. Everything serves it.
- **What is the tone?** Editorial and restrained? Brutalist and loud?
  Cinematic and dark? This decides type, color, and motion feel. Vague tone
  means a generic result.
- **Reduced-motion and performance budget.** Decide up front how the site
  degrades: `prefers-reduced-motion` must have a real, non-broken fallback,
  and heavy WebGL must be deferred so meaningful HTML paints first. This is
  not an afterthought; award juries and real users both punish jank.

### 2. Choose the stack

This skill covers three, all using the same free toolkit. Read
`references/stacks.md` for setup of the chosen one.

| Stack | Use when | Motion tools |
|---|---|---|
| **Next.js + React** | Real product/marketing site, SEO matters, multiple routes | Motion (Framer Motion) + GSAP + React Three Fiber |
| **Vite + React** | Single-page showcase, portfolio, fast build, no SSR needed | Motion + GSAP + React Three Fiber |
| **Vanilla / Astro** | Maximum control, lightest weight, most "award-authentic" | GSAP + Lenis + raw Three.js |

Framer Motion is React-only. If the user wants vanilla, motion comes from GSAP
+ Lenis instead; that is what most Awwwards vanilla sites actually use.

### 3. Build the foundation before the flourish

Order matters. Build in this sequence so craft is locked before motion:

1. **Type & color system** set the scale, pairing, and palette per
   `references/anti-slop.md`. Get one section looking *designed* in a static
   state first.
2. **Layout & grid** establish the spatial system, asymmetry, and negative
   space while everything is still static.
3. **Smooth scroll** add Lenis (or GSAP ScrollSmoother) as the motion
   substrate. See `references/gsap-patterns.md`.
4. **Scroll choreography** GSAP ScrollTrigger reveals, pins, and the
   narrative beats. `references/gsap-patterns.md`.
5. **Micro-interaction & component motion** Motion for React component
   entrances, gestures, layout animations. `references/motion-patterns.md`.
6. **WebGL, last** the hero object or shader scene, deferred and
   reduced-motion-aware. `references/webgl-patterns.md`.

### 4. Pass the quality bar

Before calling anything done, run the checklist at the end of this file. If it
would not survive that checklist, it is not finished.

## The toolkit (all free, incl. commercial use)

Full versions, install commands, and what each is for are in
`references/toolkit.md`. The headline change most people miss: **as of GSAP
3.13 (Webflow-sponsored, 2025), every GSAP plugin is now 100% free**,
SplitText, ScrollSmoother, ScrollTrigger, MorphSVG, DrawSVG, Flip, Observer,
InertiaPlugin. There is no longer any reason to reach for paid or "nulled"
plugins. The core stack:

- **Motion substrate:** Lenis (smooth scroll)
- **Timeline & scroll:** GSAP + ScrollTrigger (+ SplitText, Flip, ScrollSmoother)
- **React component motion:** Motion (formerly Framer Motion)
- **3D / WebGL:** Three.js, or React Three Fiber + drei + postprocessing
- **UI primitives (unstyled, so you control the look):** Radix UI / Base UI
- **Type:** self-hosted variable fonts via Fontsource or Fontshare (avoid the
  default Inter-at-one-weight look)

Reach for reference files as needed rather than loading everything at once:

- `references/anti-slop.md` **read first.** The design craft: type scale,
  color discipline, layout tension, and the motion principles that make
  animation feel intentional instead of decorative.
- `references/toolkit.md` every library, version, install command, and CDN.
- `references/stacks.md` project setup for Next.js, Vite, and vanilla/Astro,
  including SSR-safe animation registration.
- `references/gsap-patterns.md` Lenis + ScrollTrigger integration, pinned
  sections, SplitText reveals, horizontal scroll, batching, cleanup.
- `references/motion-patterns.md` Motion for React: scroll-linked values,
  staggered reveals, layout/shared-element transitions, gestures, reduced
  motion.
- `references/webgl-patterns.md` Three.js & R3F: the single-hero-object
  pattern, scroll-driven scenes, a starter shader, postprocessing, and the
  performance budget.

## The quality bar (checklist before shipping)

Anything that fails these reads as generic. Verify each:

**Typography**
- [ ] A real modular scale (e.g. ratio ~1.25 to 1.6), not 2 to 3 arbitrary sizes.
- [ ] A deliberate type *pairing* or one characterful variable font, not
      Inter/Roboto at a single weight.
- [ ] Display headings have tightened tracking and leading; body is set for
      reading (measure ~60 to 75ch).

**Color & surface**
- [ ] One disciplined palette: a dominant neutral, one (maybe two) accents.
      No rainbow gradients, no purple-to-blue default-AI gradient.
- [ ] Contrast passes WCAG AA for text.
- [ ] Depth comes from considered light/shadow or real 3D, not stacked
      glassmorphism cards.

**Layout**
- [ ] Intentional asymmetry and negative space; not everything centered.
- [ ] A visible grid logic with at least one moment of deliberate tension
      (an element breaking the grid, an oversized number, an offset image).
- [ ] Not "hero + 3 cards + CTA." If that shape appears, redesign it.

**Motion**
- [ ] Every animation has a reason and custom easing; nothing uses the
      default linear/ease. Motion guides attention or expresses brand.
- [ ] Enter animations are quick and confident; nothing makes the user *wait*
      to read. No scroll-jacking that fights the user's intent.
- [ ] `prefers-reduced-motion` is honored with a graceful, complete fallback.
- [ ] All GSAP/ScrollTrigger/observers/WebGL loops are cleaned up on unmount
      (no leaks, no doubled triggers in React strict mode).

**Performance & robustness**
- [ ] Meaningful HTML/text paints before heavy JS/WebGL; 3D is deferred.
- [ ] WebGL has a fallback for no-WebGL / low-power devices.
- [ ] Images are sized/lazy-loaded; fonts use `font-display: swap` or are
      preloaded. No layout shift.
- [ ] Works on mobile: touch, smaller viewport, and no hover-only affordances.

If the user just wants a quick mock, you can relax the WebGL/performance items,
but never the typography, color, and motion-purpose items; those are what make
it not look AI-generated, and they cost nothing.

## Ship-it checklist (recurring first-draft fixes)

These are the misses that most often come back as revisions. Apply them BEFORE
showing a first draft.

### Typography / copy
- NO em dashes or en dashes anywhere in copy (the characters themselves, or
  `&mdash;` / `&ndash;`). Use commas, periods, or " and ". Treat it as a hard
  rule and grep the final file to confirm zero.
- Decorative hairline rules read as stray dashes. Do NOT put a
  `::before{content:"";width:..;height:1px;background:accent}` line before
  eyebrow/kicker/step labels unless asked. A kicker is just uppercase mono text.

### Hero must fit the fold
- The hero (headline + subhead + primary CTA + any "coming soon" note) must fit
  within `100svh` at common laptop heights (test 1900x860, 1440x820, 1366x768).
  If the CTA falls below the fold, reduce the display clamp max, tighten
  margins/gaps, and cut line count. Verify the CTA's
  `getBoundingClientRect().bottom <= innerHeight`.

### App screenshots become a floating device mockup
- Never drop raw app screenshots as flat alternating rows; it reads as
  boring/AI.
- Present screens inside a real device frame that floats: a gentle CSS
  `@keyframes` translateY (~10px, ~6s) plus a pointer-driven tilt (rotateX/Y
  from cursor position), a soft radial glow behind it, and a brand rim light.
- Strongest pattern for N screens: ONE sticky device whose screen swaps as
  scroll steps pass center (a ScrollTrigger onToggle sets the active index;
  crossfade the stacked `<img>` screens; the matching copy block brightens).
  Fallback for reduced-motion / no-JS / mobile: steps all visible, device
  sticky at top, screens swap via the same toggle or just show the first.
- Cropping images to a device: detect the exact frame bounds (for example gold
  or bright outline density per row and column), crop tight and symmetric, and
  do NOT re-round with CSS `border-radius` if the source already has rounded
  corners; it clips them flat. Use `filter: drop-shadow(...)` for the shadow,
  not a `border-radius` plus `box-shadow` ring. Watch for dead space on one
  side and clipped top/bottom bezels.

### Sticky / pinned sections must not bleed into the next
- When a `position:sticky` (or GSAP-pinned) element scrolls over a taller
  column of steps, align the sticky element's height with each step's height
  (for example both `100vh`, device sized in `vh` so it always fits). If they
  differ, the release timing is off and the element overlaps the next section.
- Add a trailing exit spacer (~40vh) after the last step so the sticky element
  floats fully out of view before the next section. Verify by screenshotting
  the transition: the sticky element must be gone when the next heading shows.

### Fixed nav
- A transparent fixed nav lets large headings bleed through it. On scroll past
  ~60px make it opaque (`rgba(bg,.95)` + blur), and drive that toggle with a
  plain always-on scroll listener, NOT only inside the GSAP path, so
  reduced-motion still gets it.
- Reclaim-the-space pattern: once past the hero (`body.past-hero`), slide the
  top bar up and out and slide in a slim vertical side rail (brand mark top,
  links as `writing-mode:vertical-rl` + `rotate(180deg)`, CTA as a round icon
  button at the bottom). Keep the normal top bar on mobile.

### Layout spacing
- Avoid a large dead gap between a media column and its copy. In a two-column
  media+text block, align the media toward the inner edge (`justify-items:end`
  on the media cell) so it sits near the copy; let negative space fall to the
  outer edge.

### App landing pages aimed at store downloads (SEO / AEO / GEO)
- Primary CTA is an official-style store badge (Google Play / App Store). If
  the app is not live yet, keep the badge with a "Coming soon, in review" note
  and a placeholder `href`.
- Deliver a STANDALONE deployable `index.html` with a full `<head>` (an
  artifact preview alone does not carry SEO to the user's own domain): title,
  meta description, keywords, robots, canonical, Open Graph + Twitter card,
  theme-color, favicon.
- Add JSON-LD structured data: `SoftwareApplication` / `MobileApplication` and
  a `FAQPage`, plus a visible FAQ section answering the category's real
  questions (this drives answer-engine and AI citations). Use only true facts;
  never fabricate ratings or reviews.
- Keyword-rich but natural copy for the category; leave a clearly marked
  `REPLACE-WITH-YOUR-DOMAIN` for the canonical and OG image URLs.

### Match an existing product
- When the page must match a real app, pull the exact palette, type pairing,
  logo, and copy from the app's source (theme files, string resources, store
  listing) before designing. Reuse the real logo and screenshots rather than
  inventing brand assets.

### Verify with screenshots
- Render the built page in a headless browser and screenshot the hero, each
  major section, and every section-to-section transition at desktop and mobile
  widths before calling it done. Most of the fixes above are only caught by
  looking.

