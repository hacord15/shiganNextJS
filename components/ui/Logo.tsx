import { site } from "@/config/site";
import Image from "next/image";
import AppLink from "./AppLink";

type LogoProps = {
  variant?: "header" | "footer";
  light?: boolean; // kept for backwards-compat
};

export default function Logo({ variant = "header", light = false }: LogoProps) {
  // Backwards-compat: <Logo light /> still maps to footer
  const v = light ? "footer" : variant;

  const src =
    v === "footer"
      ? "/images/logo/Shigan-tech-footer.png"
      : "/images/logo/Shigan-tech.jpeg";

  const wrapper =
    v === "footer"
      ? "mb-3.5 flex items-center"
      : "flex items-center";

  return (
    <AppLink href="/" className={wrapper}>
      <Image
        src={src}
        alt={site.name}
        width={227}
        height={67}
        className="h-auto w-[160px]"
      />
    </AppLink>
  );
}