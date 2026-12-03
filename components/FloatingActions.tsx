"use client";

import { useState } from "react";
import Icon, { type IconName } from "@/components/ui/Icon";
import { site } from "@/config/site";
import CalculatorModal from "@/modules/calculator/CalculatorModal";

const base =
  "group flex h-14 items-center overflow-hidden rounded-full text-white shadow-[0_10px_26px_rgba(15,23,42,.28)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:outline-none";
const label =
  "max-w-0 overflow-hidden pl-0 text-[14px] font-bold whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-[180px] group-hover:pl-5 group-hover:opacity-100 group-focus-visible:max-w-[180px] group-focus-visible:pl-5 group-focus-visible:opacity-100 max-[900px]:hidden";
const iconBox = "grid size-14 flex-none place-items-center text-[28px]";

function Inner({ icon, text }: { icon: IconName; text: string }) {
  return (
    <>
      <span className={label}>{text}</span>
      <span className={iconBox}>
        <Icon name={icon} />
      </span>
    </>
  );
}

/**
 * Floating action buttons (bottom-right, on every page):
 *  • WhatsApp chat (number/message in config/site.ts)
 *  • Calculator — opens the savings calculator popup
 */
export default function FloatingActions() {
  const [calcOpen, setCalcOpen] = useState(false);
  const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;

  return (
    <>
      <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3 max-[520px]:right-4 max-[520px]:bottom-4">
        <button type="button" className={`${base} bg-brand hover:bg-brand-d`} aria-label="Open savings calculator" onClick={() => setCalcOpen(true)}>
          <Inner icon="calc" text="Calculate Benefits" />
        </button>
        <a href={waHref} target="_blank" rel="noopener noreferrer" className={`${base} bg-[#25d366] hover:bg-[#1ebe5a]`} aria-label="Chat with us on WhatsApp">
          <Inner icon="whatsapp" text="Chat on WhatsApp" />
        </a>
      </div>
      <CalculatorModal open={calcOpen} onClose={() => setCalcOpen(false)} />
    </>
  );
}