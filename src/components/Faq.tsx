"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

const questions = [
  ["Jak Kupando počítá náklady na cestu?", "U samostatného nákupu počítáme cestu tam i zpět. Pokud už cestu máte naplánovanou, započítáváme pouze náklady na zajížďku k německé nebo české prodejně."],
  ["Odkud berete ceny a jak poznám, že jsou aktuální?", "Ceny budou ověřovat připravovaný datový tým a model pilotu. U produktu se zobrazí datum posledního ověření i podmínky slev. Pokud údaj nebude dostupný, aplikace to jasně oznámí."],
  ["Je používání aplikace zdarma?", "Základní používání Kupando bude zdarma. Další příjmy se plánují z reklamy a jasně označených sponzorovaných nabídek, které neovlivní výhodnost nákupu."],
  ["Kdy bude aplikace dostupná?", "Kupando je nyní ve fázi návrhu a přípravy pilotu na česko-bavorském pomezí. Konkrétní datum spuštění zatím neuvádíme."],
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const { language } = useLanguage();
  const translatedQuestions = language === "CZ" ? questions : [
    ["Wie berechnet Kupando die Fahrtkosten?", "Bei einem separaten Einkauf rechnen wir die Fahrt hin und zurück. Bei einer geplanten Fahrt wird nur der Umweg zum Geschäft berücksichtigt."],
    ["Woher kommen die Preise und wie aktuell sind sie?", "Die Preise werden im Pilotmodell geprüft. Zu jedem Produkt werden das Prüfdatum und Rabattbedingungen angezeigt. Fehlende Angaben werden klar ausgewiesen."],
    ["Ist die Nutzung kostenlos?", "Die Grundfunktionen von Kupando sollen kostenlos sein. Werbeeinnahmen und gekennzeichnete Sponsorangebote beeinflussen weder Rangfolge noch Vorteilberechnung."],
    ["Wann wird die App verfügbar sein?", "Kupando befindet sich in der Entwurfs- und Pilotvorbereitungsphase im tschechisch-bayerischen Grenzgebiet. Ein genauer Starttermin steht noch nicht fest."],
  ];

  return (
    <section id="faq" className="bg-[#F7F8FA] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-sm font-extrabold uppercase tracking-[.12em] text-[#E0204A]">{language === "CZ" ? "Časté dotazy" : "Häufige Fragen"}</p>
        <h2 className="mt-3 text-center text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">{language === "CZ" ? "Co potřebujete vědět" : "Was Sie wissen sollten"}</h2>
        <div className="mt-8 divide-y divide-[#E6E9EE] rounded-[24px] border border-[#E6E9EE] bg-white px-5 sm:px-6">
          {translatedQuestions.map(([question,answer],index)=><div key={question}><button type="button" aria-expanded={open===index} onClick={()=>setOpen(open===index?null:index)} className="flex min-h-[72px] w-full items-center justify-between gap-4 text-left font-extrabold"><span>{question}</span><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF1F3] text-xl text-[#E0204A]">{open===index?"−":"+"}</span></button>{open===index&&<p className="pb-5 pr-10 leading-7 text-[#4A5563]">{answer}</p>}</div>)}
        </div>
      </div>
    </section>
  );
}
