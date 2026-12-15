"use client";

import Link from "next/link";
import { ArrowRight, Fuel, Leaf, Wallet } from "lucide-react";
import SavingsDisclaimer from "@/components/Shared/SavingsDisclaimer";
import { CLAIMS, ROUTES } from "@/data/siteContent";
import {
  ASSET_PRODUCT,
  CURRENCY_SYMBOLS,
  EF,
  GREENDRIVE_CONSUMABLES,
  PRODUCT_NAME,
  SAVING_CAP_PCT,
  type ProductLine,
} from "./calculatorData";

// ─── Calculation (one engine for every layout) ──────────────────────────────
export type Estimate = {
  product: ProductLine;
  pct: number;
  annualQty: number;
  annualCost: number;
  saving: number;
  fuelSaved: number;
  co2AvoidedT: number;
  /** Yearly saving once every charge applies. Equals `saving` when there are none. */
  netSaving: number;
  consumables: Consumables | null;
};

/** Yearly running costs, for all vehicles. */
export type Consumables = {
  waterLitres: number;
  waterCost: number;
  /** Filter replacement, spread per year. */
  filterCost: number;
  simCost: number;
};

export type ConsumablesInput = {
  units: number;
  /** Engine running hours per year, per unit. */
  engineHours: number;
  waterPrice: number;
  /** Cost of one filter replacement, per unit. */
  filterCost: number;
  /** SIM / connectivity charge per year, per unit. */
  simCost: number;
};

/** Payback as worked out by the server, which alone knows the device price. */
export type Payback =
  | { status: "none" | "loading" | "long" }
  | { status: "ok"; months: number };

/**
 * Annual estimate at the product's saving figure. The percentage comes only
 * from SAVING_CAP_PCT, so no input can push a result above it.
 *
 * With `consumables`, `netSaving` is after DM water, filter and SIM: the yearly
 * figure from year 2, once water and filter are no longer under warranty.
 */
export function estimate(input: {
  asset: string;
  fuel: string;
  unit: string;
  annualQty: number;
  price: number;
  consumables?: ConsumablesInput;
}): Estimate | null {
  const product = ASSET_PRODUCT[input.asset];
  const factor = EF[input.fuel]?.[input.unit];
  if (!product || !factor) return null;
  if (!(input.annualQty > 0) || !(input.price >= 0)) return null;
  const pct = SAVING_CAP_PCT[product];
  const annualCost = input.annualQty * input.price;
  const fuelSaved = (input.annualQty * pct) / 100;
  const saving = (annualCost * pct) / 100;

  let consumables: Consumables | null = null;
  let netSaving = saving;
  const c = input.consumables;
  if (c) {
    const waterLitres = (c.units * c.engineHours) / GREENDRIVE_CONSUMABLES.hoursPerWaterLitre;
    const waterCost = waterLitres * c.waterPrice;
    const filterCost = (c.units * c.filterCost) / GREENDRIVE_CONSUMABLES.filterLifeYears;
    const simCost = c.units * c.simCost;
    consumables = { waterLitres, waterCost, filterCost, simCost };
    netSaving = saving - waterCost - filterCost - simCost;
  }

  return {
    product,
    pct,
    annualQty: input.annualQty,
    annualCost,
    saving,
    fuelSaved,
    co2AvoidedT: (fuelSaved * factor.co2) / 1000,
    netSaving,
    consumables,
  };
}

// ─── Formatting ─────────────────────────────────────────────────────────────
export const CURRENCIES = Object.keys(CURRENCY_SYMBOLS);

export function money(value: number, currency: string) {
  const locale = currency === "INR" ? "en-IN" : "en-US";
  return `${CURRENCY_SYMBOLS[currency] ?? ""}${Math.round(value).toLocaleString(locale)}`;
}

export function num(value: number, digits = 0) {
  return value.toLocaleString("en-US", { maximumFractionDigits: digits, minimumFractionDigits: digits });
}

export const ROI_LINE: Record<ProductLine, string> = {
  greendrive: `Payback: ${CLAIMS.greendrive.roi.toLowerCase()}.`,
  greenx: `${CLAIMS.greenx.roi}.`,
  greenedge: `${CLAIMS.greenedge.roi}.`,
};

export const EMISSIONS_LINE: Record<ProductLine, string> = {
  greendrive: `${CLAIMS.greendrive.pm} · ${CLAIMS.greendrive.nox}. ${CLAIMS.co2}`,
  greenx: `${CLAIMS.greenx.pm} · ${CLAIMS.greenx.nox}. ${CLAIMS.co2}`,
  greenedge: CLAIMS.greenedge.emissions,
};

export const PRODUCT_ROUTE: Record<ProductLine, string> = {
  greendrive: ROUTES.greendrive,
  greenx: ROUTES.greenx,
  greenedge: ROUTES.greenedge,
};

// ─── Shared UI ──────────────────────────────────────────────────────────────
export const fieldClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-[#1B6B3D] focus:ring-2 focus:ring-[#1B6B3D]/20";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between text-xs font-semibold uppercase tracking-wide text-gray-600">
        {label}
        {hint && <span className="font-medium normal-case tracking-normal text-gray-400">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

/** Amount box that spells out the currency and what the amount is per. */
export function MoneyField({
  label,
  currency,
  per,
  note,
  value,
  onChange,
}: {
  label: string;
  currency: string;
  per: string;
  note?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <Field label={label}>
        <span className="flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3 text-sm transition focus-within:border-[#1B6B3D] focus-within:ring-2 focus-within:ring-[#1B6B3D]/20">
          <span className="font-semibold text-gray-700">{(CURRENCY_SYMBOLS[currency] ?? currency).trim()}</span>
          <input
            type="number"
            min={0}
            step="any"
            inputMode="decimal"
            placeholder="0"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full min-w-0 bg-transparent py-2.5 text-gray-900 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <span className="shrink-0 text-xs text-gray-500">{per}</span>
        </span>
      </Field>
      {note && <p className="mt-1.5 text-xs text-gray-500">{note}</p>}
    </div>
  );
}

/** Slider with a number box, kept in sync. */
export function SliderField({
  label,
  unit,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="flex items-center gap-2">
          <input
            type="number"
            min={min}
            step={step}
            value={Number.isFinite(value) ? value : ""}
            onChange={(e) => onChange(Math.max(0, Number(e.target.value)))}
            aria-label={label}
            className="w-24 rounded-md border border-gray-300 px-2 py-1 text-right text-sm font-semibold text-gray-900 outline-none focus:border-[#1B6B3D]"
          />
          <span className="w-16 text-xs text-gray-500">{unit}</span>
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(max, Math.max(min, value || 0))}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${label} slider`}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-[#1B6B3D]"
      />
    </div>
  );
}

/** Today's fuel bill against the bill with the product fitted. */
export function CostBars({ est, currency }: { est: Estimate; currency: string }) {
  const after = est.annualCost - est.saving;
  const rows = [
    { label: "Today", value: est.annualCost, width: 100, tone: "bg-gray-400" },
    { label: `With ${PRODUCT_NAME[est.product]}`, value: after, width: 100 - est.pct, tone: "bg-[#1B6B3D]" },
  ];
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.label}>
          <div className="mb-1 flex justify-between text-xs text-gray-600">
            <span>{r.label}</span>
            <span className="font-semibold tabular-nums text-gray-900">{money(r.value, currency)} / year</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-gray-100">
            <div className={`h-full rounded-full transition-all duration-500 ${r.tone}`} style={{ width: `${r.width}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ResultCards({
  est,
  currency,
  unit,
}: {
  est: Estimate;
  currency: string;
  unit: string;
}) {
  const cards = [
    { icon: Wallet, label: "Fuel cost saved*", value: `Up to ${money(est.saving, currency)}`, sub: "per year" },
    { icon: Fuel, label: "Fuel saved*", value: `Up to ${num(est.fuelSaved)}`, sub: `${unit} per year` },
    {
      icon: Leaf,
      label: "CO₂ avoided*",
      value: `Up to ${num(est.co2AvoidedT, est.co2AvoidedT < 100 ? 1 : 0)}`,
      sub: "tonnes per year (estimate)",
    },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {cards.map(({ icon: Icon, label, value, sub }) => (
        <div key={label} className="rounded-xl border border-gray-200 bg-white p-4">
          <Icon className="mb-2 h-5 w-5 text-[#1B6B3D]" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</p>
          <p className="mt-1 text-xl font-bold tabular-nums text-gray-900">{value}</p>
          <p className="text-xs text-gray-500">{sub}</p>
        </div>
      ))}
    </div>
  );
}

/** Monthly saving in year 1 (water and filter under warranty) and from year 2. */
export function NetBreakdown({ est, currency }: { est: Estimate; currency: string }) {
  const c = est.consumables;
  if (!c) return null;
  const perMonth = (v: number) => money(v / 12, currency);
  const less = (v: number) => `− ${perMonth(v)}`;
  const rows = [
    { label: "Diesel savings", first: perMonth(est.saving), later: perMonth(est.saving) },
    { label: "SIM / connectivity", first: less(c.simCost), later: less(c.simCost) },
    { label: `DM water (${num(c.waterLitres / 12, 1)} litres)`, first: "Covered", later: less(c.waterCost) },
    { label: "Filter", first: "Covered", later: less(c.filterCost) },
  ];
  return (
    <div className="rounded-xl border border-gray-200 p-4 text-sm">
      <table className="w-full">
        <thead>
          <tr className="text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
            <th scope="col" className="pb-2 text-left">Per month</th>
            <th scope="col" className="pb-2 pl-3">Year 1</th>
            <th scope="col" className="pb-2 pl-3">From year 2</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="text-right tabular-nums text-gray-900">
              <th scope="row" className="py-1 text-left font-normal text-gray-600">{r.label}</th>
              <td className={`whitespace-nowrap py-1 pl-3 ${r.first === "Covered" ? "text-[#1B6B3D]" : ""}`}>{r.first}</td>
              <td className="whitespace-nowrap py-1 pl-3">{r.later}</td>
            </tr>
          ))}
          <tr className="border-t border-gray-200 text-right font-bold tabular-nums text-gray-900">
            <th scope="row" className="pt-2 text-left">Net saving*</th>
            <td className="whitespace-nowrap pl-3 pt-2">{perMonth(est.saving - c.simCost)}</td>
            <td className="whitespace-nowrap pl-3 pt-2">{perMonth(est.netSaving)}</td>
          </tr>
        </tbody>
      </table>
      <p className="mt-3 text-xs leading-relaxed text-gray-500">
        DM water and filter are covered under warranty for the first year. From year 2 onwards, they
        are chargeable to the customer at the rates prevailing at the time. The filter cost is spread over {GREENDRIVE_CONSUMABLES.filterLifeYears} years.
      </p>
    </div>
  );
}

function paybackLine(product: ProductLine, payback: Payback): string {
  if (payback.status === "loading") return "Working out your payback period…";
  if (payback.status === "long") return "Payback period: more than 5 years at these numbers.";
  if (payback.status === "ok")
    return `Payback period: about ${payback.months} month${payback.months === 1 ? "" : "s"}, after consumables and SIM charges.`;
  return ROI_LINE[product];
}

export function ResultFooter({ est, payback }: { est: Estimate; payback: Payback }) {
  const product = est.product;
  return (
    <div className="space-y-3">
      <div className="rounded-xl bg-[#1B6B3D]/5 p-4 text-sm leading-relaxed text-gray-700">
        <p className="font-semibold text-gray-900">{paybackLine(product, payback)}</p>
        <p className="mt-1">{EMISSIONS_LINE[product]}</p>
      </div>
      <SavingsDisclaimer />
      <p className="text-xs leading-relaxed text-gray-500">
        {est.consumables
          ? `Estimate at ${SAVING_CAP_PCT[product]}% diesel saving,`
          : `Estimate at the ${PRODUCT_NAME[product]} “up to” figure (${SAVING_CAP_PCT[product]}% fuel saving),`}{" "}
        from the numbers you enter and standard emission factors.
        {est.consumables &&
          ` Distilled water is counted at 1 litre per ${GREENDRIVE_CONSUMABLES.hoursPerWaterLitre} engine hours.`}
      </p>
      <div className="flex flex-wrap gap-3 pt-1">
        <Link
          href={ROUTES.contact}
          className="inline-flex items-center rounded-lg bg-[#1B6B3D] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#155730]"
        >
          Request a detailed assessment <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
        <Link
          href={PRODUCT_ROUTE[product]}
          className="inline-flex items-center rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-800 transition-colors hover:border-[#1B6B3D] hover:text-[#1B6B3D]"
        >
          About {PRODUCT_NAME[product]}
        </Link>
      </div>
    </div>
  );
}
