# Web Studio Rules

Fast, mobile-first static sites for local businesses. Astro + Tailwind, served by a Cloudflare Worker.

## Non-negotiables
- No invented reviews, prices, addresses, awards or claims. Use `[TO CONFIRM: ...]`.
- All client content goes in `src/config/site.config.ts`. Never hardcode it elsewhere.
- Never commit API keys or secrets.
- No task is done without proof: check output, and a phone-width screenshot for UI changes.
- When a mistake is found, add a test or check so it cannot come back.

## Before you say it works
    npm run check
    npm test
    npm run build

Before a client site goes live: `npm run check:launch` must pass.

## Workflow
One branch per task, open a pull request, the other person checks it on a phone, then merge to `main`.
Merging to `main` deploys automatically.
