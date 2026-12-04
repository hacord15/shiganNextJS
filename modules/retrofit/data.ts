import type { IconName } from "@/components/ui/Icon";
import type { ImageKey } from "@/lib/images";

export type RetrofitContent = {
  title: string;
  learnMore: string;
  /** one card each; `image` is a single illustration (keys from lib/images/manifest.ts) */
  mono: { icon: IconName; title: string; text: string; href: string; image: ImageKey };
  dual: { icon: IconName; title: string; text: string; href: string; image: ImageKey };
  features: { icon: IconName; color: string; title: string; text?: string }[];
  calc: { text: string };
};

export async function getRetrofitContent(): Promise<RetrofitContent> {
  return {
    title: "Our Retrofitting Solutions",
    learnMore: "Learn More",
    mono: {
      icon: "leaf",
      title: "Mono-Fuel Solution",
      text: "Run on a single clean fuel for a simpler, cleaner and cost-efficient operation.",
      href: "/retrofit-solutions",
      image: "retrofit.mono",
    },
    dual: {
      icon: "fuel",
      title: "Dual-Fuel Solution",
      text: "Operate on a combination of Diesel with CNG or LNG for greater flexibility, performance and higher operational reliability.",
      image: "retrofit.dual",
      href: "/retrofit-solutions",
      
    },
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