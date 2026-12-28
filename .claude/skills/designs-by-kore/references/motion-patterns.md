# Motion (Framer Motion) patterns — React

Motion (motion.dev) handles React component motion: entrances, gestures,
layout & shared-element transitions, and scroll-linked values. Import from
`motion/react`. Use Motion for *component-level* motion and GSAP for
*scroll choreography* — they coexist well; don't animate the same property
from both.

## When Motion vs when GSAP

- **Motion:** component mount/exit, hover/tap/drag gestures, `layout`
  animations, shared-element transitions (`layoutId`), spring physics,
  `AnimatePresence` for route/modal transitions.
- **GSAP:** pinned scroll timelines, SplitText, scrubbed sequences, horizontal
  scroll, SVG morph/draw, complex orchestration. (See gsap-patterns.md.)

## Entrance with variants + stagger

Variants keep orchestration declarative and let a parent stagger children:

```tsx
import { motion } from 'motion/react';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
};

export function List({ items }: { items: string[] }) {
  return (
    <motion.ul variants={container} initial="hidden"
      whileInView="show" viewport={{ once: true, margin: '-15%' }}>
      {items.map((t) => <motion.li key={t} variants={item}>{t}</motion.li>)}
    </motion.ul>
  );
}
```
`whileInView` + `viewport={{ once: true }}` is the idiomatic reveal-on-scroll
without wiring an observer. Prefer spring transitions for a physical feel;
tune `stiffness`/`damping` rather than using long durations.

## Scroll-linked values (useScroll / useTransform)

For values that track scroll progress smoothly (parallax, progress bars,
opacity fades):

```tsx
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useRef } from 'react';

function Parallax() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yRaw = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const y = useSpring(yRaw, { stiffness: 120, damping: 30 }); // smooth it
  return (
    <div ref={ref}>
      <motion.img style={{ y }} src="/art.jpg" alt="" />
    </div>
  );
}
```
For heavy scroll *choreography* (pinning, many synced layers) GSAP ScrollTrigger
is usually cleaner than stacking `useTransform`s.

## Shared-element / layout transitions

The "card expands into a detail view" move that feels crafted:

```tsx
// In the grid:
<motion.div layoutId={`card-${id}`} onClick={() => setActive(id)} />
// In the detail overlay:
<AnimatePresence>
  {active && <motion.div layoutId={`card-${active}`} /* expanded styles */ />}
</AnimatePresence>
```
`layout` animates position/size changes automatically when layout shifts. Wrap
mount/unmount in `<AnimatePresence>` so exit animations run.

## Gestures & magnetic interactions

```tsx
<motion.button
  whileHover={{ scale: 1.04 }}
  whileTap={{ scale: 0.97 }}
  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
/>
```
Magnetic buttons/cursor: track pointer offset and feed it to `animate` or a
`useMotionValue`; keep the pull subtle (a few px) and spring it back.

## Route / page transitions (Next.js App Router)

Use a client wrapper with `AnimatePresence mode="wait"` keyed on the pathname,
so pages cross-fade/slide. Keep transitions short (200–400ms) so navigation
never feels sluggish.

## Reduced motion

Motion respects it via a hook — branch your variants:

```tsx
import { useReducedMotion } from 'motion/react';
const reduce = useReducedMotion();
const item = reduce
  ? { hidden: { opacity: 1 }, show: { opacity: 1 } }         // no transform
  : { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };
```
Always resolve to the *visible* state so reduced-motion users see full content.

## Taste notes

- Spring > tween for anything interactive; it reads as physical.
- Stagger small (0.05–0.1s) and reveal distances small (16–40px). Big, slow
  reveals feel like a template intro, not craft.
- Don't animate `width`/`height`/`top`/`left` directly for perf-critical moves;
  use `transform`/`opacity` (Motion's `layout` handles size changes efficiently
  via FLIP under the hood).
