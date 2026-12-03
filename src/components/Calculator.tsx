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
  const czBetter = result.difference > 2;
  const deBetter = result.difference < -2;
  const practicalTie = Math.abs(result.difference) <= 2;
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
    : (empty ? "Fügen Sie mindestens einen Artikel in den Warenkorb" : practicalTie ? "Das Ergebnis je praktisch gleich" : czBetter ? `Günstiger je der Einkauf in Tschechien um ${formatAmount(Math.abs(result.difference), currency)}` : `Günstiger je der Einkauf in Bayern um ${formatAmount(Math.abs(result.difference), currency)}`);
  const basketDifference = Math.abs(result.czBasket - result.deBasket);
  const transportDifference = Math.abs(result.czTransport - result.deTransport);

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
            <div className="mt-4 divide-y divide-[#E6E9EE]">
              {visibleIndexes.map((index)=>{
                const product=PRODUCTS[index];
                const qty=quantities[index];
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
                        <button type="button" aria-label={`${language === "CZ" ? "Snížit množství" : "Menge reduzieren"}: ${product.name}`} onClick={()=>setQuantities(v=>v.map((n,i)=>i===index?Math.max(0,n-1):n))} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E9EE] text-xl font-bold hover:border-[#F42C52]">−</button>
                        <output className="w-8 text-center font-extrabold" aria-live="polite">{qty}</output>
                        <button type="button" aria-label={`${language === "CZ" ? "Zvýšit množství" : "Menge erhöhen"}: ${product.name}`} onClick={()=>setQuantities(v=>v.map((n,i)=>i===index?Math.min(9,n+1):n))} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E9EE] text-xl font-bold hover:border-[#F42C52]">+</button>
                      </div>
                    </div>
                    <div className="mt-3 flex justify-between rounded-xl bg-[#F7F8FA] px-3 py-2 text-sm sm:hidden"><span className="font-bold">CZ {czDisplay}</span><span className="text-[#5B6572]">DE {deDisplay}</span></div>
                    {qty>0 && index===2 && <div className="mt-3 rounded-xl border border-[#E6B800] bg-[#FFF8D6] px-3 py-2 text-sm font-bold text-[#6B5800]">{language === "CZ" ? "Upozornění na chybějící data" : "Warnung: Daten fehlen"}</div>}
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex justify-between rounded-xl bg-[#F7F8FA] p-4 text-sm sm:hidden">
              <div className="flex flex-col gap-1">
                <span className="font-bold">{language === "CZ" ? "Celkem v ČR" : "In Tschechien insgesamt"}</span>
                <span className="text-xs leading-5 text-[#5B6572]">{language === "CZ" ? "včetně DPH a poplatků" : "inkl. MwSt. a poplatků"}</span>
              </div>
              <p className="text-3xl font-extrabold tracking-[-0.03em]">{formatAmount(result.czTotal,currency)}</p>
            </div>
            <div className="mt-4 hidden rounded-xl border border-[#E6E9EE] bg-[#F7F8FA] p-4 text-sm sm:block">
              <div className="flex justify-between gap-2">
                <div className="flex-1">
                  <p className="text-xs font-bold text-[#5B6572]">{language === "CZ" ? "Košík v ČR" : "Warenkorb in Tschechien"}</p>
                  <p className="mt-1 text-sm font-extrabold">{formatAmount(result.czBasket,currency)}</p>
                </div>
                <div className="hidden flex-1 sm:block">
                  <p className="text-xs font-bold text-[#5B6572]">{language === "CZ" ? "Doprava v ČR" : "Transport in Tschechien"}</p>
                  <p className="mt-1 text-sm font-extrabold">{formatAmount(result.czTransport,currency)}</p>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-[#5B6572]">{language === "CZ" ? "Celkem v ČR" : "In Tschechien insgesamt"}</p>
                  <p className="mt-1 text-sm font-extrabold">{formatAmount(result.czTotal,currency)}</p>
                </div>
              </div>
            </div>
          </div>
          <aside className="rounded-[24px] border border-[#E6E9EE] bg-white p-4 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-extrabold">{language === "CZ" ? "Nastavení cesty" : "Reiseeinstellungen"}</h3>
              <div className="flex rounded-full border border-[#E6E9EE] p-1" aria-label="Zobrazený typ cesty">
                {(["separate","detour"] as const).map((item)=><button key={item} type="button" aria-pressed={tripType===item} onClick={()=>changeTrip(item)} className={`min-h-11 min-w-16 rounded-full px-4 text-sm font-bold ${tripType===item?"bg-[#141A21] text-white":"text-[#4A5563]"}`}>{item==="separate"?"Samostatně":"Zajížďka"}</button>)}
              </div>
            </div>
            <div className="mt-4 divide-y divide-[#E6E9EE]">
              <div className="py-4">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_180px_120px]">
                  <div className="min-w-0">
                    <p className="font-extrabold">{language === "CZ" ? "Vzdálenost k německé prodejně" : "Entfernung zum deutschen Geschäft"}</p>
                    <p className="mt-1 text-xs leading-5 text-[#5B6572]">{language === "CZ" ? "jedním směrem" : "einfach"}</p>
                  </div>
                  <div className="flex items-center justify-end gap-1">
                    <button type="button" aria-label={language === "CZ" ? "Snížit vzdálenost" : "Entfernung reduzieren"} onClick={()=>setDistance(v=>Math.max(tripType==="separate"?5:2,v-1))} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E9EE] text-xl font-bold hover:border-[#F42C52]">−</button>
                    <output className="w-8 text-center font-extrabold" aria-live="polite">{distance}</output>
                    <button type="button" aria-label={language === "CZ" ? "Zvýšit vzdálenost" : "Entfernung erhöhen"} onClick={()=>setDistance(v=>Math.min(tripType==="separate"?80:60,v+1))} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E9EE] text-xl font-bold hover:border-[#F42C52]">+</button>
                  </div>
                </div>
                <div className="mt-3 flex justify-between rounded-xl bg-[#F7F8FA] px-3 py-2 text-sm sm:hidden">
                  <span className="font-bold">{tripType==="separate"?5:2} km</span>
                  <span className="text-[#5B6572]">{distance} km</span>
                  <span className="font-bold">{tripType==="separate"?80:60} km</span>
                </div>
              </div>
              <div className="py-4">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_180px_120px]">
                  <div className="min-w-0">
                    <p className="font-extrabold">{language === "CZ" ? "Typ cesty" : "Reiseart"}</p>
                    <p className="mt-1 text-xs leading-5 text-[#5B6572]">{language === "CZ" ? "jednoduchá nebo tam a zpět" : "einfach oder hin und zurück"}</p>
                  </div>
                  <div className="flex items-center justify-end gap-1">
                    <button type="button" aria-label={language === "CZ" ? "Změnit typ cesty na tam a zpět" : "Reiseart auf Hin- und Rückfahrt ändern"} onClick={()=>setTripType("separate")} className={`flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E9EE] text-xl font-bold ${tripType==="separate"?"bg-[#F42C52] text-white":"hover:border-[#F42C52]"}`}>{tripType==="separate"?"✓":"↔"}</button>
                    <button type="button" aria-label={language === "CZ" ? "Změnit typ cesty na zajížďku" : "Reiseart auf Umweg ändern"} onClick={()=>setTripType("detour")} className={`flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E9EE] text-xl font-bold ${tripType==="detour"?"bg-[#F42C52] text-white":"hover:border-[#F42C52]"}`}>{tripType==="detour"?"✓":"➔"}</button>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#E6E9EE] bg-white p-4"><p className="text-xs font-bold text-[#5B6572]">{language === "CZ" ? "Vybrané kusy" : "Ausgewählte Stücke"}</p><p className="mt-1 text-2xl font-extrabold">{quantities.reduce((sum, qty) => sum + qty, 0)}</p></div>
          <div className="rounded-2xl border border-[#E6E9EE] bg-white p-4"><p className="text-xs font-bold text-[#5B6572]">CZ košík</p><p className="mt-1 text-lg font-extrabold sm:text-2xl">{formatAmount(result.czBasket,currency)}</p></div>
          <div className="rounded-2xl border border-[#E6E9EE] bg-white p-4"><p className="text-xs font-bold text-[#5B6572]">DE košík</p><p className="mt-1 text-lg font-extrabold sm:text-2xl">{formatAmount(result.deBasket,currency)}</p></div>
          <div className="col-span-2 rounded-2xl bg-[#141A21] p-4 text-white lg:col-span-1"><p className="text-xs font-bold text-[#E7EAF0]">{language === "CZ" ? "Aktuální rozdíl" : "Aktueller Unterschied"}</p><p className="mt-1 text-lg font-extrabold sm:text-2xl">{practicalTie ? (language === "CZ" ? "Vyrovnané" : "Gleich") : formatAmount(Math.abs(result.difference),currency)}</p></div>
        </div>

        <div className="sticky top-[72px] z-10 mt-4 grid gap-2 rounded-2xl border border-[#E6E9EE] bg-white p-2 shadow-[0_8px_24px_rgba(20,26,33,.06)] sm:grid-cols-[1fr_180px]">
          <div className="relative">
            <label className="sr-only" htmlFor="product-search">{language === "CZ" ? "Vyhledat položku" : "Produkt suchen"}</label>
            <input id="product-search" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder={language === "CZ" ? "Hledat položku, např. mléko…" : "Produkt suchen, z. B. Milch…"} className="h-12 w-full rounded-xl border border-[#E6E9EE] bg-[#F7F8FA] px-4 pr-11 text-sm font-semibold placeholder:text-[#5B6572]" />
            {search && <button type="button" aria-label={language === "CZ" ? "Vymazat hledání" : "Suche löschen"} onClick={()=>setSearch("")} className="absolute right-1.5 top-1.5 flex h-9 w-9 items-center justify-center rounded-full text-[#5B6572] hover:bg-white">×</button>}
          </div>
          <label className="sr-only" htmlFor="product-category">Kategorie</label>
          <select id="product-category" value={category} onChange={(e)=>setCategory(e.target.value)} className="h-12 rounded-xl border border-[#E6E9EE] bg-white px-3 text-sm font-semibold">
            {["Vše","Potraviny","Pečivo","Ovoce a zelenina","Nápoje","Snídaně","Sladkosti","Hygiena","Domácnost","Děti","Domácí mazlíci"].map((item)=><option key={item}>{item}</option>)}
          </select>
        </div>
        <div className="mt-2 flex items-center justify-between px-1 text-xs text-[#5B6572]"><span>{language === "CZ" ? `${visibleIndexes.length} položek` : `${visibleIndexes.length} Artikel`}</span>{category!=="Vše"&&<button type="button" onClick={()=>setCategory("Vše")} className="min-h-11 px-2 font-bold text-[#B3123A]">{language === "CZ" ? "Zrušit filtr" : "Filter löschen"}</button>}</div>
        <div className="mt-1 divide-y divide-[#E6E9EE]">
          {visibleIndexes.map((index)=>{
            const product=PRODUCTS[index];
            const qty=quantities[index];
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
                    <button type="button" aria-label={`${language === "CZ" ? "Snížit množství" : "Menge reduzieren"}: ${product.name}`} onClick={()=>setQuantities(v=>v.map((n,i)=>i===index?Math.max(0,n-1):n))} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E9EE] text-xl font-bold hover:border-[#F42C52]">−</button>
                    <output className="w-8 text-center font-extrabold" aria-live="polite">{qty}</output>
                    <button type="button" aria-label={`${language === "CZ" ? "Zvýšit množství" : "Menge erhöhen"}: ${product.name}`} onClick={()=>setQuantities(v=>v.map((n,i)=>i===index?Math.min(9,n+1):n))} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E9EE] text-xl font-bold hover:border-[#F42C52]">+</button>
                  </div>
                </div>
                <div className="mt-3 flex justify-between rounded-xl bg-[#F7F8FA] px-3 py-2 text-sm sm:hidden"><span className="font-bold">CZ {czDisplay}</span><span className="text-[#5B6572]">DE {deDisplay}</span></div>
                {qty>0 && index===2 && <div className="mt-3 rounded-xl border border-[#E6B800] bg-[#FFF8D6] px-3 py-2 text-sm font-bold text-[#6B5800]">{language === "CZ" ? "Upozornění na chybějící data" : "Warnung: Daten fehlen"}</div>}
              </div>
            );
          })}
        </div>
        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button type="button" onClick={()=>setScenario("default")} className="min-h-11 rounded-full border border-[#E6E9EE] bg-white px-4 text-sm font-bold hover:border-[#F42C52]">{language === "CZ" ? "Výchozí scénář" : "Standard-Szenario"}</button>
          <button type="button" onClick={()=>setScenario("long")} className="min-h-11 rounded-full border border-[#E6E9EE] bg-white px-4 text-sm font-bold hover:border-[#F42C52]">{language === "CZ" ? "Delší cesta (60 km)" : "Längere Fahrt (60 km)"}</button>
          <button type="button" onClick={()=>setScenario("small")} className="min-h-11 rounded-full border border-[#E6E9EE] bg-white px-4 text-sm font-bold hover:border-[#F42C52]">{language === "CZ" ? "Menší nákup" : "Kleinerer Einkauf"}</button>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {[{title:language==="CZ"?"Nákup v Česku (CZ)":"Einkauf in Tschechien (CZ)",better:czBetter,distance:"10 km jedním směrem",basket:result.czBasket,transport:result.czTransport,total:result.czTotal,date:"24. 11. 2026"},{title:language==="CZ"?"Nákup v Bavorsku (DE)":"Einkauf in Bayern (DE)",better:deBetter,distance:`${distance} km jedním směrem`,basket:result.deBasket,transport:result.deTransport,total:result.deTotal,date:"25. 11. 2026"}].map((card)=>{
            const route = tripType==="detour" ? (language==="CZ" ? (card.title.includes("Česku") ? "Zajížďka 4 km celkem" : `Zajížďka ${distance} km celkem navíc`) : (card.title.includes("Tschechien") ? "Umweg 4 km insgesamt" : `Zusätzlicher Umweg ${distance} km`)) : (language==="CZ" ? (card.title.includes("Česku") ? "Samostatná cesta: 10 km tam i zpět" : `Samostatná cesta: ${distance} km tam i zpět`) : (card.title.includes("Tschechien") ? "Hin- und Rückfahrt: 10 km" : `Hin- und Rückfahrt: ${distance} km`));
            return <article key={card.title} className={`rounded-[24px] border-2 bg-white p-5 sm:p-6 ${card.better?"border-[#F42C52]":"border-[#E6E9EE]"}`}><div className="flex items-center justify-between gap-3"><h3 className="text-lg font-extrabold">{card.title}</h3>{card.better&&<span className="rounded-full bg-[#FFF1F3] px-3 py-1 text-xs font-bold text-[#9E0F31]">{language==="CZ"?"Výhodnější":"Günstiger"}</span>}</div><p className="mt-4 text-sm text-[#5B6572]">{language==="CZ"?"Trasa: ":"Route: "}{route}</p><dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-[#5B6572]">{language==="CZ"?"Cena košíku":"Warenkorb"}</dt><dd className="mt-1 font-extrabold">{formatAmount(card.basket,currency)}</dd></div><div><dt className="text-[#5B6572]">{language==="CZ"?"Odhad dopravy":"Fahrkosten"}</dt><dd className="mt-1 font-extrabold">{formatAmount(card.transport,currency)}</dd></div></dl><p className="mt-4 text-xs text-[#5B6572]">{language==="CZ"?"Datum ověření cen: ":"Preisstand: "}{card.date}</p><p className="mt-5 border-t border-[#E6E9EE] pt-4 text-sm font-medium text-[#4A5563]">{language==="CZ"?"Zajížďka se vyplatí při nákupu nad 200 €":"Umweg lohnt sich bei einem Einkauf über 200 €"}.</p></article>;
          })}
        </div>

        <div aria-live="polite" className="mt-5 rounded-[24px] border border-[#E6E9EE] bg-white p-5 sm:p-6"><p className="text-xl font-extrabold">{verdict}</p>{!empty&&!practicalTie&&<p className="mt-3 text-[#4A5563]">{language==="CZ"?`zahraniční košík je o ${formatAmount(basketDifference,currency)} levnější, doprava vychází o ${formatAmount(transportDifference,currency)} víc, výsledný rozdíl ${formatAmount(Math.abs(result.difference),currency)}`:`Der Warenkorb im Ausland ist um ${formatAmount(basketDifference,currency)} günstiger, die Fahrkosten sind um ${formatAmount(transportDifference,currency)} höher, der Gesamtunterschied beträgt ${formatAmount(Math.abs(result.difference),currency)}`}</p>}</div>
        <p className="mt-4 text-xs leading-5 text-[#5B6572]">{language=== "CZ"?"Modelové předpoklady: kurz 1 € = 25 Kč; nafta 37 Kč/l; spotřeba 6 l/100 km (2,22 Kč/km). Podmínky slev: věrnostní karta nebo akční cena se u položek uvádí zvlášť. Nejde o garanci úspory.":"Modellannahmen: Kurs 1 € = 25 Kč; Diesel 37 Kč/l; Verbrauch 6 l/100 km (2,22 Kč/km). Rabattbedingungen: Kundenkarte nebo Aktionspreis werden bei den Artikeln angegeben. Dies ist keine Spargarantie."}</p>
      </div>
    </section>
  );
}
