import { z } from "zod";

export interface Env {
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  EMAIL?: { send(message: unknown): Promise<unknown> };
}

export type SendLead = (env: Env, from: string, to: string, raw: string) => Promise<void>;

/** One line only: a newline here would let a visitor inject email headers. */
const line = (max: number) =>
  z.string().trim().max(max).regex(/^[^\r\n]*$/, "Line breaks are not allowed");

export const contactSchema = z.object({
  name: line(100).min(2, "Please enter your name"),
  email: z.email("Please enter a valid email address").max(200),
  phone: line(30).regex(/^[\d\s\-().+]*$/, "Please enter a valid phone number").default(""),
  service: line(100).default(""),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
  website: z.string().default(""), // honeypot
  turnstileToken: z.string().min(1, "Please complete the security check"),
});

export type Lead = z.infer<typeof contactSchema>;

const utf8Base64 = (text: string) =>
  btoa(Array.from(new TextEncoder().encode(text), (b) => String.fromCharCode(b)).join(""));

export function buildMessage(lead: Lead, from: string, to: string): string {
  const body = [
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    ...(lead.phone ? [`Phone: ${lead.phone}`] : []),
    ...(lead.service ? [`Service: ${lead.service}`] : []),
    "",
    lead.message,
  ].join("\n");

  return [
    `Message-ID: <${crypto.randomUUID()}@${from.split("@")[1]}>`,
    `Date: ${new Date().toUTCString()}`,
    `From: Website <${from}>`,
    `To: ${to}`,
    `Reply-To: ${lead.email}`,
    `Subject: =?UTF-8?B?${utf8Base64(`New website lead: ${lead.name}`)}?=`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    utf8Base64(body).replace(/.{76}/g, "$&\r\n"),
  ].join("\r\n");
}

const reply = (status: number, message: string, errors?: Record<string, string>) =>
  Response.json({ success: status === 200, message, errors }, { status });

export async function handleContact(request: Request, env: Env, send: SendLead): Promise<Response> {
  if (request.method !== "POST") return reply(405, "Method not allowed");

  const body: unknown = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    return reply(400, "Please fix the errors below.", errors);
  }
  const lead = parsed.data;
  if (lead.website) return reply(200, "Thanks for reaching out!");

  const { TURNSTILE_SECRET_KEY: secret, CONTACT_FROM_EMAIL: from, CONTACT_TO_EMAIL: to } = env;
  if (!secret || !from || !to) return reply(503, "This form is not set up yet. Please call or email us.");

  const form = new FormData();
  form.set("secret", secret);
  form.set("response", lead.turnstileToken);
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) form.set("remoteip", ip);

  try {
    const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
    });
    const result = (await verify.json()) as { success?: boolean };
    if (!result.success) return reply(403, "Security check failed. Please try again.");
    await send(env, from, to, buildMessage(lead, from, to));
  } catch (error) {
    console.error("Contact form failed", error);
    return reply(500, "Your message was not sent. Please call or email us.");
  }
  return reply(200, "Thanks for reaching out!");
}
