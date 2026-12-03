const STEPS = [
  {
    title: "Sestavíte nákupní seznam",
    text: "Vyberete položky a množství, které opravdu chcete koupit.",
  },
  {
    title: "Zadáte výchozí bod a typ cesty",
    text: "Samostatný nákup se počítá tam i zpět. Pokud už cestu kolem máte naplánovanou, jen zajížďka.",
  },
  {
    title: "Porovnáme košík v CZ a DE obchodech",
    text: "Převedeme EUR a CZK, ukážeme datum ověření ceny a podmínky slev. Když nějaký údaj chybí, jasně na to upozorníme.",
  },
  {
    title: "Vidíte celkovou částku",
    text: "Cena košíku + odhad dopravy = celková částka pro obě varianty vedle sebe.",
  },
];

export default function HowItWorks() {
  return (
    <section id="jak" aria-labelledby="jak-title" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-extrabold uppercase tracking-[.12em] text-brand">Jak Kupando funguje</p>
        <h2 id="jak-title" className="mt-3 max-w-2xl text-3xl sm:text-4xl">
          Od nákupního seznamu k celkové částce ve čtyřech krocích
        </h2>
        <div className="relative mt-12">
          <div aria-hidden="true" className="absolute left-6 right-6 top-11 hidden h-px bg-gradient-to-r from-coral/50 via-line to-line lg:block" />
          <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative rounded-[22px] bg-white p-6 ring-1 ring-inset ring-line">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-white ring-4 ring-white">
                {index + 1}
              </span>
              <h3 className="mt-5 text-lg">{step.title}</h3>
              <p className="mt-2 leading-7 text-body">{step.text}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
