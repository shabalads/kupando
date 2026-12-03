const PILOT_FACTS = [
  { value: "50–100", label: "dobře porovnatelných produktů" },
  { value: "2–4", label: "konkrétní prodejny v CZ a DE" },
  { value: "CZ + DE", label: "mobilní webová aplikace" },
];

export default function PilotInfo() {
  return (
    <section id="pilot" aria-labelledby="pilot-title" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-extrabold uppercase tracking-[.12em] text-brand">Příprava pilotu a transparentnost</p>
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
          <div className="rounded-[28px] bg-surface p-5 ring-1 ring-inset ring-line sm:p-8">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-body ring-1 ring-inset ring-line">
              Aktuální fáze: <span className="text-brand-800">návrh a příprava pilotu</span>
            </p>
            <h2 id="pilot-title" className="mt-5 max-w-2xl text-3xl sm:text-4xl">
              Pilot začne v malém, aby data byla spolehlivá
            </h2>

            <dl className="mt-8 grid gap-3 sm:grid-cols-3">
              {PILOT_FACTS.map((fact) => (
                <div key={fact.label} className="rounded-2xl bg-white p-4 ring-1 ring-inset ring-line sm:p-5">
                  <dt className="sr-only">{fact.label}</dt>
                  <dd className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{fact.value}</dd>
                  <dd className="mt-1 text-sm leading-5 text-body">{fact.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-lg">Hlavní výzva: data</h3>
                <p className="mt-2 leading-7 text-body">
                  Rozhodují spolehlivé a aktuální ceny. Statistiky jako Eurostat nestačí – ukazují průměry, ne cenu
                  konkrétního košíku v konkrétní den. Pilot proto stojí na vlastním ověřování cen ve vybraných prodejnách
                  a na jasném označení chybějících údajů.
                </p>
              </div>
              <div>
                <h3 className="text-lg">Čím se liší</h3>
                <p className="mt-2 leading-7 text-body">
                  Slevové agregátory (např. Kupi.cz) a lokální srovnávače (např. Cenito) řeší jednu zemi. Kupando
                  porovná jeden nákupní seznam na obou stranách hranice, automaticky převede CZK a EUR a započítá reálné
                  náklady na cestu nebo zajížďku.
                </p>
              </div>
            </div>
          </div>

          <aside aria-labelledby="ferovost-title" className="on-dark flex flex-col rounded-[28px] bg-ink p-5 text-white sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-coral">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0L5 7Zm14 0-3 7a3.5 3.5 0 0 0 6 0l-3-7ZM8 21h8" />
              </svg>
            </span>
            <h2 id="ferovost-title" className="mt-5 text-2xl text-white sm:text-3xl">
              Férovost a financování
            </h2>
            <ul className="mt-6 space-y-5 text-on-dark">
              <li>
                <p className="font-bold text-white">Základní používání zdarma</p>
                <p className="mt-1 leading-7">Porovnání košíku bude v základní verzi zdarma.</p>
              </li>
              <li>
                <p className="font-bold text-white">Reklama jasně označená</p>
                <p className="mt-1 leading-7">
                  Provoz se má postupně financovat z reklamy a jasně označených sponzorovaných nabídek.
                </p>
              </li>
            </ul>
            <p className="mt-auto rounded-2xl bg-white/5 p-5 pt-5 text-sm leading-6 ring-1 ring-inset ring-white/15 lg:mt-8">
              <strong className="block text-white">Sponzoring nikdy neovlivní výsledek</strong>
              <span className="text-on-dark">Pořadí ani výpočet výhodnosti se nedají koupit – rozhoduje jen celková částka.</span>
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
