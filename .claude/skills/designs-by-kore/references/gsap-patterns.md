# GSAP + Lenis patterns

Copy-paste-ready patterns for the scroll layer. All GSAP plugins are free as of
3.13. Register plugins once (see stacks.md). In React, wrap setup in
`useGSAP()` (from `@gsap/react`) or `gsap.context()` so everything reverts on
unmount — this is what keeps Strict Mode from doubling triggers.

## Lenis + ScrollTrigger, correctly synced

The two must share one loop or scroll position drifts. Drive Lenis from GSAP's
ticker and forward scroll events to ScrollTrigger:

```js
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```
With `lenis/react`'s `<ReactLenis root>`, pass `options={{ ... }}` and add the
`ScrollTrigger.update` wiring via its `ref`/`useLenis` hook instead.

## Reveal on scroll (the workhorse)

Prefer `gsap.from`/`gsap.to` with a ScrollTrigger. Use **batch** for many
similar elements so you get one efficient set of triggers:

```js
ScrollTrigger.batch('[data-reveal]', {
  start: 'top 85%',
  onEnter: (els) =>
    gsap.from(els, {
      y: 40, autoAlpha: 0, duration: 0.8, ease: 'power3.out',
      stagger: 0.08, overwrite: true,
    }),
  once: true, // reveal once; drop for replay on scroll-back
});
```
Set `[data-reveal]` elements to `visibility:hidden` initially in CSS so there's
no flash, or use `autoAlpha` (GSAP toggles visibility with opacity). Keep
reveals short and confident — see anti-slop.md on timing.

## SplitText character / word / line reveal (now free)

The signature "headline assembles itself" moment:

```js
import { SplitText } from 'gsap/SplitText';

const split = new SplitText('.headline', { type: 'lines,words,chars' });
gsap.from(split.chars, {
  yPercent: 120, opacity: 0, ease: 'power4.out',
  duration: 0.9, stagger: 0.02,
  scrollTrigger: { trigger: '.headline', start: 'top 80%' },
});
// Cleanup: split.revert();  (restores original DOM — call on unmount)
```
Wrap each line in an `overflow:hidden` container for the classic "mask reveal"
where characters rise from behind a line. Revert on unmount to restore
accessible text.

## Pinned section that transforms as you scroll

The scroll-as-narrative beat: pin a section and scrub a timeline across it.

```js
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: '.stage',
    start: 'top top',
    end: '+=200%',      // section stays pinned for 2 viewport heights
    scrub: 1,           // ties timeline progress to scroll (1 = smoothed)
    pin: true,
    anticipatePin: 1,
  },
});
tl.to('.layer-bg',   { scale: 1.2, ease: 'none' })
  .to('.layer-title',{ yPercent: -60, ease: 'none' }, 0)
  .from('.layer-card',{ yPercent: 100, stagger: 0.1 }, 0.2);
```
Use `scrub` for scroll-linked scrubbing; omit it for play-on-enter. Keep pinned
acts to one clear idea (entrance → hold → exit).

## Horizontal scroll act inside vertical flow

```js
const track = document.querySelector('.h-track');
gsap.to(track, {
  x: () => -(track.scrollWidth - window.innerWidth),
  ease: 'none',
  scrollTrigger: {
    trigger: '.h-wrap',
    start: 'top top',
    end: () => '+=' + (track.scrollWidth - window.innerWidth),
    scrub: 1, pin: true, invalidateOnRefresh: true,
  },
});
```
`invalidateOnRefresh` recomputes widths on resize — essential for responsive
horizontal sections.

## Parallax with real depth

```js
gsap.utils.toArray('[data-speed]').forEach((el) => {
  gsap.to(el, {
    yPercent: (i, t) => -100 * parseFloat(t.dataset.speed),
    ease: 'none',
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
  });
});
```
Subtle differences (speed 0.05–0.3) read as depth; large values read as broken.

## Flip — shared-element / layout transitions

```js
import { Flip } from 'gsap/Flip';
const state = Flip.getState('.item');   // capture positions
// ...mutate the DOM / toggle classes that change layout...
Flip.from(state, { duration: 0.6, ease: 'power2.inOut', absolute: true });
```
Great for grid→detail expansions and menu open/close that feel physical.

## React: cleanup done right

```tsx
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

function Section() {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const split = new SplitText('.headline', { type: 'chars' });
    gsap.from(split.chars, { yPercent: 120, opacity: 0, stagger: 0.02,
      scrollTrigger: { trigger: '.headline', start: 'top 80%' } });
    return () => split.revert();        // extra cleanup
  }, { scope });                         // everything auto-reverts on unmount
  return <div ref={scope}><h2 className="headline">...</h2></div>;
}
```

## Reduced motion

Gate scroll animation and resolve elements to their final state:

```js
const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  // register all scroll animations here — only runs when motion is welcome
});
// When reduced motion is set, elements keep their normal CSS (visible) — so
// never hide content by default in CSS unless a no-preference branch reveals it.
```

## Gotchas

- Call `ScrollTrigger.refresh()` after async content/images change layout.
- Set `autoAlpha`/`visibility` rather than leaving reveal targets permanently
  hidden — otherwise reduced-motion users see nothing.
- Don't nest smooth-scroll libraries (Lenis *and* ScrollSmoother) — pick one.
- Pinning inside a transformed/`overflow` ancestor breaks; pin near the root.
