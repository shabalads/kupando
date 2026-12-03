import { PRODUCTS as CATALOG } from "./products";

export type QuantityMap = number[];
export type TripType = "separate" | "detour";
export type Currency = "CZK" | "EUR";

export const EXCHANGE_RATE = 25;
export const DIESEL_PRICE_PER_LITER = 37;
export const DIESEL_CONSUMPTION_PER_100_KM = 6;
export const COST_PER_KM = DIESEL_PRICE_PER_LITER * DIESEL_CONSUMPTION_PER_100_KM / 100;
export const CZ_SEPARATE_ONE_WAY_KM = 10;
export const CZ_DETOUR_KM = 4;

export const PRODUCTS = CATALOG;

export const DEFAULT_QUANTITIES = [1, 4, 1, 1, 1, ...Array(45).fill(0)];
export const SMALL_QUANTITIES = [0, 2, 1, 1, 0, ...Array(45).fill(0)];

export function formatAmount(amount: number, currency: Currency) {
  if (currency === "EUR") {
    const euros = amount / EXCHANGE_RATE;
    return `${euros.toLocaleString("cs-CZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(".", ",")}\u00a0€`;
  }
  return `${Math.round(amount).toLocaleString("cs-CZ").replace(/\s/g, "\u00a0")}\u00a0Kč`;
}

export function formatNoCurrency(amount: number, currency: Currency) {
  if (currency === "EUR") {
    return amount
      .toLocaleString("cs-CZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      .replace(/\s/g, "\u00a0");
  }
  return Math.round(amount).toLocaleString("cs-CZ").replace(/\s/g, "\u00a0");
}

export function formatForeignProductPrice(productEur: number, currency: Currency) {
  return currency === "EUR"
    ? `${formatNoCurrency(productEur, "EUR")}\u00a0€`
    : formatAmount(productEur * EXCHANGE_RATE, "CZK");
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
