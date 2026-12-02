import I18nText from "./I18nText";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-[#E6E9EE] bg-[#141A21] px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-start">
          <div>
            <Logo footer />
            <p className="mt-4 max-w-md text-sm leading-6 text-[#E7EAF0]">
              <I18nText cz="Kupando porovnává konkrétní nákupní seznamy v Česku a Bavorsku a připočítává reálné náklady na cestu." de="Kupando vergleicht konkrete Einkaufslisten in Tschechien und Bayern und berücksichtigt reale Fahrtkosten." />
            </p>
          </div>
          <nav
            aria-label="Patička"
            className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm font-bold sm:grid-cols-4"
          >
            <a className="hover:text-[#FFE3E9]" href="#jak">
              <I18nText cz="Jak to funguje" de="So funktioniert es" />
            </a>
            <a className="hover:text-[#FFE3E9]" href="#priklad">
              <I18nText cz="Modelový příklad" de="Modellbeispiel" />
            </a>
            <a className="hover:text-[#FFE3E9]" href="#pilot">
              <I18nText cz="Plán pilotu" de="Pilotplan" />
            </a>
            <a className="hover:text-[#FFE3E9]" href="#faq">
              <I18nText cz="Časté dotazy" de="Häufige Fragen" />
            </a>
          </nav>
        </div>
        <p className="mt-8 border-t border-white/10 pt-6 text-xs leading-5 text-[#E7EAF0]">
          <I18nText cz="Kupando je připravovaná služba ve fázi návrhu a přípravy pilotu. Uvedené ceny jsou modelové příklady bez garance úspory a nejedná se o nabídku k nákupu." de="Kupando ist ein in Vorbereitung befindlicher Dienst in der Entwurfs- und Pilotvorbereitungsphase. Die Preise sind Modellbeispiele ohne Spargarantie und stellen kein Kaufangebot dar." />
        </p>
      </div>
    </footer>
  );
}
