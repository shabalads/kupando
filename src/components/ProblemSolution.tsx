const ICON_PATHS = {
  list: "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",
  route: "M6 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm12-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM8.5 16.5h6a3 3 0 0 0 0-6h-5a3 3 0 0 1 0-6h6",
  currency: "M7 7h10l-3-3m3 13H7l3 3M4 12h16",
} as const;

function Icon({ type }: { type: keyof typeof ICON_PATHS }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={ICON_PATHS[type]} />
    </svg>
  );
}

const PILLARS = [
  {
    icon: "list",
    title: "Celý nákupní seznam, ne jen jednotlivé akce",
    text: "Porovnává se konkrétní košík s množstvím, které opravdu kupujete. Jedna výhodná položka nerozhoduje.",
  },
  {
    icon: "route",
    title: "Reálné náklady na cestu",
    text: "Samostatný nákup znamená cestu tam i zpět. Když už kolem jedete, počítá se jen zajížďka.",
  },
  {
    icon: "currency",
    title: "Férové porovnání v jedné měně",
    text: "Ceny v CZK i EUR se převedou do jedné měny, takže obě varianty vidíte vedle sebe bez počítání.",
  },
] as const;

export default function ProblemSolution() {
  return (
    <section aria-labelledby="proc-title" className="bg-surface px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[.12em] text-brand">Proč nestačí jen sledovat slevy</p>
            <h2 id="proc-title" className="mt-3 text-3xl sm:text-4xl">
              Levnější máslo v letáku ještě neznamená levnější nákup
            </h2>
          </div>
          <p className="text-lg leading-8 text-body">
            Akce v bavorském letáku může vypadat lákavě. Jenže pokud za cestu zaplatíte na palivu víc, než na nákupu
            ušetříte, výsledek je dražší. Kupando proto nepředpokládá, že je jedna země vždy levnější – rozhoduje cena
            celého košíku včetně cesty.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {PILLARS.map((pillar, index) => (
            <li
              key={pillar.title}
              className="group rounded-[22px] bg-white p-6 ring-1 ring-inset ring-line transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(20,26,33,.35)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-coral transition-colors group-hover:bg-brand-100">
                  <Icon type={pillar.icon} />
                </span>
                <span className="text-sm font-extrabold text-brand-700 tabular" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-6 text-xl">{pillar.title}</h3>
              <p className="mt-3 leading-7 text-body">{pillar.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
