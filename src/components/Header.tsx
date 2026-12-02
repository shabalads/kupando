"use client";

import { useState } from "react";
import Logo from "./Logo";
import { useLanguage } from "./LanguageProvider";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-[#E6E9EE] bg-white/95 backdrop-blur">
      {language === "DE" && (
        <div className="bg-[#FFF1F3] px-4 py-2 text-center text-xs font-semibold text-[#9E0F31]">
          {language === "DE" ? "Vorschau der Anwendung: Die deutsche Benutzeroberfläche wird Teil des Piloten sein." : "Náhled aplikace: německé rozhraní (DE) bude součástí pilotu."}
        </div>
      )}
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a href="#" aria-label="Kupando – domů" className="shrink-0"><Logo /></a>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Hlavní navigace">
          <a className="text-sm font-semibold text-[#4A5563] hover:text-[#E0204A]" href="#jak">{language === "CZ" ? "Jak to funguje" : "So funktioniert es"}</a>
          <a className="text-sm font-semibold text-[#4A5563] hover:text-[#E0204A]" href="#priklad">{language === "CZ" ? "Modelový příklad" : "Modellbeispiel"}</a>
          <a className="text-sm font-semibold text-[#4A5563] hover:text-[#E0204A]" href="#pilot">{language === "CZ" ? "Plán pilotu" : "Pilotplan"}</a>
          <a className="text-sm font-semibold text-[#4A5563] hover:text-[#E0204A]" href="#faq">{language === "CZ" ? "Časté dotazy" : "Häufige Fragen"}</a>
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden rounded-full border border-[#E6E9EE] p-1 sm:flex" aria-label="Jazykové rozhraní">
            {(["CZ", "DE"] as const).map((item) => (
              <button key={item} type="button" aria-pressed={language === item} onClick={() => setLanguage(item)} className={`h-9 min-w-10 rounded-full px-3 text-xs font-bold ${language === item ? "bg-[#141A21] text-white" : "text-[#4A5563]"}`}>{item}</button>
            ))}
          </div>
          <a href="#zapojit" className="hidden min-h-11 items-center justify-center rounded-full bg-[#E0204A] px-4 text-sm font-bold text-white hover:bg-[#C2153B] sm:flex">{language === "CZ" ? "Zapojit se do pilotu" : "Am Pilot teilnehmen"}</a>
          <button type="button" aria-label={open ? "Zavřít menu" : "Otevřít menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E9EE] lg:hidden">
            <span className="flex flex-col gap-1.5"><span className="block h-0.5 w-5 bg-[#141A21]"/><span className="block h-0.5 w-5 bg-[#141A21]"/><span className="block h-0.5 w-5 bg-[#141A21]"/></span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-[#E6E9EE] px-4 py-4 lg:hidden" aria-label="Mobilní navigace">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {(language === "CZ" ? [['Jak to funguje','jak'],['Modelový příklad','priklad'],['Plán pilotu','pilot'],['Časté dotazy','faq']] : [['So funktioniert es','jak'],['Modellbeispiel','priklad'],['Pilotplan','pilot'],['Häufige Fragen','faq']]).map(([label, id]) => <a key={id} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-xl px-3 font-semibold text-[#4A5563] hover:bg-[#F7F8FA]" href={`#${id}`}>{label}</a>)}
            <div className="mt-2 flex items-center justify-between">
              <div className="flex rounded-full border border-[#E6E9EE] p-1">{(["CZ","DE"] as const).map((item)=><button type="button" key={item} aria-pressed={language===item} onClick={()=>setLanguage(item)} className={`h-9 min-w-11 rounded-full text-xs font-bold ${language===item?"bg-[#141A21] text-white":"text-[#4A5563]"}`}>{item}</button>)}</div>
              <a onClick={() => setOpen(false)} href="#zapojit" className="flex min-h-11 items-center rounded-full bg-[#E0204A] px-4 text-sm font-bold text-white">{language === "CZ" ? "Zapojit se do pilotu" : "Am Pilot teilnehmen"}</a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
