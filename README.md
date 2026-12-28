# webstudio

Live: https://webstudio.gumzortiz.workers.dev

## Run it
Needs Node.js 22 (latest 22.x).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4321.

## Make a client demo
1. `git checkout -b demo-<name>`
2. Edit only `src/config/site.config.ts`. Unknown facts stay `[TO CONFIRM: ...]`.
3. `npm run check && npm test && npm run build`
4. Push the branch and open a pull request. The other person checks it on a phone.

Merging to `main` replaces the live site. A client's own site gets its own repo (copy this one)
and its own `name` in `wrangler.jsonc`.

## Who does what
| You (builder) | Friend (scout / closer) |
|---|---|
| Template, deploys, reviewing and merging | Finding businesses, filling in the config on a branch |
| Connecting domains and email | Demo videos, outreach, calls, follow-ups |

## Contact form
It is hidden until email can actually be delivered. To turn it on:
1. Add a domain to Cloudflare, enable Email Routing and verify the address that receives leads.
2. Create a Turnstile widget. Put the site key in `turnstileSiteKey`.
3. Add Worker secrets `TURNSTILE_SECRET_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (an address on your domain).
4. Uncomment `send_email` in `wrangler.jsonc`.
5. Send yourself a test message and confirm it arrives.

## Going live for a client
Set the real `url`, set `noindex: false`, then `npm run check:launch` must pass.
