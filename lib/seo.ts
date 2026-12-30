import type { Metadata } from "next";
import { pages, type PagePath, type PageSeo } from "@/config/seo";
import { site } from "@/config/site";
import { getImage } from "@/lib/images";

export function pageMetadata(path: PagePath, override: Partial<PageSeo> = {}): Metadata {
  const base = pages[path];

  if (!base) {
    throw new Error(
      `[seo] No entry in pages["${path}"]. Add it to config/seo.ts. ` +
        `Available keys: ${Object.keys(pages).join(", ")}`
    );
  }

  const cfg: PageSeo = { ...base, ...override };
  const img = getImage(cfg.og);

  if (!img) {
    throw new Error(
      `[seo] Unknown OG image key "${cfg.og}" for path "${path}". ` +
        `Add it to IMAGES in lib/images/manifest.ts.`
    );
  }

  const fullTitle = cfg.title ? `${cfg.title} – ${site.name}` : site.title;

  return {
    ...(cfg.title ? { title: cfg.title } : {}),
    description: cfg.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: fullTitle,
      description: cfg.description,
      url: path,
      images: [{ url: img.src, width: 1200, height: 630, alt: img.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: cfg.description,
      images: [img.src],
    },
  };
}