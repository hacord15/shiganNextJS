import type { IconName } from "@/components/ui/Icon";
import type { ImageKey } from "@/lib/images";

export type RetrofitContent = {
  title: string;
  learnMore: string;
  categories: {
    icon: IconName;
    title: string;
    subtitle: string;
    bullets: string[];
    href: string;
    image: ImageKey;
  }[];
  features: { icon: IconName; color: string; title: string; text?: string }[];
  calc: { text: string };
};

export async function getRetrofitContent(): Promise<RetrofitContent> {
  return {
    title: "Our Retrofitting Solutions",
    learnMore: "Learn More",
    categories: [
      // --- TOP ROW (3 Cards) ---
      {
        icon: "truck",
        title: "Automotive",
        subtitle: "Buses, trucks & prime movers",
        bullets: [
          "Retrofitment & Calibration",
          "City & Intercity Ops",
          "STU Deployment Expertise",
        ],
        href: "/retrofit-solutions/automobile",
        image: "retrofit.automotive",
      },
      {
        icon: "train",
        title: "Locomotive",
        subtitle: "CNG/LNG dual fuel systems",
        bullets: [
          "High-Pressure Fuel Systems",
          "Railway Compliance",
          "Pilot Injection Logic",
        ],
        href: "/retrofit-solutions/locomotive",
        image: "retrofit.locomotive",
      },
      {
        icon: "excavator", 
        title: "Off-Highway",
        subtitle: "Mining & construction equipment",
        bullets: [
          "High Torque Retention",
          "Extreme Condition Ready",
          "Mine-Site Support",
        ],
        href: "/retrofit-solutions/off-highway",
        image: "retrofit.offHighway",
      },
      
      // --- BOTTOM ROW (2 Cards) ---
      {
        icon: "ship",
        title: "Marine",
        subtitle: "Commercial & inland vessels",
        bullets: [
          "Marine-Grade Hardware",
          "Anti-Corrosion Design",
          "Port & Inland Ops",
        ],
        href: "/retrofit-solutions/marine",
        image: "retrofit.marine",
      },
      {
        icon: "generator", 
        title: "Gensets",
        subtitle: "Power generation & backup systems",
        bullets: [
          "Reliable, Fuel-Efficient Operation",
          "Low Emissions & Regulatory Compliant",
          "Continuous & Prime Power Support",
        ],
        href: "/retrofit-solutions/gensets",
        image: "retrofit.gensets",
      },
    ],
    features: [
      { icon: "gauge", color: "text-brand", title: "Engine Upgrades", text: "(BS-III to BS-IV)" },
      { icon: "monitor", color: "text-[#9b4de0]", title: "On-Board Diagnostics", text: "(OBD-II)" },
      { icon: "shield", color: "text-brand", title: "Emission Compliance", text: "(RTO / ICAT / ARAI)" },
      { icon: "wrench", color: "text-brand", title: "Installation & Testing" },
      { icon: "headset", color: "text-brand", title: "After-Sales Support" },
    ],
    calc: { text: "See what retrofitting could save your fleet — estimate fuel savings, emission reduction and ROI." },
  };
}