"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

type Language = "CZ" | "DE";

const NAV = [
  { href: "#jak", label: "Jak to funguje" },
  { href: "#priklad", label: "Modelový příklad" },
  { href: "#pilot", label: "Plán pilotu" },
  { href: "#faq", label: "Časté dotazy" },
] as const;

function LanguageToggle({ language, onChange }: { language: Language; onChange: (language: Language) => void }) {
  return (
    <div role="group" aria-label="Jazyk rozhraní" className="flex rounded-full bg-surface p-1 ring-1 ring-inset ring-line">
      {(["CZ", "DE"] as const).map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={language === item}
          onClick={() => onChange(item)}
          className={`min-h-11 min-w-11 rounded-full px-3 text-xs font-bold transition-colors ${
            language === item ? "bg-ink text-white shadow-sm" : "text-body hover:text-ink"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<Language>("CZ");
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Zvýraznění sekce, ve které se uživatel právě nachází.
  useEffect(() => {
    const sections = NAV.map(({ href }) => document.querySelector(href)).filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-shadow ${
        scrolled ? "border-line shadow-[0_6px_24px_-12px_rgba(20,26,33,.18)]" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <a href="#" aria-label="Kupando – na začátek stránky" className="shrink-0 rounded-lg">
          <Logo priority className="h-11 w-auto sm:h-14" />
        </a>

        <nav aria-label="Hlavní navigace" className="hidden items-center gap-1 lg:flex">
          {NAV.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
              className={`flex min-h-11 items-center rounded-full px-3.5 text-sm font-semibold transition-colors ${
                active === href ? "bg-brand-50 text-brand-800" : "text-body hover:bg-surface hover:text-ink"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageToggle language={language} onChange={setLanguage} />
          </div>
          <a
            href="#zapojit"
            className="flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-brand px-4 text-[13px] font-bold text-white transition-colors hover:bg-brand-hover sm:px-5 sm:text-sm"
          >
            Zapojit se do pilotu
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Zavřít menu" : "Otevřít menu"}
            aria-expanded={menuOpen}
            aria-controls="mobilni-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-inset ring-line transition-colors hover:bg-surface lg:hidden"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="mobilni-menu"
        aria-label="Mobilní navigace"
        hidden={!menuOpen}
        className="border-t border-line bg-white px-4 pb-5 pt-3 sm:px-6 lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col gap-1">
          {NAV.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center rounded-xl px-3 font-semibold text-ink hover:bg-surface"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-3 flex max-w-7xl items-center justify-between gap-3 border-t border-line pt-4 sm:hidden">
          <span className="text-sm font-semibold text-body">Jazyk rozhraní</span>
          <LanguageToggle language={language} onChange={setLanguage} />
        </div>
      </nav>

      {language === "DE" && (
        <div role="status" className="border-t border-brand-100 bg-brand-50 px-4 py-2 text-brand-800 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs font-semibold sm:text-sm">
            <p>
              <strong>Náhled aplikace:</strong> německé rozhraní (DE) bude součástí pilotu. Tato ukázka je zatím jen v češtině.
            </p>
            <button
              type="button"
              onClick={() => setLanguage("CZ")}
              className="-my-2 min-h-11 rounded-full px-2 underline underline-offset-2 hover:text-brand-700"
            >
              Zpět na CZ
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
