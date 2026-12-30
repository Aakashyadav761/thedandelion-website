/**
 * Live rates from Bolt (the booking engine behind booking.thedandelion.in).
 *
 * WHY THIS EXISTS
 * Rates are dynamic: Bolt is LIVE SYNC'd to the channel manager, so prices move
 * with demand and every OTA follows. Rates stored in Sanity cannot track that and
 * go stale — during peak the website was advertising well under the real rate,
 * which confuses guests at the point of booking. Bolt is the single source of
 * price truth; this module reads it.
 *
 * ⚠️ UNDOCUMENTED ENDPOINT
 * This is the internal API the Bolt booking page calls. It is public (no auth,
 * verified), but it is NOT a documented, supported API and Bolt could change it
 * without notice. Every failure path therefore degrades to "no price" rather
 * than to a stale one — showing nothing is recoverable, showing a wrong price is
 * not. Bolt's team has been asked whether a supported API exists; if they
 * provide one, switch to it here and nothing else needs to change.
 */

const BOLT_PROPERTY = "the-dandelion-colonels-jungle-resort";

export const BOLT_BASE_URL = "https://booking.thedandelion.in";
export const BOLT_BOOK_URL = BOLT_BASE_URL;
export const BOLT_ROOMS_URL = `${BOLT_BASE_URL}/rooms`;

const PRICING_URL = `${BOLT_BASE_URL}/api/engine/property/${BOLT_PROPERTY}/pricing`;

/** How long a fetched price may be served before it is refreshed, in seconds. */
const REVALIDATE_SECONDS = 900; // 15 minutes

/** Give up rather than hold the page open if Bolt is slow. */
const TIMEOUT_MS = 4000;

export interface BoltRate {
  /** Bolt's own room name, e.g. "Hut", "Cottage". */
  name: string;
  /** Lowest current nightly rate, in INR. */
  price: number;
  isAvailable: boolean;
  unitsAvailable: number;
}

/** Bolt's pricing payload — only the fields actually relied on. */
interface BoltPricingOption {
  name?: unknown;
  display_price?: unknown;
  is_available?: unknown;
  total_available?: unknown;
}

interface BoltPricingResponse {
  options?: unknown;
}

/**
 * Normalises a room-type name so Sanity's plural unitType ("Cottages") matches
 * Bolt's singular room name ("Cottage").
 */
export function normaliseUnitName(name: string): string {
  return name.trim().toLowerCase().replace(/s$/, "");
}

function parseOption(raw: unknown): BoltRate | null {
  if (typeof raw !== "object" || raw === null) return null;
  const opt = raw as BoltPricingOption;

  const name = typeof opt.name === "string" ? opt.name : null;
  const price = typeof opt.display_price === "number" ? opt.display_price : null;

  // No name or no usable price means we cannot show anything trustworthy.
  if (!name || price === null || !Number.isFinite(price) || price <= 0) return null;

  return {
    name,
    price,
    isAvailable: opt.is_available === true,
    unitsAvailable: typeof opt.total_available === "number" ? opt.total_available : 0,
  };
}

/**
 * Fetches current rates, keyed by normalised room name ("cottage", "hut").
 *
 * Never throws and never returns a stale or guessed price: on any failure the
 * map comes back empty and callers fall back to "Rates on enquiry".
 */
export async function getBoltRates(): Promise<Map<string, BoltRate>> {
  const rates = new Map<string, BoltRate>();

  try {
    const res = await fetch(PRICING_URL, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!res.ok) return rates;

    const data: BoltPricingResponse = await res.json();
    if (!Array.isArray(data.options)) return rates;

    for (const raw of data.options) {
      const rate = parseOption(raw);
      if (rate) rates.set(normaliseUnitName(rate.name), rate);
    }
  } catch {
    // Network error, timeout, non-JSON body, shape change — all handled the
    // same way: return what we have (usually nothing) and show no price.
    return rates;
  }

  return rates;
}
