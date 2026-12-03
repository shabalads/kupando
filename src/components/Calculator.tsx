"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Badge from "./Badge";
import {
  AVG_SPEED_KMH,
  breakdownText,
  formatDuration,
  timeText,
  TIME_VALUE_RANGE,
  calculate,
  clampQuantity,
  CONSUMPTION_L_PER_100_KM,
  costPerKm,
  DIESEL_PRICE_CZK_PER_L,
  FUEL_COST_PER_KM_CZK,
  COST_PER_KM_CZK,
  formatNumber,
  CZ_DETOUR_KM,
  CZ_STORE_ONE_WAY_KM,
  CZ_VERIFIED_AT,
  DE_VERIFIED_AT,
  DISTANCE_RANGE,
  EUR_TO_CZK,
  eurToCzk,
  formatCzk,
  formatEur,
  formatKm,
  formatMoney,
  MAX_QUANTITY,
  MIN_QUANTITY,
  PRODUCTS,
  SCENARIOS,
  verdictText,
  type CostMode,
  type Currency,
  type ScenarioId,
  type TripType,
} from "@/lib/calculator";

const TRIP_OPTIONS: { id: TripType; title: string; hint: string }[] = [
  { id: "separate", title: "Samostatný nákup (tam i zpět)", hint: "Jedete jen nakoupit – počítá se cesta tam i zpět." },
  { id: "detour", title: "Už mám cestu kolem (pouze zajížďka)", hint: "Cestu stejně jedete – počítají se jen kilometry navíc." },
];

const NB = "\u00a0";
const SCENARIO_IDS = Object.keys(SCENARIOS) as ScenarioId[];

function ToggleGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-full bg-surface p-1 ring-1 ring-inset ring-line">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={`min-h-11 min-w-14 rounded-full px-4 text-sm font-bold transition-colors ${
            value === option ? "bg-ink text-white shadow-sm" : "text-body hover:text-ink"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function ConditionTag({ text }: { text: string }) {
  const highlighted = text !== "běžná cena";
  return (
    <span
      className={`inline-flex rounded-md px-1.5 py-0.5 text-[11px] font-semibold leading-4 ${
        highlighted ? "bg-brand-50 text-brand-800" : "bg-surface text-muted"
      }`}
    >
      {text}
    </span>
  );
}

export default function Calculator() {
  const [quantities, setQuantities] = useState<number[]>([...SCENARIOS.default.quantities]);
  const [tripType, setTripType] = useState<TripType>(SCENARIOS.default.tripType);
  const [distance, setDistance] = useState(SCENARIOS.default.distanceKm);
  const [currency, setCurrency] = useState<Currency>("CZK");
  const [costMode, setCostMode] = useState<CostMode>("full");
  const [timeEnabled, setTimeEnabled] = useState(false);
  const [timeValue, setTimeValue] = useState(TIME_VALUE_RANGE.default);

  const result = useMemo(
    () => calculate(quantities, tripType, distance, { costMode, timeValuePerHour: timeEnabled ? timeValue : null }),
    [quantities, tripType, distance, costMode, timeEnabled, timeValue],
  );
  const rate = costPerKm(costMode);
  const rateText = `${formatNumber(rate, rate % 1 === 0 ? 0 : 2)}${NB}Kč/km`;
  const verdict = verdictText(result, currency);
  const breakdown = breakdownText(result, currency);
  const range = DISTANCE_RANGE[tripType];

  const activeScenario = SCENARIO_IDS.find((id) => {
    const scenario = SCENARIOS[id];
    return (
      costMode === "full" &&
      !timeEnabled &&
      scenario.tripType === tripType &&
      scenario.distanceKm === distance &&
      scenario.quantities.every((qty, index) => qty === quantities[index])
    );
  });

  // Slevové podmínky jen u položek, které jsou opravdu v košíku.
  const discountNotes = PRODUCTS.flatMap((product, index) => {
    if (quantities[index] === 0) return [];
    const notes: string[] = [];
    if (product.czCondition !== "běžná cena") notes.push(`${product.name} v CZ: ${product.czCondition}`);
    if (product.deCondition !== "běžná cena") notes.push(`${product.name} v DE: ${product.deCondition}`);
    return notes;
  });

  const missingData = PRODUCTS.filter((product, index) => product.deMissingVerification && quantities[index] > 0);

  const setQuantity = (index: number, value: number) =>
    setQuantities((current) => current.map((qty, i) => (i === index ? clampQuantity(value) : qty)));

  const changeTripType = (type: TripType) => {
    if (type === tripType) return;
    setTripType(type);
    setDistance(DISTANCE_RANGE[type].default);
  };

  const applyScenario = (id: ScenarioId) => {
    const scenario = SCENARIOS[id];
    setQuantities([...scenario.quantities]);
    setTripType(scenario.tripType);
    setDistance(scenario.distanceKm);
    setCostMode("full");
    setTimeEnabled(false);
  };

  // Na mobilu jsou výsledky pod ovládáním – plovoucí lišta ukazuje verdikt průběžně.
  const sectionRef = useRef<HTMLElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [sectionVisible, setSectionVisible] = useState(false);
  const [resultsVisible, setResultsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const results = resultsRef.current;
    if (!section || !results) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === section) setSectionVisible(entry.isIntersecting);
        if (entry.target === results) setResultsVisible(entry.isIntersecting);
      }
    });
    observer.observe(section);
    observer.observe(results);
    return () => observer.disconnect();
  }, []);

  const showDock = sectionVisible && !resultsVisible;

  const columns = [
    {
      key: "CZ",
      title: "Nákup v Česku (CZ)",
      route:
        tripType === "separate"
          ? `${formatKm(CZ_STORE_ONE_WAY_KM)} jedním směrem, tam i zpět ${formatKm(result.czKm)}`
          : `zajížďka ${formatKm(result.czKm)} celkem navíc`,
      basket: result.czBasket,
      transport: result.czTransport,
      minutes: result.czMinutes,
      timeCost: result.czTimeCost,
      total: result.czTotal,
      verifiedAt: CZ_VERIFIED_AT,
      better: result.winner === "CZ",
    },
    {
      key: "DE",
      title: "Nákup v Bavorsku (DE)",
      route:
        tripType === "separate"
          ? `${formatKm(distance)} jedním směrem, tam i zpět ${formatKm(result.deKm)}`
          : `zajížďka ${formatKm(result.deKm)} celkem navíc`,
      basket: result.deBasket,
      transport: result.deTransport,
      minutes: result.deMinutes,
      timeCost: result.deTimeCost,
      total: result.deTotal,
      verifiedAt: DE_VERIFIED_AT,
      better: result.winner === "DE",
    },
  ];
  const maxTotal = Math.max(result.czTotal, result.deTotal, 1);

  return (
    <section ref={sectionRef} id="priklad" aria-labelledby="priklad-title" className="bg-surface px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap gap-2">
          <Badge type="preview" />
          <Badge type="model" />
        </div>
        <h2 id="priklad-title" className="mt-4 text-3xl sm:text-4xl">
          Vyzkoušejte si modelový výpočet
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-body">
          Upravte množství, typ cesty a vzdálenost. Výsledek se přepočítá okamžitě.
        </p>
        <ul aria-label="Modelové předpoklady" className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-body">
          {[
            `kurz 1 € = ${EUR_TO_CZK} Kč`,
            `doprava ${rateText}`,
            `česká prodejna ${formatKm(CZ_STORE_ONE_WAY_KM)} jedním směrem`,
            `zajížďka k české prodejně ${formatKm(CZ_DETOUR_KM)}`,
          ].map((item) => (
            <li key={item} className="rounded-full bg-white px-3 py-1.5 ring-1 ring-inset ring-line">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:items-start">
          {/* Ovládání */}
          <div className="space-y-5">
            <div className="rounded-[24px] bg-white p-4 ring-1 ring-inset ring-line sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg">Nákupní seznam</h3>
                <ToggleGroup label="Měna výsledků" value={currency} options={["CZK", "EUR"] as const} onChange={setCurrency} />
              </div>

              <div className="mt-4">
                <p id="scenare-label" className="text-xs font-bold uppercase tracking-[.08em] text-muted">
                  Rychlé scénáře
                </p>
                <div role="group" aria-labelledby="scenare-label" className="mt-2 flex flex-wrap gap-2">
                  {SCENARIO_IDS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={activeScenario === id}
                      onClick={() => applyScenario(id)}
                      className={`min-h-11 rounded-full px-4 text-sm font-bold ring-1 ring-inset transition-colors ${
                        activeScenario === id ? "bg-brand-50 text-brand-800 ring-coral" : "bg-white text-ink ring-line hover:ring-coral"
                      }`}
                    >
                      {SCENARIOS[id].label}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={result.itemCount === 0}
                    onClick={() => setQuantities(PRODUCTS.map(() => 0))}
                    className="min-h-11 rounded-full px-4 text-sm font-bold text-body underline-offset-4 transition hover:text-brand hover:underline disabled:opacity-40 disabled:hover:no-underline"
                  >
                    Vyprázdnit košík
                  </button>
                </div>
              </div>

              <ul className="mt-5 divide-y divide-line border-t border-line">
                {PRODUCTS.map((product, index) => {
                  const qty = quantities[index];
                  const deInCzk = eurToCzk(product.priceEur);
                  return (
                    <li key={product.id} className={`py-4 transition-opacity ${qty === 0 ? "opacity-70" : ""}`}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p id={`produkt-${product.id}`} className="font-bold leading-6">
                            {product.name}, <span className="font-medium text-muted">{product.size}</span>
                          </p>
                          <dl className="mt-2 grid grid-cols-[auto_1fr] items-baseline gap-x-2 gap-y-1.5 text-sm tabular">
                            <dt className="text-xs font-bold text-muted">CZ</dt>
                            <dd className="flex flex-wrap items-center gap-x-2 gap-y-1">
                              <span className="font-semibold text-ink">{formatCzk(product.priceCzk)}</span>
                              {currency === "EUR" && <span className="text-muted">≈ {formatEur(product.priceCzk / EUR_TO_CZK)}</span>}
                              <ConditionTag text={product.czCondition} />
                            </dd>
                            <dt className="text-xs font-bold text-muted">DE</dt>
                            <dd className="flex flex-wrap items-center gap-x-2 gap-y-1">
                              <span className="font-semibold text-ink">{formatEur(product.priceEur)}</span>
                              {currency === "CZK" && <span className="text-muted">≈ {formatCzk(deInCzk)}</span>}
                              <ConditionTag text={product.deCondition} />
                            </dd>
                          </dl>
                        </div>
                        <div className="flex shrink-0 items-center gap-1" role="group" aria-labelledby={`produkt-${product.id}`}>
                          <button
                            type="button"
                            aria-label={`Ubrat: ${product.name}`}
                            disabled={qty <= MIN_QUANTITY}
                            onClick={() => setQuantity(index, qty - 1)}
                            className="flex h-11 w-11 items-center justify-center rounded-full text-xl font-bold text-ink ring-1 ring-inset ring-line transition hover:bg-surface disabled:opacity-35 disabled:hover:bg-transparent"
                          >
                            −
                          </button>
                          <output aria-label={`Množství: ${product.name}`} className="w-8 text-center text-lg font-extrabold tabular">
                            {qty}
                          </output>
                          <button
                            type="button"
                            aria-label={`Přidat: ${product.name}`}
                            disabled={qty >= MAX_QUANTITY}
                            onClick={() => setQuantity(index, qty + 1)}
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-xl font-bold text-white transition hover:bg-brand-hover disabled:opacity-35 disabled:hover:bg-brand"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {missingData.length > 0 && (
                <div role="note" className="mt-2 flex gap-3 rounded-2xl bg-warn-bg p-4 text-sm leading-6 text-warn-text ring-1 ring-inset ring-warn-line">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                  </svg>
                  <div>
                    <p className="font-bold">Upozornění na chybějící data</p>
                    <p>
                      {missingData.map((product) => product.name).join(", ")}: u bavorské ceny chybí datum ověření, cena je
                      jen orientační. Výsledek proto berte s rezervou.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-[24px] bg-white p-4 ring-1 ring-inset ring-line sm:p-6">
              <h3 className="text-lg">Typ cesty</h3>
              <div role="group" aria-label="Typ cesty" className="mt-4 grid gap-2 sm:grid-cols-2">
                {TRIP_OPTIONS.map((option) => {
                  const selected = tripType === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => changeTripType(option.id)}
                      className={`flex min-h-11 items-start gap-3 rounded-2xl p-4 text-left ring-inset transition ${
                        selected ? "bg-brand-50 ring-2 ring-coral" : "ring-1 ring-line hover:ring-coral"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ring-2 ring-inset ${
                          selected ? "bg-brand ring-brand" : "ring-line"
                        }`}
                      >
                        {selected && <span className="h-2 w-2 rounded-full bg-white" />}
                      </span>
                      <span>
                        <span className={`block text-sm font-bold ${selected ? "text-brand-800" : "text-ink"}`}>{option.title}</span>
                        <span className="mt-1 block text-xs leading-5 text-body">{option.hint}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor="vzdalenost" className="text-sm font-bold">
                    {tripType === "separate"
                      ? "Vzdálenost k německé prodejně (jedním směrem)"
                      : "Délka zajížďky k německé prodejně (celkem navíc)"}
                  </label>
                  <span className="shrink-0 rounded-full bg-ink px-3 py-1 text-sm font-extrabold text-white tabular">{formatKm(distance)}</span>
                </div>
                <input
                  id="vzdalenost"
                  type="range"
                  min={range.min}
                  max={range.max}
                  step={1}
                  value={distance}
                  aria-valuetext={formatKm(distance)}
                  onChange={(event) => setDistance(Number(event.target.value))}
                  className="mt-3 h-11 w-full"
                />
                <div className="flex justify-between text-xs font-semibold text-muted tabular" aria-hidden="true">
                  <span>{formatKm(range.min)}</span>
                  <span>{formatKm(range.max)}</span>
                </div>
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <p id="naklady-label" className="text-sm font-bold">Náklady na kilometr</p>
                <div role="group" aria-labelledby="naklady-label" className="mt-3 grid gap-2 sm:grid-cols-2">
                  {([
                    { id: "full", title: "Celkové náklady auta", value: COST_PER_KM_CZK, digits: 0 },
                    { id: "fuel", title: "Jen palivo", value: FUEL_COST_PER_KM_CZK, digits: 2 },
                  ] as const).map((option) => {
                    const selected = costMode === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setCostMode(option.id)}
                        className={`flex min-h-11 items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-sm ring-inset transition ${
                          selected ? "bg-brand-50 font-bold text-brand-800 ring-2 ring-coral" : "font-semibold text-ink ring-1 ring-line hover:ring-coral"
                        }`}
                      >
                        <span>{option.title}</span>
                        <span className="tabular">{formatNumber(option.value, option.digits)} Kč/km</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs leading-5 text-body">
                  Palivo: nafta ≈ {DIESEL_PRICE_CZK_PER_L} Kč/l (průměr v ČR, prosinec 2026) × spotřeba {CONSUMPTION_L_PER_100_KM} l/100 km ={" "}
                  {formatNumber(FUEL_COST_PER_KM_CZK, 2)} Kč/km. Celkové náklady přidávají opotřebení, pneumatiky a servis – pro
                  srovnání: stát v roce 2026 proplácí za služební cestu autem 5,90 Kč/km za opotřebení a k tomu palivo.
                </p>
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <label htmlFor="cas" className="flex min-h-11 cursor-pointer items-start gap-3">
                  <input
                    id="cas"
                    type="checkbox"
                    checked={timeEnabled}
                    onChange={(event) => setTimeEnabled(event.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-brand"
                  />
                  <span>
                    <span className="block text-sm font-bold">Započítat i hodnotu mého času</span>
                    <span className="mt-1 block text-xs leading-5 text-body">
                      Čas za volantem také něco stojí. Doba jízdy se počítá průměrnou rychlostí {AVG_SPEED_KMH} km/h.
                    </span>
                  </span>
                </label>
                {timeEnabled && (
                  <div className="mt-4 rounded-2xl bg-surface p-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <label htmlFor="hodnota-casu" className="text-sm font-bold">
                        Moje hodina času má hodnotu
                      </label>
                      <span className="shrink-0 rounded-full bg-ink px-3 py-1 text-sm font-extrabold text-white tabular">
                        {formatCzk(timeValue)}/h
                      </span>
                    </div>
                    <input
                      id="hodnota-casu"
                      type="range"
                      min={TIME_VALUE_RANGE.min}
                      max={TIME_VALUE_RANGE.max}
                      step={TIME_VALUE_RANGE.step}
                      value={timeValue}
                      aria-valuetext={`${formatCzk(timeValue)} za hodinu`}
                      onChange={(event) => setTimeValue(Number(event.target.value))}
                      className="mt-3 h-11 w-full"
                    />
                    <div className="flex justify-between text-xs font-semibold text-muted tabular" aria-hidden="true">
                      <span>{formatCzk(TIME_VALUE_RANGE.min)}/h</span>
                      <span>{formatCzk(TIME_VALUE_RANGE.max)}/h</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Výsledky */}
          <div ref={resultsRef} id="vysledek" className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-[24px] bg-ink p-5 text-white sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[.08em] text-on-dark">Výsledek modelového výpočtu</p>
              <div aria-live="polite" aria-atomic="true">
                <p className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-[1.7rem]">{verdict}</p>
                {breakdown && <p className="mt-3 text-sm leading-6 text-on-dark">{breakdown}</p>}
              </div>
              {result.winner !== "empty" && (
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-sm font-semibold leading-5">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-coral" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  <span>
                    {timeText(result)}
                    {!timeEnabled && <span className="font-normal text-on-dark"> Chcete čas započítat do ceny? Zaškrtněte to u typu cesty.</span>}
                  </span>
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {columns.map((column) => (
                <article
                  key={column.key}
                  className={`relative rounded-[24px] bg-white p-5 transition ${
                    column.better ? "ring-2 ring-coral shadow-[0_16px_40px_-24px_rgba(224,32,74,.6)]" : "ring-1 ring-inset ring-line"
                  }`}
                >
                  <div className="flex min-h-7 items-center justify-between gap-2">
                    <h3 className="text-base">{column.title}</h3>
                    {column.better && <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-bold text-white">Výhodnější</span>}
                  </div>
                  <p className="mt-1 text-xs leading-5 text-muted">Trasa: {column.route}</p>

                  <dl className="mt-4 space-y-2 text-sm tabular">
                    <div className="flex justify-between gap-3">
                      <dt className="flex items-center gap-2 text-body">
                        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm bg-ink" />
                        Cena košíku
                      </dt>
                      <dd className="whitespace-nowrap text-right font-semibold">{formatMoney(column.basket, currency)}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="flex items-center gap-2 text-body">
                        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm bg-coral" />
                        Odhad dopravy
                      </dt>
                      <dd className="whitespace-nowrap text-right font-semibold">{formatMoney(column.transport, currency)}</dd>
                    </div>
                    {timeEnabled && (
                      <div className="flex justify-between gap-3">
                        <dt className="flex items-center gap-2 text-body">
                          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm bg-brand-100 ring-1 ring-inset ring-coral" />
                          Hodnota času
                        </dt>
                        <dd className="whitespace-nowrap text-right font-semibold">{formatMoney(column.timeCost, currency)}</dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-3">
                      <dt className="text-body">Čas na cestě</dt>
                      <dd className="whitespace-nowrap text-right font-semibold">≈ {formatDuration(column.minutes)}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-body">Datum ověření cen</dt>
                      <dd className="whitespace-nowrap text-right font-semibold">{column.verifiedAt}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 border-t border-line pt-3">
                      <dt className="font-bold text-ink">Celkem</dt>
                      <dd className="whitespace-nowrap text-2xl font-extrabold tracking-tight">{formatMoney(column.total, currency)}</dd>
                    </div>
                  </dl>

                  <div aria-hidden="true" className="mt-4 flex h-2 overflow-hidden rounded-full bg-surface">
                    <div className="h-full bg-ink transition-[width] duration-300 ease-out" style={{ width: `${(column.basket / maxTotal) * 100}%` }} />
                    <div className="h-full bg-coral transition-[width] duration-300 ease-out" style={{ width: `${(column.transport / maxTotal) * 100}%` }} />
                    <div className="h-full bg-brand-100 transition-[width] duration-300 ease-out" style={{ width: `${(column.timeCost / maxTotal) * 100}%` }} />
                  </div>
                  {column.key === "DE" && missingData.length > 0 && (
                    <p className="mt-3 text-xs font-semibold text-warn-text">Pozor: u {missingData.length === 1 ? "1 položky" : `${missingData.length} položek`} chybí datum ověření.</p>
                  )}
                </article>
              ))}
            </div>

            <p className="text-xs leading-5 text-muted">
              Modelové předpoklady: kurz 1 € = {EUR_TO_CZK} Kč, doprava {rateText} ({costMode === "full" ? "palivo + opotřebení auta" : "jen palivo"}), česká prodejna{" "}
              {formatKm(CZ_STORE_ONE_WAY_KM)} jedním směrem, zajížďka k české prodejně {formatKm(CZ_DETOUR_KM)}, průměrná rychlost{" "}
              {AVG_SPEED_KMH} km/h{timeEnabled ? `, hodnota času ${formatCzk(timeValue)}/h` : ""}.{" "}
              {discountNotes.length > 0 && <>Podmínky slev v košíku: {discountNotes.join("; ")}. </>}
              Ceny jsou ilustrativní. Nejde o garanci úspory.
            </p>
          </div>
        </div>
      </div>

      <div
        aria-hidden={!showDock}
        inert={!showDock}
        className={`fixed inset-x-3 z-40 transition duration-300 lg:hidden ${
          showDock ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <a
          href="#vysledek"
          className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-ink px-4 py-3 text-white shadow-[0_18px_40px_-12px_rgba(20,26,33,.55)]"
        >
          <span className="text-sm font-bold leading-5">{verdict}</span>
          <span className="shrink-0 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold">Rozpis ↓</span>
        </a>
      </div>
    </section>
  );
}
