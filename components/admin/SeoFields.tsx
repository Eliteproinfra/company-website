"use client";

import { useState } from "react";
import { adminInputClass, Field } from "@/components/admin/FormField";
import type { PropertySeo } from "@/lib/data/propertySeo";
import { parseSeoTags } from "@/lib/seo-tags";

const FIELDS: {
  key: keyof PropertySeo;
  /** Posted name — read back by readPropertyInput in the properties actions. */
  name: string;
  label: string;
  rows: number;
  hint: string;
  /** Roughly where Google cuts the text off. */
  ideal?: number;
}[] = [
  {
    key: "title",
    name: "seoTitle",
    label: "Meta title",
    rows: 1,
    ideal: 60,
    hint: "The headline on Google, in the browser tab and in link previews. Blank uses the listing title.",
  },
  {
    key: "description",
    name: "seoDescription",
    label: "Meta description",
    rows: 3,
    ideal: 160,
    hint: "The text under the headline on Google. Blank uses the Description above.",
  },
  {
    key: "keywords",
    name: "seoKeywords",
    label: "Meta keywords",
    rows: 3,
    hint: "Separated by commas.",
  },
  {
    key: "ogDescription",
    name: "seoOgDescription",
    label: "Social description (og:description)",
    rows: 3,
    hint: "Shown when the link is shared on WhatsApp or Facebook. Blank uses the meta description.",
  },
  {
    key: "ogImageAlt",
    name: "seoOgImageAlt",
    label: "Social image alt text (og:image:alt)",
    rows: 1,
    hint: "Describes the first gallery image. Blank uses the listing title.",
  },
];

/** The five SEO inputs, plus a box that fills them from a pasted block of tags. */
export default function SeoFields({
  defaultValue,
  slug,
}: {
  defaultValue?: PropertySeo;
  slug?: string;
}) {
  const [values, setValues] = useState<PropertySeo>(defaultValue ?? {});
  const [pasted, setPasted] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  function fillFromTags() {
    const parsed = parseSeoTags(pasted);
    const filled = FIELDS.filter((field) => parsed.fields[field.key]);
    if (!filled.length) {
      setMessage({ ok: false, text: "No meta tags found in that text. Nothing was changed." });
      return;
    }
    if (slug && parsed.slug && parsed.slug !== slug) {
      setMessage({
        ok: false,
        text: `These tags are for /properties/${parsed.slug}, but this listing is /properties/${slug}. Nothing was changed.`,
      });
      return;
    }
    setValues((current) => ({ ...current, ...parsed.fields }));
    setPasted("");
    setMessage({
      ok: true,
      text: `Filled: ${filled.map((field) => field.label).join(", ")}. Check them, then save the property.`,
    });
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-4">
        <Field
          label="Paste meta tags (optional)"
          htmlFor="seoPaste"
          hint="Paste the whole block — <title>, <meta …>, <link …> — and the fields below are filled for you."
        >
          <textarea
            id="seoPaste"
            rows={4}
            value={pasted}
            onChange={(event) => setPasted(event.target.value)}
            placeholder={'<title>…</title>\n<meta name="description" content="…">'}
            className={`${adminInputClass} font-mono text-sm`}
          />
        </Field>
        <button
          type="button"
          onClick={fillFromTags}
          disabled={!pasted.trim()}
          className="mt-3 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-dark-black hover:bg-neutral-100 disabled:opacity-50"
        >
          Fill fields from tags
        </button>
        {message ? (
          <p
            role="status"
            className={`mt-3 text-sm font-semibold ${message.ok ? "text-green-700" : "text-red-700"}`}
          >
            {message.text}
          </p>
        ) : null}
      </div>

      {FIELDS.map((field) => {
        const value = values[field.key] ?? "";
        const props = {
          id: field.name,
          name: field.name,
          value,
          className: adminInputClass,
          onChange: (event: { target: { value: string } }) =>
            setValues((current) => ({ ...current, [field.key]: event.target.value })),
        };
        return (
          <Field
            key={field.key}
            label={field.label}
            htmlFor={field.name}
            hint={
              field.ideal
                ? `${field.hint} ${value.length} characters — aim for ${field.ideal} or fewer.`
                : field.hint
            }
          >
            {field.rows === 1 ? <input type="text" {...props} /> : <textarea rows={field.rows} {...props} />}
          </Field>
        );
      })}
    </div>
  );
}
