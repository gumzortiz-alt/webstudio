/**
 * EVERYTHING for a client site is edited in this one file.
 * Never invent facts. Leave [TO CONFIRM] until the business confirms it,
 * then run `npm run check:launch`.
 */
export interface SiteConfig {
  url: string;
  /** Keeps demos out of Google. Set to false only when the real client site launches. */
  noindex: boolean;
  businessName: string;
  tagline: string;
  description: string;
  contact: { phone: string; email: string; hours: string };
  address: { street: string; city: string; region: string; postalCode: string };
  hero: { headline: string; subheadline: string };
  services: { title: string; description: string }[];
  /** Short true facts only, e.g. "Licensed & insured". Empty hides the section. */
  highlights: string[];
  /** Real reviews only, copied word for word. Empty hides the section. */
  testimonials: { quote: string; name: string }[];
  /** Put photos in public/images/. Empty hides the section. */
  gallery: { image: string; alt: string }[];
  about: string;
  /** Leave the key empty until email is set up (see README.md). */
  turnstileSiteKey: string;
  /** schema.org type, e.g. "Plumber", "HairSalon", "Restaurant". */
  businessType: string;
}

export const siteConfig: SiteConfig = {
  url: "https://webstudio.gumzortiz.workers.dev",
  noindex: true,
  businessName: "[TO CONFIRM: Business Name]",
  tagline: "[TO CONFIRM: service] in [TO CONFIRM: city]",
  description: "[TO CONFIRM: one sentence with the business name, main service and city]",
  contact: {
    phone: "[TO CONFIRM: phone]",
    email: "[TO CONFIRM: email]",
    hours: "[TO CONFIRM: hours]",
  },
  address: {
    street: "[TO CONFIRM: street]",
    city: "[TO CONFIRM: city]",
    region: "[TO CONFIRM: state]",
    postalCode: "[TO CONFIRM: ZIP]",
  },
  hero: {
    headline: "[TO CONFIRM: Business Name]",
    subheadline: "[TO CONFIRM: one-line description of what you do and where]",
  },
  services: [
    { title: "[TO CONFIRM: service 1]", description: "[TO CONFIRM: what it includes]" },
    { title: "[TO CONFIRM: service 2]", description: "[TO CONFIRM: what it includes]" },
    { title: "[TO CONFIRM: service 3]", description: "[TO CONFIRM: what it includes]" },
  ],
  highlights: [],
  testimonials: [],
  gallery: [],
  about: "[TO CONFIRM: two or three sentences about the business]",
  turnstileSiteKey: "",
  businessType: "LocalBusiness",
};
