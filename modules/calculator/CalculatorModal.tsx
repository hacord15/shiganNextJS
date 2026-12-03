"use client";

import { useEffect, useId, useRef } from "react";
import Icon from "@/components/ui/Icon";
import type { AssetKey } from "@/lib/assets";
import Calculator from "./Calculator";

/**
 * Controlled calculator popup. Render it anywhere; open it with your own state.
 * Closes with X, Esc, or a click on the backdrop; locks page scroll while open.
 */
export default function CalculatorModal({ open, onClose, asset = "Trucks" }: { open: boolean; onClose: () => void; asset?: AssetKey }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const lastFocus = document.activeElement as HTMLElement | null;
    document.body.classList.add("lock");
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("lock");
      lastFocus?.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="animate-fade fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[rgba(40,44,56,.55)] p-5 backdrop-blur-[8px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="animate-pop relative m-auto w-full max-w-[1120px] rounded-2xl bg-white px-7 pt-[26px] pb-7 shadow-[0_30px_80px_rgba(0,0,0,.35)]">
        <button
          ref={closeBtn}
          type="button"
          className="absolute top-5 right-[22px] grid size-9 place-items-center rounded-full text-[26px] text-navy hover:bg-[#f0f1f5]"
          aria-label="Close"
          onClick={onClose}
        >
          <Icon name="x" />
        </button>
        <div className="mb-[22px] flex items-center gap-[18px] pr-10">
          <div className="grid size-16 flex-none place-items-center rounded-[14px] bg-brand-soft text-[36px] text-brand">
            <Icon name="calc" />
          </div>
          <div>
            <h3 id={titleId} className="text-[32px] font-extrabold">
              Calculate Benefits
            </h3>
            <p className="mt-1 text-[14.5px] text-muted">Estimate your fuel savings, emission reduction and ROI with retrofitting.</p>
          </div>
        </div>
        <Calculator initialAsset={asset} />
      </div>
    </div>
  );
}