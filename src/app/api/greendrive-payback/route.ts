import { NextRequest, NextResponse } from "next/server";
import { GREENDRIVE_CONSUMABLES, GREENDRIVE_SHEET } from "@/app/resources/calculators/calculatorData";

// Device prices are confidential and this repository is public, so they are set
// only in the server environment. Never return a price, or an unrounded payback,
// from this route.
const PRICE_ENV: Record<string, string> = {
  Truck: "GREENDRIVE_PRICE_TRAILER_INR",
  Earthmover: "GREENDRIVE_PRICE_LOADALL_INR",
  Truck12MT: "GREENDRIVE_PRICE_12MT_INR",
};

const WARRANTY_MONTHS = GREENDRIVE_CONSUMABLES.warrantyYears * 12;
const MAX_MONTHS = 60;

const FIELDS = ["litresPerMonth", "hoursPerMonth", "fuelPrice", "waterPrice", "filterCost", "simCost"] as const;

/** Payback for one vehicle, in INR. Responds { months }, { long: true } or { unavailable: true }. */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const v = {} as Record<(typeof FIELDS)[number], number>;
  for (const key of FIELDS) {
    const n = body?.[key];
    if (typeof n !== "number" || !Number.isFinite(n) || n < 0) {
      return NextResponse.json({ error: `Invalid ${key}` }, { status: 400 });
    }
    v[key] = n;
  }
  const envName = typeof body.asset === "string" && Object.hasOwn(PRICE_ENV, body.asset) ? PRICE_ENV[body.asset] : null;
  if (!envName) return NextResponse.json({ error: "Invalid asset" }, { status: 400 });

  const price = Number(process.env[envName]);
  if (!(price > 0)) {
    console.error(`${envName} is not configured`);
    return NextResponse.json({ unavailable: true });
  }

  const dieselSaving = (v.litresPerMonth * v.fuelPrice * GREENDRIVE_SHEET.savingPct) / 100;
  const water = (v.hoursPerMonth / GREENDRIVE_CONSUMABLES.hoursPerWaterLitre) * v.waterPrice;
  // Water and filter are covered under warranty at first, then charged.
  const underWarranty = dieselSaving - v.simCost / 12;
  const afterWarranty = underWarranty - water;

  let months = underWarranty > 0 ? price / underWarranty : Infinity;
  if (months > WARRANTY_MONTHS) {
    const remaining = price + v.filterCost - WARRANTY_MONTHS * underWarranty;
    months = afterWarranty > 0 ? WARRANTY_MONTHS + remaining / afterWarranty : Infinity;
  }
  if (months > MAX_MONTHS) return NextResponse.json({ long: true });
  return NextResponse.json({ months: Math.max(1, Math.round(months)) });
}
