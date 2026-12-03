import type { IconName } from "@/components/ui/Icon";
import type { ImageKey } from "@/lib/images";

export type PerformanceContent = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  text: string;
  /** engine photo — key from lib/images/manifest.ts */
  image: ImageKey;
  stats: { icon: IconName; label: string; value: string }[];
  /** footnote for the asterisk on the stats */
  note: string;
  features: { icon: IconName; label: [string, string] }[];
};

/** Swap this body for a CMS / API call — the component stays the same. */
export async function getPerformanceContent(): Promise<PerformanceContent> {
  return {
    eyebrow: "Performance Range",
    titleLead: "Load Capacity and",
    titleAccent: "Power",
    text: "Engine retrofit solutions designed to deliver the right load capacity and power for diverse applications.",
    image: "performance.engine",
    stats: [
      { icon: "weight", label: "Load Capacity", value: "Up to 60 Ton*" },
      { icon: "bolt", label: "Power Range", value: "100 – 560 HP" },
    ],
    note: "* Actual capacity and power depend on the vehicle, engine and configuration.",
    features: [
      { icon: "gauge", label: ["High Torque", "Performance"] },
      { icon: "chart", label: ["Optimized", "Load Handling"] },
      { icon: "leaf", label: ["Fuel Efficient", "& Low Emissions"] },
      { icon: "shield", label: ["Reliable for", "Heavy-Duty Operations"] },
    ],
  };
}