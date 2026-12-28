import { siteConfig } from "../config/site.config";

export const GET = () => {
  const urls = ["/", "/privacy"].map((path) => `<url><loc>${new URL(path, siteConfig.url).href}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
