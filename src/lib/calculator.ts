export type QuantityMap = number[];
export type TripType = "separate" | "detour";
export type Currency = "CZK" | "EUR";

export const EXCHANGE_RATE = 25;
export const COST_PER_KM = 6;
export const CZ_SEPARATE_ONE_WAY_KM = 10;
export const CZ_DETOUR_KM = 4;

export const PRODUCTS = [
  { name: "Káva zrnková", size: "1 kg", cz: 389, de: 12.99, defaultQty: 1, czCondition: "běžná cena", deCondition: "s věrnostní kartou obchodu" },
  { name: "Máslo", size: "250 g", cz: 64, de: 1.85, defaultQty: 4, czCondition: "běžná cena", deCondition: "běžná cena" },
  { name: "Prací gel", size: "40 dávek", cz: 189, de: 4.99, defaultQty: 1, czCondition: "běžná cena", deCondition: "cena orientační, chybí datum ověření" },
  { name: "Olivový olej", size: "500 ml", cz: 179, de: 5.45, defaultQty: 1, czCondition: "běžná cena", deCondition: "běžná cena" },
  { name: "Dětské pleny", size: "balení 40 ks", cz: 329, de: 10.85, defaultQty: 1, czCondition: "akční cena, bez karty", deCondition: "s věrnostní kartou obchodu" },
] as const;

export const DEFAULT_QUANTITIES = [1, 4, 1, 1, 1];
export const SMALL_QUANTITIES = [0, 2, 1, 1, 0];

export function formatAmount(amount: number, currency: Currency) {
  if (currency === "EUR") {
    const euros = amount / EXCHANGE_RATE;
    return `${euros.toLocaleString("cs-CZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(".", ",")}\u00a0€`;
  }
  return `${Math.round(amount).toLocaleString("cs-CZ").replace(/\s/g, "\u00a0")}\u00a0Kč`;
}

export function formatNoCurrency(amount: number, currency: Currency) {
  if (currency === "EUR") {
    return `${(amount / EXCHANGE_RATE).toLocaleString("cs-CZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(".", ",")}`;
  }
  return Math.round(amount).toLocaleString("cs-CZ").replace(/\s/g, "\u00a0");
}

export function calculate(quantities: QuantityMap, tripType: TripType, distance: number) {
  const czBasket = quantities.reduce((sum, qty, index) => sum + qty * PRODUCTS[index].cz, 0);
  const deBasket = quantities.reduce((sum, qty, index) => sum + qty * PRODUCTS[index].de * EXCHANGE_RATE, 0);
  const czTransport = tripType === "separate" ? CZ_SEPARATE_ONE_WAY_KM * 2 * COST_PER_KM : CZ_DETOUR_KM * COST_PER_KM;
  const deTransport = tripType === "separate" ? distance * 2 * COST_PER_KM : distance * COST_PER_KM;
  const czTotal = czBasket + czTransport;
  const deTotal = deBasket + deTransport;
  const difference = czTotal - deTotal;
  return { czBasket, deBasket, czTransport, deTransport, czTotal, deTotal, difference };
}
