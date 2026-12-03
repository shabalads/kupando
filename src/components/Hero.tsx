import Badge from "./Badge";
import { calculate, formatCzk, formatKm, SCENARIOS } from "@/lib/calculator";

// Ukázka v hero se počítá stejnou funkcí jako kalkulačka, aby čísla nikdy nerozjela.
const { quantities, tripType, distanceKm } = SCENARIOS.default;
const demo = calculate(quantities, tripType, distanceKm);

const variants = [
  { country: "CZ", title: "Nákup v Česku", basket: demo.czBasket, transport: demo.czTransport, total: demo.czTotal, better: demo.winner === "CZ" },
  { country: "DE", title: "Nákup v Bavorsku", basket: demo.deBasket, transport: demo.deTransport, total: demo.deTotal, better: demo.winner === "DE" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-100/70 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-800 ring-1 ring-inset ring-brand-100">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-coral" />
            </span>
            Připravovaná služba • Česko-bavorské příhraničí
          </p>
          <h1 className="mt-6 text-[clamp(2.1rem,6.2vw,4.1rem)] leading-[1.04] tracking-[-0.04em]">
            Vyplatí se nákup doma, nebo za hranicemi?{" "}
            <span className="text-brand">Spočítejte si celý košík i&nbsp;s&nbsp;cestou.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-body">
            Kupando porovná váš nákupní seznam v českých a bavorských prodejnách, převede měny a připočítá náklady na
            dopravu. Zjistěte dřív, než nastartujete.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#priklad"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(224,32,74,.7)] transition hover:bg-brand-hover"
            >
              Vyzkoušet modelový výpočet
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14m-6-6 6 6 6-6" />
              </svg>
            </a>
            <a
              href="#zapojit"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-bold text-ink ring-1 ring-inset ring-line transition hover:ring-coral"
            >
              Sledovat spuštění pilotu
            </a>
          </div>
          <p className="mt-5 max-w-lg text-sm leading-6 text-muted">
            Kupando je zatím ve fázi návrhu a přípravy pilotu. Všechny ceny a výpočty na této stránce jsou ilustrativní.
          </p>
        </div>

        <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="rounded-[28px] bg-surface p-3 ring-1 ring-inset ring-line shadow-[0_30px_80px_-30px_rgba(20,26,33,.25)] sm:p-4">
            <div className="flex flex-wrap gap-2 px-1 pb-3 pt-1">
              <Badge type="preview" />
              <Badge type="model" />
            </div>
            <div className="rounded-[22px] bg-white p-4 ring-1 ring-inset ring-line sm:p-5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-bold text-ink">Srovnání celkové ceny</p>
                <p className="text-xs text-muted">{demo.itemCount} položek • {formatKm(distanceKm)} k prodejně v DE</p>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {variants.map((variant) => (
                  <div
                    key={variant.country}
                    className={`rounded-2xl p-4 ${variant.better ? "bg-brand-50/50 ring-2 ring-inset ring-coral" : "ring-1 ring-inset ring-line"}`}
                  >
                    <div className="flex min-h-7 items-center justify-between gap-2">
                      <p className="text-sm font-bold">{variant.title}</p>
                      {variant.better && (
                        <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-bold text-white">Výhodnější</span>
                      )}
                    </div>
                    <dl className="mt-3 space-y-1 text-sm text-body tabular">
                      <div className="flex justify-between gap-2">
                        <dt>Košík</dt>
                        <dd>{formatCzk(variant.basket)}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt>+ doprava</dt>
                        <dd>{formatCzk(variant.transport)}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-2 border-t border-line pt-2">
                        <dt className="font-semibold text-ink">Celkem</dt>
                        <dd className="text-2xl font-extrabold tracking-tight text-ink">{formatCzk(variant.total)}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
              <p className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm font-bold text-brand-800">
                Modelový rozdíl po započtení cesty: {formatCzk(Math.abs(demo.difference))}
              </p>
            </div>
          </div>
          <figcaption className="sr-only">
            Náhled aplikace s modelovým příkladem: nákup v Česku vychází na {formatCzk(demo.czTotal)}, v Bavorsku na{" "}
            {formatCzk(demo.deTotal)}.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
