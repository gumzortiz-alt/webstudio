# The toolkit — free libraries, versions, installs

Everything here is free for commercial use. Versions reflect the 2026
landscape; when installing, `@latest` is usually right, but the majors below
are what these patterns target. Prefer npm for React/build stacks; CDN is fine
for vanilla prototypes.

## Motion substrate — smooth scroll

**Lenis** — the de-facto smooth-scroll library on award sites. Lightweight,
works with GSAP ScrollTrigger, respects native scroll semantics.

```bash
npm i lenis            # ~ v1.x  (import { Lenis } from 'lenis')
```
CDN: `https://cdnjs.cloudflare.com/ajax/libs/lenis/1.1.13/lenis.min.js`
(React helper: `lenis/react` exports `<ReactLenis>`.)

Alternative: **GSAP ScrollSmoother** (now free) if you're already all-in on
GSAP and want its wrapper/pin integration. Don't use both at once.

## Timeline & scroll animation

**GSAP** — as of **v3.13 (2025), every plugin is free, including commercial
use** (Webflow sponsorship). Do not use paid tiers or "nulled" plugins.

```bash
npm i gsap             # v3.13+
```
Plugins now bundled/free: `ScrollTrigger`, `ScrollSmoother`, `SplitText`,
`Flip`, `Draggable`, `Observer`, `MotionPathPlugin`, `MorphSVGPlugin`,
`DrawSVGPlugin`, `InertiaPlugin`, `ScrambleTextPlugin`, `TextPlugin`,
`Physics2DPlugin`, `GSDevTools`.

Import in a bundler:
```js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
gsap.registerPlugin(ScrollTrigger, SplitText);
```
CDN: `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js`
plus per-plugin files, e.g. `.../3.13.0/ScrollTrigger.min.js`,
`.../3.13.0/SplitText.min.js`.

## React component motion

**Motion** (formerly **Framer Motion**) — motion.dev. React-first, also has a
vanilla JS API. Use for component entrances, gestures, layout & shared-element
transitions, and scroll-linked values in React.

```bash
npm i motion           # v11/12+  (import { motion } from 'motion/react')
```
Note: the legacy package name `framer-motion` still works and re-exports from
`framer-motion`; new projects should import from `motion/react`.

## 3D / WebGL

**Three.js** — the core WebGL engine. TSL (Three Shading Language) + WebGPU
backend is mature in 2026; you can author shaders once and run on WebGPU with a
WebGL fallback.

```bash
npm i three            # r160+ (three/webgpu + three/tsl available)
```
CDN (module): `https://cdnjs.cloudflare.com/ajax/libs/three.js/r160/three.module.min.js`
— prefer an import map for vanilla ESM.

**React Three Fiber + drei + postprocessing** — the React way to do Three.js.
Declarative scenes, huge helper library, and effects.

```bash
npm i three @react-three/fiber @react-three/drei @react-three/postprocessing
```
- `@react-three/fiber` — React renderer for Three.js.
- `@react-three/drei` — helpers: loaders, controls, `<Environment>`,
  `<Float>`, `<ScrollControls>`, `<Text3D>`, `<MeshTransmissionMaterial>`, etc.
- `@react-three/postprocessing` — bloom, DOF, chromatic aberration, noise.

Bridge R3F to page scroll with **drei `<ScrollControls>`** or **@14islands/
r3f-scroll-rig** (syncs DOM elements with 3D meshes and works with Lenis).

## Unstyled UI primitives (so the look is yours)

Award sites rarely use a pre-styled component kit — that's how you get the
"default shadcn" look. Use *unstyled/headless* primitives and style them
yourself:

- **Radix UI Primitives** (`npm i @radix-ui/react-*`) or **Base UI**
  (`@base-ui-components/react`) — accessible dialogs, menus, tabs, tooltips,
  accordions with zero visual opinion.
- Tailwind CSS is fine as a utility layer, but resist its defaults — set a
  custom theme (your type scale, palette, spacing) so it doesn't look stock.

If the user explicitly wants a styled kit, shadcn/ui is acceptable *only* if
you re-theme it heavily (custom fonts, palette, radii, motion) so it doesn't
read as the default template.

## Typography

- **Fontshare** (fontshare.com) — free, high-quality display faces: Clash
  Display, Cabinet Grotesk, General Sans, Satoshi, Zodiak.
- **Fontsource** (`npm i @fontsource-variable/<font>`) — self-host Google &
  OFL fonts, including variable versions (Fraunces, Instrument Serif, Space
  Grotesk, Bricolage Grotesque).
- Self-host and preload the display face; use `font-display: swap`.

## Utility extras (optional, all free)

- **split-type** — a tiny standalone alternative to GSAP SplitText if you want
  splitting without GSAP.
- **matter.js** / GSAP Physics2D — playful physics moments.
- **maath** — math helpers for R3F (easing, random distributions on spheres).
- **@studio-freight/tempus** — a shared RAF loop to sync Lenis + GSAP + R3F.
- **stats.js** / R3F `<Perf>` — measure frame time while building.

## What to reach for, by goal

| Goal | Reach for |
|---|---|
| Buttery scroll | Lenis (or ScrollSmoother) |
| Scroll reveals / pinning / horizontal act | GSAP ScrollTrigger |
| Headline that assembles by character/word/line | GSAP SplitText |
| Morphing/drawing SVG | GSAP MorphSVG / DrawSVG |
| React entrances, gestures, shared-element nav | Motion |
| A hero 3D object with weight | Three.js / R3F + drei |
| Cinematic glow/DOF/aberration | @react-three/postprocessing |
| Custom look, accessible components | Radix/Base UI + your own CSS |
