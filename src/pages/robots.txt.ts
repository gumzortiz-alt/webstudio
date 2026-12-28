import { siteConfig } from "../config/site.config";

export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", siteConfig.url).href}\n`);
