import Badge from "./Badge";
import I18nText from "./I18nText";

export default function Hero() {
  return (
    <section className="overflow-hidden border-b border-[#E6E9EE] bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:py-24">
        <div>
          <span className="inline-flex rounded-full bg-[#FFF1F3] px-3 py-2 text-xs font-bold text-[#9E0F31]">
            <I18nText cz="Připravovaná služba • Česko-bavorské příhraničí" de="In Vorbereitung • Tschechisch-bayerisches Grenzgebiet" />
          </span>
          <h1 className="mt-6 max-w-3xl text-[clamp(2.25rem,6vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#141A21]">
            <I18nText cz="Vyplatí se nákup doma, nebo za hranicemi? Spočítejte si celý košík i s cestou." de="Lohnt sich Einkaufen daheim oder im Ausland? Berechnen Sie den gesamten Warenkorb inklusive Fahrt." />
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4A5563]">
            <I18nText cz="Kupando porovná váš nákupní seznam v českých a bavorských prodejnách, převede měny a připočítá náklady na dopravu. Zjistěte dřív, než nastartujete." de="Kupando vergleicht Ihre Einkaufsliste in tschechischen und bayerischen Geschäften, rechnet Währungen um und addiert Fahrtkosten. Finden Sie es heraus, bevor Sie losfahren." />
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#priklad"
              className="flex min-h-12 items-center justify-center rounded-full bg-[#E0204A] px-6 text-sm font-bold text-white hover:bg-[#C2153B]"
            >
              <I18nText cz="Vyzkoušet modelový výpočet" de="Modellberechnung ausprobieren" />
            </a>
            <a
              href="#zapojit"
              className="flex min-h-12 items-center justify-center rounded-full border border-[#E6E9EE] bg-white px-6 text-sm font-bold text-[#141A21] hover:border-[#F42C52]"
            >
              <I18nText cz="Sledovat spuštění pilotu" de="Pilotstart verfolgen" />
            </a>
          </div>
          <p className="mt-4 text-xs text-[#5B6572]">
            <I18nText cz="Služba je ve fázi návrhu a přípravy pilotu. Ceny a výpočty jsou ilustrativní." de="Der Dienst befindet sich in der Entwurfs- und Pilotvorbereitungsphase. Preise und Berechnungen sind illustrative Beispiele." />
          </p>
        </div>
        <div className="relative">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#FFE3E9] blur-3xl" />
          <div className="relative rounded-[28px] border border-[#E6E9EE] bg-[#F7F8FA] p-3 shadow-[0_20px_60px_rgba(20,26,33,.08)] sm:p-5">
            <div className="flex flex-wrap gap-2">
              <Badge type="preview" />
              <Badge type="model" />
            </div>
            <div className="mt-4 rounded-[22px] border border-[#E6E9EE] bg-white p-4 sm:p-6">
              <p className="text-sm font-bold text-[#4A5563]">
                <I18nText cz="Srovnání celkové ceny" de="Vergleich des Gesamtpreises" />
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E6E9EE] p-4">
                  <p className="text-sm font-bold">
                    <I18nText cz="Nákup v Česku" de="Einkauf in Tschechien" />
                  </p>
                  <p className="mt-3 text-sm text-[#5B6572]">
                    <I18nText cz="Košík 1 342 Kč" de="Warenkorb 1 342 Kč" />
                  </p>
                  <p className="text-sm text-[#5B6572]">
                    <I18nText cz="+ doprava 120 Kč" de="+ Fahrt 120 Kč" />
                  </p>
                  <p className="mt-4 text-2xl font-extrabold">1 462 Kč</p>
                </div>
                <div className="rounded-2xl border-2 border-[#F42C52] p-4">
                  <div className="flex justify-between gap-2">
                    <p className="text-sm font-bold">
                      <I18nText cz="Nákup v Bavorsku" de="Einkauf in Bayern" />
                    </p>
                    <span className="rounded-full bg-[#FFF1F3] px-2 py-1 text-xs font-bold text-[#9E0F31]">
                      <I18nText cz="Výhodnější" de="Günstiger" />
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[#5B6572]">
                    <I18nText cz="Košík 1 042 Kč" de="Warenkorb 1 042 Kč" />
                  </p>
                  <p className="text-sm text-[#5B6572]">
                    <I18nText cz="+ doprava 300 Kč" de="+ Fahrt 300 Kč" />
                  </p>
                  <p className="mt-4 text-2xl font-extrabold">1 342 Kč</p>
                </div>
              </div>
              <p className="mt-4 rounded-xl bg-[#FFF1F3] px-4 py-3 text-sm font-bold text-[#9E0F31]">
                <I18nText cz="Modelový rozdíl po započtení cesty: 120 Kč" de="Modellunterschied nach Berücksichtigung der Fahrt: 120 Kč" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
