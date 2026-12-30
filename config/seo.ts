import { site } from "@/config/site";
import type { ImageKey } from "@/lib/images";

export type PageSeo = {
  /** omit for home (uses site.title). The "– Shigan TechSolutions" suffix is added automatically. */
  title?: string;
  description: string;
  /** OG / Twitter share image — a key from lib/images/manifest.ts */
  og: ImageKey;
};

/**
 * SEO + share image for EVERY page, in one place.
 * New page → add one entry here, then in the page file:
 *   export const metadata = pageMetadata("/your-route");
 */
export const pages = {
  "/": { description: site.description, og: "og.home" },
  "/retrofit": {
    title: "Retrofitting",
    description: "CNG, LNG and dual-fuel retrofitting for trucks, buses, vessels and generators.",
    og: "og.retrofit",
  },
  "/retrofit-solutions": {
    title: "CNG/LNG Retrofit & Dual Fuel Solutions",
    description: "Convert existing diesel assets to cleaner, more cost-efficient and compliant CNG, LNG or dual-fuel systems.",
    og: "og.retrofit-solutions",
  },
  "/fire-safety": {
    title: "Fire Detection & Suppression",
    description: "Engineered fire detection and suppression for BESS, generators and data centres.",
    og: "og.fire-safety",
  },
  "/fire-detection": {
    title: "Fire Detection & Suppression Systems",
    description:
      "Specialised fire detection and suppression for battery energy storage (BESS), generators and data centres, designed to NFPA and IS standards.",
    og: "og.fire-detection",
  },
  "/calculator": {
    title: "Savings Calculator",
    description: "Estimate fuel savings, emission reduction and ROI with CNG / LNG / dual-fuel retrofitting.",
    og: "og.calculator",
  },
  "/about": {
    title: "About Us",
    description: "Shigan TechSolutions — retrofitting, fuel transformation and fire protection engineering.",
    og: "og.about",
  },
  /* ───────────────────── Legal pages ───────────────────── */
  "/privacy-policy": {
    title: "Privacy Policy",
    description:
      "How Shigan TechSolutions collects, uses and protects your personal data under the DPDP Act, 2023.",
    og: "og.about",
  },
  "/cookie-policy": {
    title: "Cookie Policy",
    description:
      "How Shigan TechSolutions uses cookies and similar technologies on this website.",
    og: "og.about",
  },
  "/terms-of-use": {
    title: "Terms of Use",
    description:
      "The terms governing access to and use of the Shigan TechSolutions website.",
    og: "og.about",
  },
    "/retrofitting/automobile": {
    title: "Mono-Fuel CNG Conversion for Cars, Taxis, LCVs & 3-Wheelers",
    description: "Convert your car, taxi, LCV or 3-wheeler to run on CNG alone — approved kits, RTO support and lower running costs.",
    og: "og.retrofit-solutions",
  },
  "/retrofitting/locomotive": {
    title: "Dual-Fuel Locomotive Retrofitting (Diesel + LNG/CNG)",
    description:
      "Retrofit locomotives to run dual-fuel on diesel and LNG or CNG — with instant diesel fallback, rail-grade safety systems and railway approval support.",
    og: "og.retrofit-solutions",   // existing key — no new image needed
  },
  "/contact": {
    title: "Contact",
    description: "Talk to Shigan TechSolutions about your fleet or facility.",
    og: "og.contact",
  },
  "/technology": {
  title: "MPFI, Closed-Loop Control, Engine Protection & OBD-II",
  description:
    "The control layer behind every retrofit: multi-point fuel injection, closed-loop air-fuel control, ECU-based overheating/over-speed protection and full OBD-II diagnostics.",
  og: "og.retrofit-solutions",
},
"/compliance": {
  title: "Compliance, Certifications & Partnerships",
  description:
    "ICAT certified across 200+ vehicle models, full BS-IV OBD-II compliance and a landmark Indian Railways locomotive conversion partnership — validation you can adopt fleet-wide.",
  og: "og.retrofit-solutions",   // or reuse "og.about" / "og.retrofit-solutions"
},
"/benefits": {
  title: "Strategic Benefits & OpEx Optimization",
  description: "Discover how Shigan's green fuel retrofits deliver 25-35% lower operating costs, 10% better fuel efficiency, and rapid CapEx payback.",
  og: "og.retrofit-solutions", // or add an "og.benefits" key
},
"/retrofit-solutions/gensets": {
  title: "Mono-Fuel & Dual-Fuel Genset Retrofitting",
  description:
    "Retrofit standby and prime-power generators to run on CNG or LNG — with diesel fallback, lower emissions, quieter operation and full compliance support.",
  og: "og.retrofit-solutions",
},
"/retrofit-solutions/off-highway": {
  title: "Dual-Fuel Retrofitting for Off-Highway Equipment",
  description:
    "Convert dumpers, excavators, loaders and cranes to dual-fuel CNG/LNG — retaining full power, diesel fallback and ruggedised safety for harsh sites.",
  og: "og.retrofit-solutions",
  
},
"/retrofit-solutions/marine": {
  title: "Marine Retrofit: Dual-Fuel & Mono-Fuel LNG/CNG",
  description:
    "Retrofit commercial and inland vessels to run on LNG or CNG — class-approved safety, on-deck storage, dual-fuel fallback and sea-trial validation.",
  og: "og.retrofit-solutions",
  
},
} satisfies Record<string, PageSeo>;

export type PagePath = keyof typeof pages;