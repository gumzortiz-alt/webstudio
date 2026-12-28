# Stack setup — Next.js, Vite, vanilla/Astro

Same toolkit across all three; the difference is registration, SSR-safety, and
where the RAF loop lives. Pick one from SKILL.md's table, then follow that
section here.

## Cross-cutting rules

- **Animation code runs client-side only.** GSAP, ScrollTrigger, Lenis, and
  Three.js touch `window`/`document`. In React, do all setup inside
  `useEffect`/`useLayoutEffect`; in Next.js, put animated components in Client
  Components (`'use client'`).
- **Register GSAP plugins once**, guarded so it doesn't run on the server.
- **Always clean up** timers, ScrollTriggers, observers, RAF loops, and WebGL
  contexts on unmount. React 18 Strict Mode mounts twice in dev — cleanup
  prevents doubled triggers. `gsap.context()` (or the `useGSAP` hook) makes
  this easy.
- **One RAF loop.** Drive Lenis, GSAP, and R3F from a single requestAnimation
  frame where possible so they stay in sync (see gsap-patterns.md).

Install the React GSAP hook to make cleanup trivial:
```bash
npm i @gsap/react     # provides useGSAP()
```

## Next.js (App Router)

```
app/
  layout.tsx        // fonts, global CSS
  page.tsx          // server component; renders client sections
components/
  SmoothScroll.tsx  // 'use client' — Lenis provider wrapping children
  Hero.tsx          // 'use client' — GSAP/WebGL
lib/gsap.ts         // plugin registration
```

`lib/gsap.ts`:
```ts
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}
export { gsap, ScrollTrigger, SplitText };
```

Smooth scroll provider with `lenis/react`:
```tsx
'use client';
import { ReactLenis } from 'lenis/react';
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>{children}</ReactLenis>;
}
```
Wrap `children` with `<SmoothScroll>` in `layout.tsx`. Self-host fonts with
`next/font` (local or Google) and set them as CSS variables.

SEO/perf: keep hero *text* in server-rendered HTML; lazy-load the WebGL
component with `next/dynamic` and `{ ssr: false }` so 3D never blocks first
paint.

## Vite + React

```bash
npm create vite@latest my-site -- --template react-ts
npm i gsap @gsap/react motion lenis three @react-three/fiber @react-three/drei @react-three/postprocessing
```
Register plugins in a `lib/gsap.ts` as above (the `typeof window` guard is
harmless here). Provide Lenis via `lenis/react`'s `<ReactLenis root>` at the
app root, or the manual hook in gsap-patterns.md. No SSR concerns, so this is
the lightest React path for a single-page showcase.

## Vanilla / Astro

Most Awwwards vanilla sites are GSAP + Lenis + raw Three.js. For plain HTML use
an import map so ESM CDN imports resolve cleanly:

```html
<script type="importmap">
{ "imports": {
  "three": "https://cdnjs.cloudflare.com/ajax/libs/three.js/r160/three.module.min.js",
  "gsap": "https://cdn.jsdelivr.net/npm/gsap@3.13.0/index.js",
  "gsap/ScrollTrigger": "https://cdn.jsdelivr.net/npm/gsap@3.13.0/ScrollTrigger.js",
  "lenis": "https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.mjs"
}}
</script>
<script type="module" src="/main.js"></script>
```

`main.js`:
```js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ lerp: 0.1 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000)); // drive Lenis from GSAP's loop
gsap.ticker.lagSmoothing(0);
```

Astro: put interactive/animated pieces in framework components or `<script>`
islands with `client:load` / `client:visible`. `client:visible` is great for
deferring the WebGL hero until it scrolls into view.

## Build-time performance defaults (all stacks)

- Preload the display font; `font-display: swap`.
- Lazy/deferred WebGL; render meaningful HTML first.
- Compress textures (KTX2/basis) and models (draco/meshopt) for real 3D.
- Set explicit image dimensions; use responsive `srcset`.
- Cap `devicePixelRatio` at ~2 for WebGL renderers to protect frame rate.
