# Phase 1 — Flagship site (webstudio)

## Mission
We are practicing. No calls, no outreach, no client work this week.
Goal: build the most impressive website we can, from scratch, with AI, together. One page that makes people ask "how did they do that". It still has to open fast on a phone.

Dope = cinematic, scroll-driven, ONE strong idea, like the reference videos below. Not a template. Not 10 effects. One idea, done all the way.

## Who does what
- **Owner (builder):** repo, deploy, review, his own experiments. Uses AI too.
- **Friend (creative):** has Claude Code (Pro plan). Finds the idea and art direction, runs Claude to build, pushes branches.
- **Claude (in this repo):** reads this file and the skills in `.claude/skills`, plans, builds, checks, proves.
- One branch each. Open a PR. The other checks on a phone. Merge to `main` = live.

## What the repo has (state: Dec 27 2026)
- Astro 7.5.3 + Tailwind v4 + TypeScript, deployed as a Cloudflare Worker by merging to `main`.
- Live: https://webstudio.gumzortiz.workers.dev
- Commands: `npm run dev` · `npm run check` · `npm test` · `npm run build` · `npm run check:launch`
- Rules: `AGENTS.md` (no fake reviews, prices, addresses, awards or claims; use `[TO CONFIRM: ...]`; no secrets; proof before done; a mistake becomes a check).
- Client template: `src/` (Navbar, Hero, etc.) and `src/config/site.config.ts`. DO NOT break it. The flagship must not edit those sections. If it is safer, build the flagship as its own app (new `flagship/` folder or new repo) with its own Worker name. Claude picks and says why.
- 27 design/motion skills are installed in `.claude/skills/`.

## Skills in `.claude/skills` (read the SKILL.md before you build)
- Whole site / cinematic scroll: `cinematic-scroll`, `cinematic-scroll-websites`, `motionsites-web-builder`, `scroll-craft`, `designs-by-kore`, `3d-website-builder`
- Strategy / review: `launch-page-strategy`, `scroll-audit`, `elix-scroll-3d` (phone speed), `site-check`
- GSAP official: `gsap-core`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-plugins`, `gsap-performance`, `gsap-utils`, `gsap-react`, `gsap-frameworks`
- Three.js / 3D: `threejs-cinematic-scenes`, `threejs-scene`, `scroll-film`, `exploded-view`, `cursor-rig`, `alpha-cutout`, `motion-assets`, `frame-capture`, `render-reel`

Use 2–3 relevant skills, not all 27. Start with: `cinematic-scroll` + `designs-by-kore` + `gsap-scrolltrigger`.

## The look we mean — references

### The two videos we started from
- **@webloved — "How to Build a 3D Construction Site Website (Three.js)"** (Dec 2026): https://www.tiktok.com/@webloved/video/7712937739099835670 — VIGA construction site, made with Claude + Three.js + generated images.
- **@isecreams — "GPT 6 Astra just built a $10K luxury website in minutes"** (Oct 2026, 240K views): https://www.tiktok.com/@isecreams/video/7685841148526464278 — cinematic website in ChatGPT with GPT-6 Astra + Higgsfield MCP, custom images and AI video.
- @webloved recipe feed: https://mostly.so/library/creators/webloved

### More like them (TikTok / YouTube)
- @webloved — Storytelling Website with Three.js, GSAP ScrollTrigger & Lenis: https://www.tiktok.com/@webloved/video/7640544763493502240
- @webloved — 3D can, scroll chapters: https://www.tiktok.com/@webloved/video/7705116859611286806
- @webloved — product wheel in CSS (no 3D): https://www.tiktok.com/@webloved/video/7640472955943701792
- @webloved — build setup (Spline + Three.js + CSS + Claude): https://www.tiktok.com/@webloved/video/7632653585368632609
- @webloved — "show the feeling, not the asset" (jet site prompt): https://www.tiktok.com/@webloved/video/7683163258341133590
- @jerrythewebdev — master group + cursor parallax + GSAP section states: https://www.tiktok.com/@jerrythewebdev/video/7669925372418428181
- MiladiCode — Forma Studio, cinematic 3D building with Claude Code + Three.js (Oct 30 2026): https://www.youtube.com/watch?v=uQ_nqJSrZ_s
- MiladiCode — luxury jet, GLB model + scroll camera + AI video (Oct 17 2026): https://www.youtube.com/watch?v=1dvdXWmQXM8
- KOUTONE Aero One — playable 3D jet site, scroll workshop tour (Nov 20 2026): https://www.youtube.com/watch?v=RJUpDgfuO_c
- K2 Karakoram scroll journey — GPT-6 Astra + real elevation data, day-to-night light (Sep 14 2026): https://www.youtube.com/watch?v=1A20nUPbkOc
- 3D showroom from one image — headset flies apart, GPT-6 Astra (Sep 10 2026): https://www.youtube.com/watch?v=3t3TogERIdw
- Create a Pro Website — 3D website with Claude Opus 5.5 + Higgsfield (Oct 13 2026): https://www.youtube.com/watch?v=fSFrHISdpt8

### Sites to study (award winners, measured live)
- Lusion — https://lusion.co/ — first screen is a live 3D scene (Three.js inside Astro). Awwwards Site of the Year badge.
- Igloo Inc — https://igloo.inc/ — scroll through blocks of ice (Three.js + GSAP). Awwwards Site of the Year badge 2024.
- Bruno Simon — https://bruno-simon.com/ — you drive the portfolio. Site of the Month Jan 2026. 7.5 MB, phone passes.
- Messenger — https://messenger.abeto.co/ — tiny 3D planet. Developer Site of the Year 2025. 5.9 MB.
- Oryzo — https://oryzo.ai/ — Lusion. Site of the Month Apr 2026.
- Lando Norris — https://landonorris.com/ — Site of the Year 2025.
- Flyward — https://flyward.com/ — a hole in the screen opens until the photo fills it.
- Times Event — https://times-event.de/ — one sliding headline carries the motion. Jury 8.70/10.
- La Revoltosa — https://www.awwwards.com/la-revoltosa-rebooting-a-70-year-old-spanish-soda-brand-for-the-scroll-generation.html — scrollytelling in first person, in chapters.
- MindMarket — Astro 5 + Rive, 1.4 MB on load, 15 screens of scroll. Proof that light can win.
- Chawan — https://chawanset.com/ — Awwwards Three.js selection.

## Recipe cards (mostly @webloved; all free, code-only)
1. **Construction site (VIGA — the video you sent).** Turn one logo letter into a real object (the "I" is a steel beam; a crane lifts it out). Hook follows scroll: cable = lerp(short, long, p); small swing rotation.z = sin(time × 2) × 0.03. Split screen: top half 3D truck, bottom half content moves sideways translateX = -p × (track − 100vw) — the page is the road. Wheels rotate = distance / wheel radius. Portal: camera goes behind the truck, doors open 110°, swap section while it is dark inside. Time-lapse: 5+ photos of the same street, same angle, crossfade on scroll. Day counter = round(1 + p × 639) → 001 to 640, four phases tick at fixed days. Floor picker: 15 invisible strips over the tower; hover glows "Level 07"; click steps inside.
2. **Storytelling scroll.** Three.js painted texture background reacts to the cursor. GSAP ScrollTrigger: each section is a cinematic scene. Lenis for smooth scroll (lenis.raf in the loop + ScrollTrigger.update). Splitting.js: per-word / per-letter text reveals on enter.
3. **3D can / product.** Make the label image first (Higgsfield or own design), wrap it on a cylinder in Three.js. Put the scene in a 400vh section with a sticky frame. Split scroll into 4 chapters of 25% each: text left, progress dots right.
4. **Product wheel without 3D (CSS).** One circle div bigger than the screen: width/height 200vw, centre far below the hero. Items sit on the edge: transform: rotate(calc(var(--i) × 20deg)) translateY(-100vw). Do not straighten them; the tilt comes free. Change product: rotate the whole wheel −20deg.
5. **Services as 3D products.** Services presented as supermarket packaging with barcode + price; whole site styled like a receipt. Blender → GLTF → Three.js, GSAP rotation + hover.
6. **Day/night hero toggle.** Two images, identical frame, same angle. Crossfade on toggle.
7. **Show the feeling, not the asset.** Jet charter prompt: the only image on the home page is the view through the window — no exterior shots, no fleet grid. Copy speaks from inside the cabin. Works for hotels, cars, gyms, clinics.
8. **Lighting rule (3D on white looks like clay).** Kill ambient light. HDR environment at intensity 1. One key directional light at 2 from top-left. Rim light at 1.5 from behind. Fur: MeshPhysicalMaterial roughness 0.9, metalness 0, sheen 1, sheenRoughness 0.5.
9. **One colour rule (Roadster).** A single red rgb(227, 25, 55) on white and black. No second accent, not even for buttons.
10. **One 3D case for the whole site.** Scroll turns it: rotation.y = p × 6.28. Each section has its own background colour, lerped with scroll, never a hard cut. One section can be an X-ray moment.
11. **Master group + cursor (jerrythewebdev).** Put the product in a master group for main movement; small meshes animate on their own. Cursor offset from screen centre → small rotation target, eased slowly for weight. GSAP blends each section's camera, position, rotation and lighting.
12. **Light can win.** MindMarket: 1.4 MB load, 15 screens of scroll, Astro 5 + Rive. Big does not mean heavy.

## Stack rule
- **Free only.** No paid API keys, no subscriptions. No Higgsfield unless we agree first (it needs a paid plan, from $19/mo; in Claude Code every generation uses credits).
- Use: Astro + Three.js + GSAP (ScrollTrigger) + Lenis + SplitType/Splitting.js + CSS. Images: our own, free stock (Unsplash/Pexels), or public photos of the business with permission. AI images only if free.
- 3D only when it explains something. No spinning logo. `elix-scroll-3d` will tell you when 3D is not needed.
- Do not touch the client template sections. New branch `flagship`.

## Done = all of these pass
Design
- [ ] One-line feeling written at the top of the PR.
- [ ] One hero moment on the first screen (3D or scroll).
- [ ] One colour rule. One font pairing. Nothing else.
- [ ] Words move too: chapters, text reveals on scroll.
- [ ] Copy is short, real, no lorem, no em dashes.
- [ ] 375px phone width: readable, no sideways scroll, buttons fit.
- [ ] Reduced motion: animation off, page still reads.
- [ ] Slow phone / no WebGL: main text and content still visible.
- [ ] Sound off by default (if any).

Tech
- [ ] `npm run check`, `npm test`, `npm run build` pass.
- [ ] Mobile Core Web Vitals: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- [ ] Phone load under ~2–3 MB unless we agree otherwise. Stop 3D when off screen.
- [ ] Title, description, OG image, favicon.
- [ ] No `[TO CONFIRM]` in flagship copy (it is a concept/demo; say so in the footer).
- [ ] Proof: 375px phone screenshot + desktop screenshot + build output.
- [ ] Every mistake found becomes a check in `AGENTS.md` or a test.

## Do not
- Do not break `main` or the client template.
- Do not commit secrets. Do not deploy with `wrangler deploy` by hand. Merge to `main` deploys.
- Do not spend money. Do not fake reviews, numbers, awards or claims.
- Do not copy a real site's assets or code. Borrow the idea, write your own.
- Do not add 10 libraries. Three.js + GSAP + Lenis is enough.

## Plan — 7 days
- **Day 1:** Read this. Agree the concept: 1 reference, 1 feeling, 1 hero moment, colour rule, fonts. Write the one-page plan in the PR. Create branch `flagship`. Start the hero.
- **Day 2:** Hero moment works on desktop (scroll or 3D). Design the phone fallback now, not later.
- **Day 3:** Rest of the page: scroll chapters, text reveals, media. Push. Screenshot.
- **Day 4:** Phone pass: 375px, reduced motion, no WebGL, speed. Fix lag. Check lighting.
- **Day 5:** Polish: copy, meta, favicon, OG image. Run `scroll-audit`, `elix-scroll-3d`, `site-check`. Record the demo video.
- **Day 6:** Swap roles: the other reviews on a phone. Friend pushes a second art direction on another branch. Compare.
- **Day 7:** Pick the winner. Merge to `main` (live replaces the site). Add lessons to `AGENTS.md` as checks. Update `README.md`.

## Do this first (Claude)
1. Read `AGENTS.md`, `README.md`, this file.
2. Read `.claude/skills/cinematic-scroll/SKILL.md`, `.claude/skills/designs-by-kore/SKILL.md`, `.claude/skills/gsap-scrolltrigger/SKILL.md`.
3. Write the one-page plan in the PR: concept, feeling, hero moment, colour rule, fonts, sections, assets, phone fallback, and whether the flagship lives in this repo or its own app. Then keep going — do not wait for a yes.
4. Create branch `flagship`, build the hero, `npm run dev`, screenshot at 375px, push, open the PR.
5. Report back with: what you built, the screenshot, and what is next.
