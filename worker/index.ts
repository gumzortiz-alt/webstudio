import { EmailMessage } from "cloudflare:email";
import { handleContact, type Env } from "./contact";

export default {
  async fetch(request: Request, env: Env & { ASSETS: { fetch(r: Request): Promise<Response> } }) {
    if (new URL(request.url).pathname !== "/api/contact") return env.ASSETS.fetch(request);
    return handleContact(request, env, async (e, from, to, raw) => {
      if (!e.EMAIL) throw new Error("EMAIL binding missing");
      await e.EMAIL.send(new EmailMessage(from, to, raw));
    });
  },
};
