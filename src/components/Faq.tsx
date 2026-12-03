"use client";

import { useId, useState } from "react";

const QUESTIONS = [
  {
    question: "Jak Kupando počítá náklady na cestu?",
    answer:
      "Záleží na typu cesty. Když jedete jen nakoupit, počítá se cesta tam i zpět. Když už cestu kolem máte naplánovanou (třeba z práce nebo na výlet), počítají se jen kilometry navíc za zajížďku. Ukázka na této stránce počítá modelově 6 Kč za km – palivo (nafta ≈ 42 Kč/l při spotřebě 6 l/100 km, tedy asi 2,50 Kč/km) plus opotřebení auta. V kalkulačce si můžete přepnout i výpočet jen za palivo.",
  },
  {
    question: "Odkud berete ceny a jak poznám, že jsou aktuální?",
    answer:
      "V pilotu budeme ceny ve vybraných prodejnách ověřovat sami. U každé ceny uvidíte datum posledního ověření a podmínky slevy, například věrnostní kartu. Když údaj chybí nebo není ověřený, aplikace to jasně oznámí.",
  },
  {
    question: "Je používání aplikace zdarma?",
    answer:
      "Ano, základní verze bude zdarma. Později ji má financovat reklama a jasně označené sponzorované nabídky – ty nikdy neovlivní pořadí ani výpočet výhodnosti.",
  },
  {
    question: "Kdy bude aplikace dostupná?",
    answer:
      "Kupando je ve fázi návrhu a přípravy pilotu na česko-bavorském pomezí. Konkrétní datum spuštění zatím neuvádíme. Pokud chcete vědět o spuštění pilotu, zanechte nám níže e-mail.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-surface px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-sm font-extrabold uppercase tracking-[.12em] text-brand">Časté dotazy</p>
        <h2 id="faq-title" className="mt-3 text-center text-3xl sm:text-4xl">
          Na co se nejčastěji ptáte
        </h2>
        <div className="mt-10 divide-y divide-line rounded-[24px] bg-white px-4 ring-1 ring-inset ring-line sm:px-6">
          {QUESTIONS.map((item, index) => {
            const isOpen = open === index;
            const buttonId = `${baseId}-q${index}`;
            const panelId = `${baseId}-a${index}`;
            return (
              <div key={item.question}>
                <h3 className="text-base">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left font-bold text-ink"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                        isOpen ? "rotate-45 bg-brand text-white" : "bg-brand-50 text-brand"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-2 leading-7 text-body sm:pr-12">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
