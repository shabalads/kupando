"use client";

import { useMemo, useState } from "react";
import Badge from "./Badge";
import { useLanguage } from "./LanguageProvider";
import { calculate, Currency, DEFAULT_QUANTITIES, formatAmount, formatForeignProductPrice, PRODUCTS, SMALL_QUANTITIES, TripType } from "@/lib/calculator";

export default function Calculator() {
  const [quantities, setQuantities] = useState([...DEFAULT_QUANTITIES]);
  const [tripType, setTripType] = useState<TripType>("separate");
  const [distance, setDistance] = useState(25);
  const [currency, setCurrency] = useState<Currency>("CZK");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Vše");
  const { language } = useLanguage();

  const result = useMemo(() => calculate(quantities, tripType, distance), [quantities, tripType, distance]);
  const czBetter = result.czTotal < result.deTotal - 2;
  const deBetter = result.deTotal < result.czTotal - 2;
  const practicalTie = !czBetter && !deBetter;
  const empty = result.czBasket === 0;

  const setScenario = (type: "default" | "long" | "small") => {
    if (type === "default") { setQuantities([...DEFAULT_QUANTITIES]); setTripType("separate"); setDistance(25); }
    if (type === "long") { setQuantities([...DEFAULT_QUANTITIES]); setTripType("separate"); setDistance(60); }
    if (type === "small") { setQuantities([...SMALL_QUANTITIES]); setTripType("separate"); setDistance(25); }
  };

  const changeTrip = (type: TripType) => {
    setTripType(type);
    setDistance(type === "separate" ? 25 : 12);
  };

  const verdict = language === "CZ"
    ? (empty ? "Přidejte do košíku alespoň jednu položku" : practicalTie ? "Výsledek je prakticky stejný" : czBetter ? `Výhodnější je nákup v Česku o ${formatAmount(Math.abs(result.difference), currency)}` : `Výhodnější je nákup v Bavorsku o ${formatAmount(Math.abs(result.difference), currency)}`)
    : (empty ? "Fügen Sie mindestens einen Artikel in den Warenkorb" : practicalTie ? "Das Ergebnis je prakticky stejný" : czBetter ? `Günstiger ist der Einkauf in Tschechien um ${formatAmount(Math.abs(result.difference), currency)}` : `Günstiger ist der Einkauf in Bayern um ${formatAmount(Math.abs(result.difference), currency)}`);

  const basketDifference = Math.abs(result.czBasket - result.deBasket);
  const transportDifference = Math.abs(result.czTransport - result.deTransport);
  const basketIsCheaperInDe = result.deBasket < result.czBasket;
  const transportIsCheaperInDe = result.deTransport < result.czTransport;

  const comparisonText = practicalTie
    ? (language === "CZ" ? "Cena košíku i dopravy je prakticky stejná." : "Der Warenkorb und die Fahrtkosten sind praktisch gleich.")
    : (language === "CZ"
      ? `${basketIsCheaperInDe ? "Bavorský" : "Český"} košík je o ${formatAmount(basketDifference, currency)} levnější, doprava je v Bavorsku o ${formatAmount(transportDifference, currency)} ${transportIsCheaperInDe ? "levnější" : "dražší"}, výsledný rozdíl ${formatAmount(Math.abs(result.difference), currency)}.`
      : `Der Warenkorb in ${basketIsCheaperInDe ? "Bayern" : "Tschechien"} ist um ${formatAmount(basketDifference, currency)} günstiger, die Fahrtkosten sind in Bayern um ${formatAmount(transportDifference, currency)} ${transportIsCheaperInDe ? "günstiger" : "teurer"}, der Gesamtunterschied beträgt ${formatAmount(Math.abs(result.difference), currency)}.`);

  const visibleIndexes = PRODUCTS.map((product, index) => ({ product, index })).filter(({ product }) =>
    (category === "Vše" || product.category === category) &&
    product.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
  ).map(({ index }) => index);

  return (
    <section id="priklad" className="bg-[#F7F8FA] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center gap-2"><Badge type="preview"/><Badge type="model"/></div>
        <h2 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">{language === "CZ" ? "Vyzkoušejte si modelový výpočet" : "Modellberechnung ausprobieren"}</h2>
        <p className="mt-3 max-w-2xl leading-7 text-[#4A5563]">{language === "CZ" ? "Upravte seznam, cestu i vzdálenost. Výsledek se přepočítá ihned." : "Passen Sie Liste, Fahrt und Entfernung an. Das Ergebnis wird sofort neu berechnet."}</p>

        <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(380px,.72fr)]">
          <div className="rounded-[24px] border border-[#E6E9EE] bg-white p-4 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-extrabold">{language === "CZ" ? "Nákupní seznam" : "Einkaufsliste"}</h3>
              <div className="flex rounded-full border border-[#E6E9EE] p-1" aria-label="Zobrazená měna">
                {(["CZK","EUR"] as const).map((item)=><button key={item} type="button" aria-pressed={currency===item} onClick={()=>setCurrency(item)} className={`min-h-11 min-w-16 rounded-full px-4 text-sm font-bold ${currency===item?"bg-[#141A21] text-white":"text-[#4A5563]"}`}>{item}</button>)}
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_180px]">
              <div className="relative">
                <input id="product-search" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder={language === "CZ" ? "Hledat položku, např. mléko…" : "Produkt suchen, z. B. Milch…"} className="h-12 w-full rounded-xl border border-[#E6E9EE] bg-[#F7F8FA] px-4 pr-12 text-sm font-semibold placeholder:text-[#5B6572]" />
                {search && <button type="button" aria-label={language === "CZ" ? "Vymazat hledání" : "Suche löschen"} onClick={()=>setSearch("")} className="absolute right-1.5 top-1.5 flex h-9 w-9 items-center justify-center rounded-full text-[#5B6572] hover:bg-white">×</button>}
              </div>
              <select aria-label={language === "CZ" ? "Kategorie produktu" : "Produktkategorie"} value={category} onChange={(e)=>setCategory(e.target.value)} className="h-12 rounded-xl border border-[#E6E9EE] bg-white px-3 text-sm font-semibold">
                {["Vše","Potraviny","Pečivo","Ovoce a zelenina","Nápoje","Snídaně","Sladkosti","Hygiena","Domácnost","Děti","Domácí mazlíci"].map((item)=><option key={item}>{item}</option>)}
              </select>
            </div>

            <div className="mt-2 flex items-center justify-between text-xs text-[#5B6572]"><span>{language === "CZ" ? `${visibleIndexes.length} položek` : `${visibleIndexes.length} Artikel`}</span>{(search || category !== "Vše") && <button type="button" onClick={()=>{setSearch("");setCategory("Vše")}} className="min-h-11 px-2 font-bold text-[#B3123A]">{language === "CZ" ? "Vymazat filtr" : "Filter löschen"}</button>}</div>
            <div className="mt-1 max-h-[560px] overflow-y-auto overscroll-contain rounded-2xl border border-[#E6E9EE] px-3 divide-y divide-[#E6E9EE] sm:px-4">
              {visibleIndexes.map((index)=>{
                const product=PRODUCTS[index];
                const qty=quantities[index] ?? 0;
                const czDisplay=formatAmount(product.cz,currency);
                const deDisplay=formatForeignProductPrice(product.de,currency);
                return (
                  <div key={product.name} className="py-4">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_180px_120px]">
                      <div className="min-w-0">
                        <p className="font-extrabold">{product.name} <span className="font-medium text-[#5B6572]">• {product.size}</span></p>
                        <p className="mt-1 text-xs leading-5 text-[#5B6572]">CZ: {product.czCondition}</p>
                        <p className="text-xs leading-5 text-[#5B6572]">DE: {product.deCondition}</p>
                      </div>
                      <div className="hidden text-right sm:block"><p className="text-sm font-bold">CZ {czDisplay}</p><p className="mt-1 text-sm text-[#5B6572]">DE {deDisplay}</p></div>
                      <div className="flex items-center justify-end gap-1">
                        <button type="button" disabled={qty === 0} aria-label={`${language === "CZ" ? "Snížit množství" : "Menge reduzieren"}: ${product.name}`} onClick={()=>setQuantities(v=>v.map((n,i)=>i===index?Math.max(0,n-1):n))} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E9EE] text-xl font-bold">−</button>
                        <output className="w-8 text-center font-extrabold" aria-live="polite">{qty}</output>
                        <button type="button" disabled={qty === 9} aria-label={`${language === "CZ" ? "Zvýšit množství" : "Menge erhöhen"}: ${product.name}`} onClick={()=>setQuantities(v=>v.map((n,i)=>i===index?Math.min(9,n+1):n))} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E9EE] text-xl font-bold">+</button>
                      </div>
                    </div>
                    <div className="mt-3 flex justify-between rounded-xl bg-[#F7F8FA] px-3 py-2 text-sm sm:hidden"><span className="font-bold">CZ {czDisplay}</span><span className="text-[#5B6572]">DE {deDisplay}</span></div>
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="rounded-[24px] border border-[#E6E9EE] bg-white p-4 sm:p-6">
            <h3 className="text-lg font-extrabold">{language === "CZ" ? "Nastavení cesty" : "Reiseeinstellungen"}</h3>
            <div className="mt-4 grid grid-cols-1 gap-2">
              <button type="button" aria-pressed={tripType=== "separate"} onClick={()=>changeTrip("separate")} className={`min-h-12 rounded-xl border px-4 text-left text-sm font-bold ${tripType=== "separate"?"border-[#F42C52] bg-[#FFF1F3] text-[#9E0F31]":"border-[#E6E9EE]"}`}>{language === "CZ" ? "Samostatný nákup (tam i zpět)" : "Separate Fahrt (hin und zurück)"}</button>
              <button type="button" aria-pressed={tripType=== "detour"} onClick={()=>changeTrip("detour")} className={`min-h-12 rounded-xl border px-4 text-left text-sm font-bold ${tripType=== "detour"?"border-[#F42C52] bg-[#FFF1F3] text-[#9E0F31]":"border-[#E6E9EE]"}`}>{language === "CZ" ? "Už mám cestu kolem (pouze zajížďka)" : "Ich bin bereits unterwegs (nur Umweg)"}</button>
            </div>
            <label className="mt-5 block text-sm font-bold" htmlFor="distance">{tripType=== "separate" ? (language === "CZ" ? "Vzdálenost k německé prodejně (jedním směrem)" : "Entfernung zum deutschen Geschäft (einfach)") : (language === "CZ" ? "Délka zajížďky k německé prodejně (celkem navíc)" : "Zusätzliche Umwegstrecke zum deutschen Geschäft")}</label>
            <input id="distance" type="range" min={tripType=== "separate"?5:2} max={tripType=== "separate"?80:60} value={distance} onChange={(e)=>setDistance(Number(e.target.value))} className="mt-3 h-11 w-full accent-[#E0204A]" />
            <div className="flex justify-between text-sm font-bold"><span>{tripType=== "separate"?5:2} km</span><span>{distance} km</span><span>{tripType=== "separate"?80:60} km</span></div>
          </aside>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button type="button" onClick={()=>setScenario("default")} className="min-h-11 rounded-full border border-[#E6E9EE] bg-white px-4 text-sm font-bold">{language === "CZ" ? "Výchozí scénář" : "Standard-Szenario"}</button>
          <button type="button" onClick={()=>setScenario("long")} className="min-h-11 rounded-full border border-[#E6E9EE] bg-white px-4 text-sm font-bold">{language === "CZ" ? "Delší cesta (60 km)" : "Längere Fahrt (60 km)"}</button>
          <button type="button" onClick={()=>setScenario("small")} className="min-h-11 rounded-full border border-[#E6E9EE] bg-white px-4 text-sm font-bold">{language === "CZ" ? "Menší nákup" : "Kleinerer Einkauf"}</button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#E6E9EE] bg-white p-4"><p className="text-xs font-bold text-[#5B6572]">{language === "CZ" ? "Vybrané kusy" : "Ausgewählte Stücke"}</p><p className="mt-1 text-2xl font-extrabold">{quantities.reduce((sum, qty) => sum + qty, 0)}</p></div>
          <div className="rounded-2xl border border-[#E6E9EE] bg-white p-4"><p className="text-xs font-bold text-[#5B6572]">CZ košík</p><p className="mt-1 text-lg font-extrabold sm:text-2xl">{formatAmount(result.czBasket,currency)}</p></div>
          <div className="rounded-2xl border border-[#E6E9EE] bg-white p-4"><p className="text-xs font-bold text-[#5B6572]">DE košík</p><p className="mt-1 text-lg font-extrabold sm:text-2xl">{formatAmount(result.deBasket,currency)}</p></div>
          <div className="col-span-2 rounded-2xl bg-[#141A21] p-4 text-white lg:col-span-1"><p className="text-xs font-bold text-[#E7EAF0]">{language === "CZ" ? "Aktuální rozdíl" : "Aktueller Unterschied"}</p><p className="mt-1 text-lg font-extrabold sm:text-2xl">{practicalTie ? (language === "CZ" ? "Vyrovnané" : "Gleich") : formatAmount(Math.abs(result.difference),currency)}</p></div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {[{title:language=== "CZ"?"Nákup v Česku (CZ)":"Einkauf in Tschechien (CZ)",better:czBetter,basket:result.czBasket,transport:result.czTransport,total:result.czTotal,date:"24. 11. 2026"},{title:language=== "CZ"?"Nákup v Bavorsku (DE)":"Einkauf in Bayern (DE)",better:deBetter,basket:result.deBasket,transport:result.deTransport,total:result.deTotal,date:"25. 11. 2026"}].map((card)=>{
            const isCz = card.title.includes("Česku") || card.title.includes("Tschechien");
            const route = tripType === "detour" ? (isCz ? (language === "CZ" ? "Zajížďka: 4 km celkem" : "Umweg: insgesamt 4 km") : (language === "CZ" ? `Zajížďka: ${distance} km celkem navíc` : `Umweg: zusätzlich ${distance} km`)) : (isCz ? (language === "CZ" ? "Cesta samostatně: 10 km tam i zpět" : "Separate Fahrt: 10 km hin und zurück") : (language === "CZ" ? `Cesta samostatně: ${distance} km tam i zpět` : `Separate Fahrt: ${distance} km hin und zurück`));
            return (
              <article key={card.title} className={`rounded-[24px] border-2 bg-white p-5 sm:p-6 ${card.better?"border-[#F42C52]":"border-[#E6E9EE]"}`}>
                <div className="flex items-center justify-between gap-3"><h3 className="text-lg font-extrabold">{card.title}</h3>{card.better&&<span className="rounded-full bg-[#FFF1F3] px-3 py-1 text-xs font-bold text-[#9E0F31]">{language=== "CZ"?"Výhodnější":"Günstiger"}</span>}</div>
                <p className="mt-4 text-sm text-[#5B6572]">{language=== "CZ"?"Trasa: ":"Route: "}{route}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-[#5B6572]">{language=== "CZ"?"Cena košíku":"Warenkorb"}</dt><dd className="mt-1 font-extrabold">{formatAmount(card.basket,currency)}</dd></div><div><dt className="text-[#5B6572]">{language=== "CZ"?"Odhad dopravy":"Fahrkosten"}</dt><dd className="mt-1 font-extrabold">{formatAmount(card.transport,currency)}</dd></div></dl>
                <p className="mt-4 text-xs text-[#5B6572]">{language=== "CZ"?"Datum ověření cen: ":"Preisstand: "}{card.date}</p>
              </article>
            );
          })}
        </div>

        <div aria-live="polite" className="mt-5 rounded-[24px] border border-[#E6E9EE] bg-white p-5 sm:p-6"><p className="text-xl font-extrabold">{verdict}</p>{!empty&&!practicalTie&&<p className="mt-3 text-[#4A5563]">{comparisonText}</p>}</div>
        <p className="mt-4 text-xs leading-5 text-[#5B6572]">{language=== "CZ"?"Modelové předpoklady: kurz 1 € = 25 Kč; nafta 37 Kč/l; spotřeba 6 l/100 km (2,22 Kč/km). Nejde o garanci úspory.":"Modellannahmen: Kurs 1 € = 25 Kč; Diesel 37 Kč/l; Verbrauch 6 l/100 km (2,22 Kč/km). Dies ist keine Spargarantie."}</p>
      </div>
    </section>
  );
}
