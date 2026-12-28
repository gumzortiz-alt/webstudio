import { afterEach, describe, expect, it, vi } from "vitest";
import { handleContact, type Env } from "../worker/contact";

const env: Env = { TURNSTILE_SECRET_KEY: "s", CONTACT_FROM_EMAIL: "web@example.com", CONTACT_TO_EMAIL: "owner@example.com" };
const lead = { name: "Pat Doe", email: "pat@example.com", message: "I need a quote please.", turnstileToken: "t" };
const post = (body: unknown) => new Request("https://x/api/contact", { method: "POST", body: JSON.stringify(body) });
const turnstile = (success: boolean) => vi.stubGlobal("fetch", vi.fn(async () => Response.json({ success })));

afterEach(() => vi.unstubAllGlobals());

describe("contact form", () => {
  it("emails a real lead", async () => {
    turnstile(true);
    const send = vi.fn(async (_e: Env, _f: string, _t: string, _raw: string) => {});
    const res = await handleContact(post(lead), env, send);
    expect(res.status).toBe(200);
    expect(send).toHaveBeenCalledOnce();
    const body = send.mock.calls[0]![3].split("\r\n\r\n")[1]!;
    expect(atob(body.replace(/\r\n/g, ""))).toContain("I need a quote please.");
  });

  it.each([
    ["header injection", { ...lead, name: "Pat\r\nBcc: x@evil.test" }, 400],
    ["short message", { ...lead, message: "hi" }, 400],
    ["missing security token", { ...lead, turnstileToken: "" }, 400],
  ])("rejects %s", async (_label, body, status) => {
    const send = vi.fn();
    expect((await handleContact(post(body), env, send)).status).toBe(status);
    expect(send).not.toHaveBeenCalled();
  });

  it("never claims success when email is not configured", async () => {
    const res = await handleContact(post(lead), {}, vi.fn());
    expect(res.status).toBe(503);
  });

  it("rejects a failed security check", async () => {
    turnstile(false);
    const send = vi.fn();
    expect((await handleContact(post(lead), env, send)).status).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });

  it("reports an email failure", async () => {
    turnstile(true);
    vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await handleContact(post(lead), env, async () => { throw new Error("down"); });
    expect(res.status).toBe(500);
  });
});
