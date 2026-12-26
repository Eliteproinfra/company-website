import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { propertySeo, resolvePropertySeo } from "@/lib/data/propertySeo";
import { parseSeoTags } from "@/lib/seo-tags";

describe("parseSeoTags", () => {
  it("reads a full pasted block and ignores the tags the page writes itself", () => {
    const { fields, slug } = parseSeoTags(`
      https://eliteproinfra.com/properties/godrej-vrikshya
      <title>Godrej Vrikshya Gurgaon | Luxury 3 & 4 BHK</title>
      <meta name="description" content="Buyer's guide to 3 &amp; 4 BHK homes. ">
      <meta name="keywords" content="one, two">
      <meta name="robots" content="noindex">
      <link rel="canonical" href="https://eliteproinfra.com/properties/godrej-vrikshya">
      <meta property="og:title" content="Other title">
      <meta property="og:description" content="Social > text">
      <meta property="og:image:alt" content="Alt text" />`);
    assert.deepEqual(fields, {
      title: "Godrej Vrikshya Gurgaon | Luxury 3 & 4 BHK",
      description: "Buyer's guide to 3 & 4 BHK homes.",
      keywords: "one, two",
      ogDescription: "Social > text",
      ogImageAlt: "Alt text",
    });
    assert.equal(slug, "godrej-vrikshya");
  });

  it("accepts single quotes and content-first attributes", () => {
    assert.deepEqual(parseSeoTags("<meta content='Hi' name='description'>").fields, {
      description: "Hi",
    });
  });

  it("returns no fields for text without tags", () => {
    assert.deepEqual(parseSeoTags("just words").fields, {});
  });
});

describe("resolvePropertySeo", () => {
  const slug = "dlf-the-grove";

  it("uses the built-in entry until the listing has been saved with SEO", () => {
    assert.equal(resolvePropertySeo(slug, null), propertySeo[slug]);
    assert.equal(resolvePropertySeo("unknown", null), undefined);
  });

  it("prefers what the admin saved", () => {
    assert.deepEqual(resolvePropertySeo(slug, { title: "Mine", keywords: "" }), { title: "Mine" });
  });

  it("treats fields the admin cleared as cleared, not as a return to the built-in entry", () => {
    assert.equal(resolvePropertySeo(slug, { title: "", description: "" }), undefined);
  });
});
