import { describe, expect, it } from "vitest";
import { siteConfig } from "../src/config/site.config";
import { businessSchema, telHref } from "../src/lib/business";

describe("business data", () => {
  it("never publishes placeholders in structured data", () => {
    expect(businessSchema(siteConfig)).not.toContain("TO CONFIRM");
  });
  it("cannot break out of the script tag", () => {
    expect(businessSchema({ ...siteConfig, businessName: "</script><b>" })).not.toContain("</script>");
  });
  it("builds a dialable phone link", () => {
    expect(telHref("(555) 010-2000")).toBe("tel:5550102000");
  });
});
