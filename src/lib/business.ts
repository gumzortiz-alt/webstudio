import type { SiteConfig } from "../config/site.config";

export const isReal = (value: string) => value !== "" && !value.includes("[TO CONFIRM");

export const telHref = (phone: string) => (isReal(phone) ? `tel:${phone.replace(/[^\d+]/g, "")}` : "#contact");

export const fullAddress = ({ street, city, region, postalCode }: SiteConfig["address"]) =>
  `${street}, ${city}, ${region} ${postalCode}`;

export const mapHref = (address: SiteConfig["address"]) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress(address))}`;

/** LocalBusiness JSON-LD. Unconfirmed values are left out, never published. */
export function businessSchema(c: SiteConfig): string {
  const real = (value: string) => (isReal(value) ? value : undefined);
  const data = {
    "@context": "https://schema.org",
    "@type": c.businessType,
    name: real(c.businessName),
    description: real(c.description),
    url: c.url,
    telephone: real(c.contact.phone),
    email: real(c.contact.email),
    address: {
      "@type": "PostalAddress",
      streetAddress: real(c.address.street),
      addressLocality: real(c.address.city),
      addressRegion: real(c.address.region),
      postalCode: real(c.address.postalCode),
    },
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
