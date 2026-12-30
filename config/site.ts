import { ASSET_KEYS } from "@/lib/assets";

/** Global site settings — edit here, no component changes needed. */
export const site = {
  name: "Shigan TechSolutions",
  shortName: "Shigan",
  tagline: "TechSolutions",
  title: "Shigan TechSolutions – Cleaner fuel. Safer energy.",
  description:
    "Advanced retrofitting and fire protection solutions for a cleaner, safer and more sustainable future.",
  phone: "+91 99583 63647",
  phoneHref: "tel:+919958363647",
  /** WhatsApp number: country code + number, digits only (no +, spaces or dashes) */
  mapQuery:
    "Shigan TechSolutions,  Sector-8, Alier Road, Bhangrola, IMT Manesar, Gurgaon – 122050, Haryana, India",
  whatsapp: "919999999999",
  whatsappMessage:
    "Hi Shigan TechSolutions, I would like to know more about retrofitting and fire protection.",
  email: "contact@shigantechsolutions.com",
  address: "Corporate Office, Gurgaon, Haryana, India",
  legal: "© 2026 Shigan TechSolutions Pvt. Ltd.",
  privacyHref: "/privacy-policy",
  cookieHref: "/cookie-policy",
  socials: [
    { label: "in", href: "#", name: "LinkedIn" },
    { label: "f", href: "#", name: "Facebook" },
    { label: "▶", href: "#", name: "YouTube" },
    { label: "𝕏", href: "#", name: "X" },
  ],
  certs: ["ISO 9001", "ISO 14001", "ISO 45001"],
} as const;

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

/** Main navigation (desktop + mobile). Add a page/link here and it appears in the header. */
export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Retrofit",
    href: "/retrofit-solutions",
    children: [
      { label: "Automobile", href: "/retrofit-solutions/automobile" },
      { label: "Locomotive", href: "/retrofit-solutions/locomotive" },
      { label: "Marine", href: "/retrofit-solutions/marine" },
      { label: "Off-Highway", href: "/retrofit-solutions/off-highway" },
      { label: "Gensets", href: "/retrofit-solutions/gensets" },

      { label: "Technology", href: "/retrofit-solutions/technology" },
      { label: "Benefits", href: "/retrofit-solutions/benefits" },
      { label: "Compliance", href: "/retrofit-solutions/compliance" },
      { label: "Calculator", href: "/calculator" },
    ],
  },
  {
    label: "Fire Detection",
    href: "/fire-detection",
    children: [
      { label: "BESS", href: "/fire-safety#bess" },
      { label: "Generators", href: "/fire-safety#generators" },
      { label: "Data Centres", href: "/fire-safety#data-centres" },
    ],
  },

  { label: "About Us", href: "/about" },
  {
    label: "Media",
    href: "/media",
    children: [
      { label: "Image Gallery", href: "/image-gallery" },
      { label: "Product Gallery", href: "/product-gallery" },
      { label: "Downloads", href: "/downloads" },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

export type FooterLink = { label: string; href: string };
export const footerColumns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Solutions",
    links: [
     { label: "Automobile", href: "/retrofit-solutions/automobile" },
      { label: "Locomotive", href: "/retrofit-solutions/locomotive" },
      { label: "Marine", href: "/retrofit-solutions/marine" },
      { label: "Off-Highway", href: "/retrofit-solutions/off-highway" },
      { label: "Gensets", href: "/retrofit-solutions/gensets" },

      { label: "Fire Detection & Suppression", href: "/fire-safety" },
      { label: "BESS", href: "/fire-safety/bess" },
      { label: "Generators", href: "/fire-safety/generators" },
      { label: "Data Centres", href: "/fire-safety/data-centres" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Savings Calculator", href: "/calculator" },
      { label: "Contact Us", href: "/contact" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      "Brochures",
      "Technical Datasheets",
      "Case Studies",
      "Solution Videos",
      "Blogs & Insights",
      "FAQs",
    ].map((label) => ({ label, href: "#" })),
  },
];
export const legalLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Grievance Officer", href: "/privacy-policy#grievance-officer" },
];