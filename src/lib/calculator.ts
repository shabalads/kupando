// Čistá logika modelového výpočtu Kupando – bez UI, aby šla snadno testovat.
// Všechny konstanty jsou modelové a UI je musí vždy uvádět.

export type TripType = "separate" | "detour";
export type Currency = "CZK" | "EUR";

export const EUR_TO_CZK = 25;
export type CostMode = "full" | "fuel";

// Nafta: průměrná cena v ČR na začátku prosince 2026 ≈ 41,92 Kč/l (zaokrouhleno), běžné auto ≈ 6 l/100 km.
export const DIESEL_PRICE_CZK_PER_L = 42;
export const CONSUMPTION_L_PER_100_KM = 6;
/** Jen palivo: 42 Kč/l × 6 l / 100 km = 2,52 Kč/km. */
export const FUEL_COST_PER_KM_CZK = (DIESEL_PRICE_CZK_PER_L * CONSUMPTION_L_PER_100_KM) / 100;
/** Celkové náklady auta (palivo + opotřebení, pneumatiky, servis) – modelová sazba ze zadání. */
export const COST_PER_KM_CZK = 6;
export const WEAR_COST_PER_KM_CZK = COST_PER_KM_CZK - FUEL_COST_PER_KM_CZK;

export function costPerKm(mode: CostMode) {
  return mode === "fuel" ? FUEL_COST_PER_KM_CZK : COST_PER_KM_CZK;
}
export const CZ_STORE_ONE_WAY_KM = 10;
export const CZ_DETOUR_KM = 4;
/** Rozdíl menší než tato částka považujeme za „prakticky stejně“. */
export const TIE_THRESHOLD_CZK = 10;

export const CZ_VERIFIED_AT = "24. 11. 2026";
export const DE_VERIFIED_AT = "25. 11. 2026";

export const DISTANCE_RANGE: Record<TripType, { min: number; max: number; default: number }> = {
  separate: { min: 5, max: 80, default: 25 },
  detour: { min: 2, max: 60, default: 12 },
};

export const MIN_QUANTITY = 0;
export const MAX_QUANTITY = 9;

export type Product = {
  id: string;
  name: string;
  size: string;
  priceCzk: number;
  priceEur: number;
  czCondition: string;
  deCondition: string;
  /** U bavorské ceny chybí datum ověření – UI musí zobrazit upozornění. */
  deMissingVerification?: boolean;
};

export const PRODUCTS: readonly Product[] = [
  { id: "kava", name: "Káva zrnková", size: "1 kg", priceCzk: 389, priceEur: 12.99, czCondition: "běžná cena", deCondition: "s věrnostní kartou obchodu" },
  { id: "maslo", name: "Máslo", size: "250 g", priceCzk: 64, priceEur: 1.85, czCondition: "běžná cena", deCondition: "běžná cena" },
  { id: "praci-gel", name: "Prací gel", size: "40 dávek", priceCzk: 189, priceEur: 4.99, czCondition: "běžná cena", deCondition: "cena orientační, chybí datum ověření", deMissingVerification: true },
  { id: "olej", name: "Olivový olej", size: "500 ml", priceCzk: 179, priceEur: 5.45, czCondition: "běžná cena", deCondition: "běžná cena" },
  { id: "pleny", name: "Dětské pleny", size: "balení 40 ks", priceCzk: 329, priceEur: 10.85, czCondition: "akční cena, bez karty", deCondition: "s věrnostní kartou obchodu" },
  // Běžné položky navíc – ve výchozím košíku mají množství 0, kontrolní hodnoty zadání se tedy nemění.
  { id: "mleko", name: "Mléko polotučné", size: "1 l", priceCzk: 25, priceEur: 1.09, czCondition: "běžná cena", deCondition: "běžná cena" },
  { id: "vejce", name: "Vejce M", size: "10 ks", priceCzk: 59, priceEur: 2.29, czCondition: "běžná cena", deCondition: "běžná cena" },
  { id: "banany", name: "Banány", size: "1 kg", priceCzk: 34, priceEur: 1.39, czCondition: "běžná cena", deCondition: "běžná cena" },
  { id: "kure", name: "Kuřecí prsní řízky", size: "1 kg", priceCzk: 219, priceEur: 8.99, czCondition: "akční cena, bez karty", deCondition: "běžná cena" },
  { id: "toaletni-papir", name: "Toaletní papír, 3vrstvý", size: "8 rolí", priceCzk: 119, priceEur: 3.95, czCondition: "běžná cena", deCondition: "s věrnostní kartou obchodu" },
];

/** Množství ve stejném pořadí jako PRODUCTS. */
export type Quantities = readonly number[];

export type ScenarioId = "default" | "long" | "small";

export const SCENARIOS: Record<ScenarioId, { label: string; quantities: Quantities; tripType: TripType; distanceKm: number }> = {
  default: { label: "Výchozí scénář", quantities: [1, 4, 1, 1, 1, 0, 0, 0, 0, 0], tripType: "separate", distanceKm: 25 },
  long: { label: "Delší cesta (60\u00a0km)", quantities: [1, 4, 1, 1, 1, 0, 0, 0, 0, 0], tripType: "separate", distanceKm: 60 },
  small: { label: "Menší nákup", quantities: [0, 2, 1, 1, 0, 0, 0, 0, 0, 0], tripType: "separate", distanceKm: 25 },
};

export function clampQuantity(value: number) {
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.round(value)));
}

export function eurToCzk(eur: number) {
  return eur * EUR_TO_CZK;
}

export function transportCostCzk(tripType: TripType, deDistanceKm: number, mode: CostMode = "full") {
  const rate = costPerKm(mode);
  const czKm = tripType === "separate" ? CZ_STORE_ONE_WAY_KM * 2 : CZ_DETOUR_KM;
  const deKm = tripType === "separate" ? deDistanceKm * 2 : deDistanceKm;
  return { czKm, deKm, cz: czKm * rate, de: deKm * rate };
}

/** Modelová průměrná rychlost na okreskách v příhraničí – 60 km/h, tedy 1 km ≈ 1 minuta. */
export const AVG_SPEED_KMH = 60;
export const TIME_VALUE_RANGE = { min: 50, max: 500, step: 25, default: 200 };

export function travelMinutes(km: number) {
  return (km / AVG_SPEED_KMH) * 60;
}

export type CalculationOptions = {
  costMode?: CostMode;
  /** Kolik Kč má pro uživatele hodina času; null = čas se do ceny nezapočítává. */
  timeValuePerHour?: number | null;
};

export type Winner = "CZ" | "DE" | "tie" | "empty";

export type CalculationResult = {
  czBasket: number;
  deBasket: number;
  czTransport: number;
  deTransport: number;
  czKm: number;
  deKm: number;
  czMinutes: number;
  deMinutes: number;
  /** Hodnota času na cestě (0, pokud se čas nezapočítává). */
  czTimeCost: number;
  deTimeCost: number;
  czTotal: number;
  deTotal: number;
  /** Celkem CZ − celkem DE (kladné = výhodnější Bavorsko). */
  difference: number;
  itemCount: number;
  winner: Winner;
};

/** Všechny částky v Kč. */
export function calculate(
  quantities: Quantities,
  tripType: TripType,
  deDistanceKm: number,
  { costMode = "full", timeValuePerHour = null }: CalculationOptions = {},
): CalculationResult {
  let czBasket = 0;
  let deBasket = 0;
  let itemCount = 0;
  PRODUCTS.forEach((product, index) => {
    const qty = quantities[index] ?? 0;
    czBasket += qty * product.priceCzk;
    deBasket += qty * eurToCzk(product.priceEur);
    itemCount += qty;
  });

  const transport = transportCostCzk(tripType, deDistanceKm, costMode);
  const czMinutes = travelMinutes(transport.czKm);
  const deMinutes = travelMinutes(transport.deKm);
  const czTimeCost = timeValuePerHour ? (czMinutes / 60) * timeValuePerHour : 0;
  const deTimeCost = timeValuePerHour ? (deMinutes / 60) * timeValuePerHour : 0;
  const czTotal = czBasket + transport.cz + czTimeCost;
  const deTotal = deBasket + transport.de + deTimeCost;
  const difference = czTotal - deTotal;

  let winner: Winner;
  if (itemCount === 0) winner = "empty";
  else if (Math.abs(difference) < TIE_THRESHOLD_CZK) winner = "tie";
  else winner = difference > 0 ? "DE" : "CZ";

  return {
    czBasket,
    deBasket,
    czTransport: transport.cz,
    deTransport: transport.de,
    czKm: transport.czKm,
    deKm: transport.deKm,
    czMinutes,
    deMinutes,
    czTimeCost,
    deTimeCost,
    czTotal,
    deTotal,
    difference,
    itemCount,
    winner,
  };
}

const NBSP = "\u00a0";

function groupThousands(integerPart: string) {
  return integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
}

/** Číslo v české typografii: nedělitelná mezera mezi tisíci, desetinná čárka. */
export function formatNumber(value: number, decimals: number) {
  const fixed = Math.abs(value).toFixed(decimals);
  const [integerPart, fraction] = fixed.split(".");
  const sign = value < 0 && Number(fixed) !== 0 ? "−" : "";
  return sign + groupThousands(integerPart) + (fraction ? `,${fraction}` : "");
}

export function formatCzk(czk: number) {
  return `${formatNumber(czk, 0)}${NBSP}Kč`;
}

export function formatEur(eur: number) {
  return `${formatNumber(eur, 2)}${NBSP}€`;
}

/** Částku vedenou v Kč zobrazí ve zvolené měně. */
export function formatMoney(czk: number, currency: Currency) {
  return currency === "EUR" ? formatEur(czk / EUR_TO_CZK) : formatCzk(czk);
}

export function formatKm(km: number) {
  return `${formatNumber(km, 0)}${NBSP}km`;
}

/** Zaokrouhlí částku v Kč tak, jak se zobrazí (Kč na celé, EUR na centy) – rozdíly pak sedí s tím, co uživatel vidí. */
function roundForDisplay(czk: number, currency: Currency) {
  return currency === "EUR" ? (Math.round((czk / EUR_TO_CZK) * 100) / 100) * EUR_TO_CZK : Math.round(czk);
}

function displayedDifference(a: number, b: number, currency: Currency) {
  return roundForDisplay(a, currency) - roundForDisplay(b, currency);
}

/** „25 min“, „1 h 40 min“ */
export function formatDuration(minutes: number) {
  const total = Math.round(minutes);
  const hours = Math.floor(total / 60);
  const rest = total % 60;
  if (hours === 0) return `${rest}${NBSP}min`;
  return rest === 0 ? `${hours}${NBSP}h` : `${hours}${NBSP}h ${rest}${NBSP}min`;
}

/** „Cesta do Bavorska vám zabere zhruba o 30 min víc.“ */
export function timeText(result: CalculationResult) {
  const extra = result.deMinutes - result.czMinutes;
  if (Math.abs(extra) < 1) return "Obě cesty zaberou zhruba stejně času.";
  return extra > 0
    ? `Cesta do Bavorska vám zabere zhruba o ${formatDuration(extra)} víc než nákup v Česku.`
    : `Cesta do Bavorska vám zabere zhruba o ${formatDuration(-extra)} méně než nákup v Česku.`;
}

export function verdictText(result: CalculationResult, currency: Currency) {
  const diff = formatMoney(Math.abs(displayedDifference(result.czTotal, result.deTotal, currency)), currency);
  switch (result.winner) {
    case "empty":
      return "Přidejte do košíku alespoň jednu položku";
    case "tie":
      return "Nákup vychází prakticky stejně";
    case "DE":
      return `Výhodnější je nákup v Bavorsku o ${diff}`;
    case "CZ":
      return `Výhodnější je nákup v Česku o ${diff}`;
  }
}

/** Rozpis: „Zahraniční košík je o X levnější, doprava vychází o Y víc, výsledný rozdíl Z.“ */
export function breakdownText(result: CalculationResult, currency: Currency) {
  if (result.winner === "empty") return "";
  const basketDiff = displayedDifference(result.czBasket, result.deBasket, currency);
  const transportDiff = displayedDifference(result.deTransport, result.czTransport, currency);

  const basketPart =
    Math.abs(basketDiff) < 0.5
      ? "Zahraniční košík stojí stejně jako český"
      : `Zahraniční košík je o ${formatMoney(Math.abs(basketDiff), currency)} ${basketDiff > 0 ? "levnější" : "dražší"}`;
  const transportPart =
    Math.abs(transportDiff) < 0.5
      ? "doprava vychází stejně"
      : `doprava vychází o ${formatMoney(Math.abs(transportDiff), currency)} ${transportDiff > 0 ? "víc" : "méně"}`;
  const timeDiff = displayedDifference(result.deTimeCost, result.czTimeCost, currency);
  const timePart =
    result.czTimeCost === 0 && result.deTimeCost === 0
      ? ""
      : Math.abs(timeDiff) < 0.5
        ? ", čas na cestě vychází stejně"
        : `, váš čas na cestě navíc stojí ${formatMoney(Math.abs(timeDiff), currency)} ${timeDiff > 0 ? "v neprospěch Bavorska" : "v neprospěch Česka"}`;
  const totalPart = `výsledný rozdíl ${formatMoney(Math.abs(displayedDifference(result.czTotal, result.deTotal, currency)), currency)}`;

  return `${basketPart}, ${transportPart}${timePart}, ${totalPart}.`;
}
