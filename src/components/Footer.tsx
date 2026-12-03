import Logo from "./Logo";

const LINKS = [
  { href: "#jak", label: "Jak to funguje" },
  { href: "#priklad", label: "Modelový příklad" },
  { href: "#pilot", label: "Plán pilotu" },
  { href: "#faq", label: "Časté dotazy" },
  { href: "#zapojit", label: "Zapojit se do pilotu" },
];

export default function Footer() {
  return (
    <footer className="on-dark bg-ink px-4 pb-10 pt-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <Logo onDark className="h-14 w-auto" />
            <p className="mt-5 max-w-md text-sm leading-6 text-on-dark">
              Kupando je připravovaná mobilní webová aplikace pro česko-bavorské příhraničí. Porovná celý nákupní seznam
              v Česku a v Bavorsku, převede měny a připočítá náklady na cestu.
            </p>
          </div>
          <nav aria-label="Odkazy v patičce">
            <p className="text-xs font-bold uppercase tracking-[.12em] text-on-dark">Na této stránce</p>
            <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="flex min-h-11 items-center text-sm font-semibold text-white transition-colors hover:text-brand-100">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-5 text-on-dark">
          <p>
            Kupando je připravovaná služba ve fázi návrhu a přípravy pilotu. Všechny ceny a výpočty na této stránce jsou
            modelové příklady bez garance úspory.
          </p>
          <p className="mt-2">© 2026 Kupando</p>
        </div>
      </div>
    </footer>
  );
}
