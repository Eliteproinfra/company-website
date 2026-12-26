import type { PropertySeo } from "@/lib/data/propertySeo";

export type ParsedSeoTags = {
  /** Only the fields the pasted block actually contained. */
  fields: Partial<PropertySeo>;
  /** Listing slug from the canonical link, to catch a block pasted into the wrong listing. */
  slug?: string;
};

const ENTITIES: Record<string, string> = {
  amp: "&",
  quot: '"',
  apos: "'",
  "#39": "'",
  lt: "<",
  gt: ">",
  nbsp: " ",
};

function clean(value: string): string {
  return value
    .replace(/&(amp|quot|apos|#39|lt|gt|nbsp);/gi, (_, name: string) => ENTITIES[name.toLowerCase()])
    .replace(/\s+/g, " ")
    .trim();
}

function attributes(tag: string): Record<string, string> {
  const found: Record<string, string> = {};
  for (const match of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    found[match[1].toLowerCase()] = match[2] ?? match[3] ?? "";
  }
  return found;
}

/**
 * Reads the block of <title>/<meta>/<link> tags an SEO tool hands out into the
 * admin's SEO fields. Tags the page writes for itself (robots, author, og:url…)
 * are ignored. The result only ever fills text inputs, never HTML.
 */
export function parseSeoTags(html: string): ParsedSeoTags {
  const fields: Partial<PropertySeo> = {};
  let slug: string | undefined;

  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  if (title && clean(title[1])) fields.title = clean(title[1]);

  // Quoted values are matched whole, so a ">" inside one does not end the tag.
  for (const [tag, name] of html.matchAll(/<(meta|link)\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi)) {
    const attrs = attributes(tag);

    if (name.toLowerCase() === "link") {
      if (attrs.rel?.toLowerCase() === "canonical") {
        slug = /\/properties\/([^/?#]+)/.exec(attrs.href ?? "")?.[1];
      }
      continue;
    }

    const content = clean(attrs.content ?? "");
    if (!content) continue;
    switch ((attrs.name ?? attrs.property ?? "").toLowerCase()) {
      case "description":
        fields.description = content;
        break;
      case "keywords":
        fields.keywords = content;
        break;
      case "og:title":
        // The page prints one title for both; this only fills in for a missing <title>.
        fields.title ??= content;
        break;
      case "og:description":
        fields.ogDescription = content;
        break;
      case "og:image:alt":
        fields.ogImageAlt = content;
        break;
    }
  }

  return { fields, slug };
}
