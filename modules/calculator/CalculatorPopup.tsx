"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import type { AssetKey } from "@/lib/assets";
import CalculatorModal from "./CalculatorModal";

/**
 * Button that opens the savings calculator in a popup.
 * `asset` pre-selects the Asset Type. (Same popup the floating button uses.)
 */
export default function CalculatorPopup({ asset, children }: { asset?: AssetKey; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" variant="lineRed" onClick={() => setOpen(true)}>
        {children}
      </Button>
      <CalculatorModal open={open} onClose={() => setOpen(false)} asset={asset} />
    </>
  );
}