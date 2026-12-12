"use client";

import { useState } from "react";
import AppLink from "@/components/ui/AppLink";
import Icon from "@/components/ui/Icon";

type Fuel = "Petrol" | "Diesel";

/** Illustrative starting values — users edit them to match their vehicle. */
const DEFAULTS: Record<Fuel, { price: string; mileage: string }> = {
  Petrol: { price: "100", mileage: "15" },
  Diesel: { price: "90", mileage: "18" },
};

const num = (s: string) => parseFloat(s) || 0;
const inr = (v: number) => "₹ " + Math.round(v).toLocaleString("en-IN");

const lbl = "mb-[7px] block text-[13px] font-bold text-navy";
const box =
  "transition-quick flex h-[50px] items-center gap-2 rounded-[10px] border-[1.5px] border-[#dde1ea] bg-white px-3.5 focus-within:border-brand focus-within:shadow-[0_0_0_3px_rgba(225,6,28,.12)]";
const ctl = "h-full min-w-0 flex-1 appearance-none border-0 bg-transparent text-[15px] font-medium text-ink outline-none";

function Num({ id, label, value, onChange, unit, step = "1" }: { id: string; label: string; value: string; onChange: (v: string) => void; unit: string; step?: string }) {
  return (
    <div>
      <label htmlFor={id} className={lbl}>
        {label}
      </label>
      <div className={box}>
        <input id={id} className={ctl} type="number" min="0" step={step} inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} />
        <span className="text-[13px] text-muted">{unit}</span>
      </div>
    </div>
  );
}

/** Mono-fuel CNG savings estimator for cars, taxis, LCVs and 3-wheelers. Updates live. */
export default function SavingsCalculator() {
  const [fuel, setFuel] = useState<Fuel>("Petrol");
  const [km, setKm] = useState("2000");
  const [price, setPrice] = useState(DEFAULTS.Petrol.price);
  const [mileage, setMileage] = useState(DEFAULTS.Petrol.mileage);
  const [cngPrice, setCngPrice] = useState("75");
  const [cngMileage, setCngMileage] = useState("22");

  const d = num(km), p = num(price), m = num(mileage), cp = num(cngPrice), cm = num(cngMileage);
  const valid = d > 0 && p > 0 && m > 0 && cp > 0 && cm > 0;
  const now = valid ? (d / m) * p : 0;
  const cng = valid ? (d / cm) * cp : 0;
  const save = now - cng;
  const pct = valid && now > 0 ? (save / now) * 100 : 0;

  const onFuel = (f: Fuel) => {
    setFuel(f);
    setPrice(DEFAULTS[f].price);
    setMileage(DEFAULTS[f].mileage);
  };

  return (
    <div className="grid grid-cols-[1.15fr_1fr] items-stretch gap-6 max-[900px]:grid-cols-1">
      {/* inputs */}
      <div>
        <div className="grid grid-cols-2 gap-x-[18px] gap-y-4 max-[520px]:grid-cols-1">
          <div>
            <label htmlFor="sc-fuel" className={lbl}>
              Current fuel
            </label>
            <div className={box}>
              <select id="sc-fuel" className={`${ctl} cursor-pointer`} value={fuel} onChange={(e) => onFuel(e.target.value as Fuel)}>
                <option>Petrol</option>
                <option>Diesel</option>
              </select>
              <Icon name="chev" className="pointer-events-none text-[16px] text-navy" />
            </div>
          </div>
          <Num id="sc-km" label="Distance per month" value={km} onChange={setKm} unit="km" step="100" />
          <Num id="sc-price" label={`${fuel} price`} value={price} onChange={setPrice} unit="₹/litre" step="0.5" />
          <Num id="sc-mileage" label={`Mileage on ${fuel.toLowerCase()}`} value={mileage} onChange={setMileage} unit="km/l" step="0.5" />
          <Num id="sc-cng-price" label="CNG price" value={cngPrice} onChange={setCngPrice} unit="₹/kg" step="0.5" />
          <Num id="sc-cng-mileage" label="Mileage on CNG" value={cngMileage} onChange={setCngMileage} unit="km/kg" step="0.5" />
        </div>
        <p className="mt-4 text-[12px] leading-[1.5] text-muted">
          Starting values are illustrative — enter your own prices and mileage. CNG mileage varies by vehicle and driving.
        </p>
      </div>

      {/* results */}
      <div aria-live="polite" className="rounded-[18px] border border-[#f9dcdc] bg-[linear-gradient(#fdeeee,#fdf3f3)] p-6">
        <h3 className="mb-4 flex items-center gap-2.5 text-[18px] font-extrabold">
          <Icon name="chart" className="text-[26px] text-brand" /> Estimated savings
        </h3>
        <div className="grid gap-3">
          <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
            <span className="text-[13px] font-medium text-navy">Monthly fuel cost now</span>
            <b className="text-[18px] text-navy">{valid ? inr(now) : "–"}</b>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
            <span className="text-[13px] font-medium text-navy">Monthly cost on CNG</span>
            <b className="text-[18px] text-navy">{valid ? inr(cng) : "–"}</b>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-xl bg-leaf-soft px-4 py-4">
            <div>
              <span className="block text-[12.5px] font-medium text-navy">Monthly savings</span>
              <b className="text-[26px] leading-[1.15] font-extrabold text-leaf">{valid ? inr(save) : "–"}</b>
            </div>
            {valid && save > 0 && <span className="rounded-[10px] bg-white px-3 py-1.5 text-[15px] font-extrabold text-leaf">↓ {pct.toFixed(0)}%</span>}
          </div>
          <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
            <span className="text-[13px] font-medium text-navy">Yearly savings</span>
            <b className="text-[20px] font-extrabold text-leaf">{valid ? inr(save * 12) : "–"}</b>
          </div>
        </div>
        {valid && (
          <p className="mt-3 text-[12px] text-muted">
            Cost per km: ₹{(p / m).toFixed(2)} now → ₹{(cp / cm).toFixed(2)} on CNG (approx.)
          </p>
        )}
        {valid && save <= 0 && <p className="mt-2 text-[12.5px] font-semibold text-brand">At these prices CNG doesn&apos;t save money — check your inputs.</p>}
        <AppLink href="/calculator" className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand hover:gap-2.5">
          Open the full calculator <Icon name="arrow" />
        </AppLink>
      </div>
    </div>
  );
}