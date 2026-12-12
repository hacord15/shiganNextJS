// import type { IconName } from "@/components/ui/Icon";
// import { getImageSrc } from "@/lib/images";

// export type HeroContent = {
//   eyebrow: string;
//   titleAccent: string;
//   titleRest: string;
//   text: string;
//   poster: string;
//   videos: { src: string; type: string }[];
//   chips: { icon: IconName; value: string; label: string }[];
//   primary: { label: string; href: string };
//   secondary: { label: string; href: string };
// };

// /** Swap this body for a CMS / API call — the component stays the same. */
// export async function getHeroContent(): Promise<HeroContent> {
//   return {
//     eyebrow: "Engineering solutions for cleaner mobility & safer facilities",
//     titleAccent: "Cleaner fuel.",
//     titleRest: "Safer energy.",
//     text: "Advanced retrofitting and fire protection solutions for a cleaner, safer and more sustainable future.",
//     poster: getImageSrc("hero.poster"),
//     videos: [
//       { src: "/videos/hero.webm", type: "video/webm" },
//       { src: "/videos/hero.mp4", type: "video/mp4" },
//     ],
//     chips: [
//       { icon: "truck", value: "1,000+", label: "Retrofits completed" },
//       { icon: "shield", value: "ISO & PESO", label: "Industry compliant" },
//     ],
//     primary: { label: "Explore Our Solutions", href: "/retrofit" },
//     secondary: { label: "Watch Overview", href: "#" },
//   };
// }


import type { IconName } from "@/components/ui/Icon";
import type { ImageKey } from "@/lib/images";

export type HeroSlide = {
  titleAccent: string;
  titleRest: string;
  text: string;
  image: ImageKey;
};

export type HeroContent = {
  eyebrow: string;
  slides: HeroSlide[];
  chips: { icon: IconName; value: string; label: string }[];
  primary: { label: string; href: string };
  videoButton: string;
  video: { id: string; start: number; title: string };
};

export async function getHeroContent(): Promise<HeroContent> {
  return {
    eyebrow: "Engineering solutions for cleaner mobility & safer facilities",
    
    // 🚨 YAHAN APNE SLIDES ADD KAREIN 🚨
    slides: [
      {
        titleAccent: "Retrofitting.",
        titleRest: "Fleets & Logistics.",
        text: "Advanced CNG/LNG retrofitting for trucks, buses, and heavy commercial vehicles.",
        image: "retrofit.trucks",
      },
      {
        titleAccent: "Fire Protection.",
        titleRest: "Safer Facilities.",
        text: "Engineered fire detection and suppression for BESS, generators, and data centres.",
        image: "fire.extinguishers",
      },
      {
        titleAccent: "Cleaner Fuel.",
        titleRest: "Safer Energy.",
        text: "Advanced retrofitting and fire protection solutions for a cleaner, safer future.",
        image: "hero.poster",
      },
    ],
    
    chips: [
      { icon: "truck", value: "1,000+", label: "Retrofits completed" },
      { icon: "shield", value: "ISO & PESO", label: "Industry compliant" },
    ],
    primary: { label: "Explore Our Solutions", href: "/retrofit" },
    videoButton: "Watch Overview",
    video: { id: "hNUa5Vm56SA", start: 2, title: "Shigan TechSolutions overview video" },
  };
}
