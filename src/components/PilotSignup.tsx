"use client";

import { useRef, useState, type FormEvent } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REGIONS = ["Plzeňský kraj", "Jihočeský kraj", "Karlovarský kraj", "Bavorsko"];

export default function PilotSignup() {
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!value) {
      setError("Vyplňte prosím e-mail.");
      emailRef.current?.focus();
      return;
    }
    if (!EMAIL_PATTERN.test(value)) {
      setError("Zadejte e-mail ve tvaru jmeno@domena.cz.");
      emailRef.current?.focus();
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const reset = () => {
    setEmail("");
    setRegion("");
    setSubmitted(false);
  };

  return (
    <section id="zapojit" aria-labelledby="zapojit-title" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 overflow-hidden rounded-[32px] bg-brand-50 px-5 py-10 ring-1 ring-inset ring-brand-100 sm:px-10 lg:grid-cols-[1fr_.9fr] lg:gap-14 lg:p-14">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-100 blur-3xl" />
        <div className="relative">
          <p className="text-sm font-extrabold uppercase tracking-[.12em] text-brand-700">Pilot</p>
          <h2 id="zapojit-title" className="mt-3 text-3xl sm:text-5xl">
            Chcete být u spuštění pilotu?
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-body">
            Zanechte e-mail a dáme vám vědět, až pilot v česko-bavorském příhraničí odstartuje. Region je volitelný –
            pomůže nám vybrat prodejny.
          </p>
        </div>

        <div className="relative">
          {submitted ? (
            <div role="status" className="rounded-[24px] bg-white p-6 ring-1 ring-inset ring-line sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              </span>
              <p className="mt-5 text-2xl font-extrabold tracking-tight text-ink">Děkujeme, jste na seznamu.</p>
              <p className="mt-3 leading-7 text-body">
                Poznámka: v této ukázce se e-mail nikam neodesílá ani neukládá – formulář zatím nemá napojený backend.
              </p>
              <button type="button" onClick={reset} className="mt-5 min-h-11 rounded-full px-1 text-sm font-bold text-brand underline-offset-4 hover:underline">
                Zadat jiný e-mail
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="rounded-[24px] bg-white p-5 ring-1 ring-inset ring-line sm:p-8">
              <label htmlFor="signup-email" className="block text-sm font-bold text-ink">
                E-mail
              </label>
              <input
                ref={emailRef}
                id="signup-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError("");
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby="signup-email-error"
                placeholder="jmeno@domena.cz"
                className={`mt-2 h-12 w-full rounded-xl bg-white px-4 text-base text-ink ring-1 ring-inset placeholder:text-muted focus:outline-none focus-visible:ring-2 ${
                  error ? "ring-2 ring-brand focus-visible:ring-brand" : "ring-line focus-visible:ring-brand"
                }`}
              />
              <p id="signup-email-error" role="alert" className="mt-2 min-h-5 text-sm font-semibold text-brand-700">
                {error}
              </p>

              <label htmlFor="signup-region" className="mt-3 block text-sm font-bold text-ink">
                Region <span className="font-medium text-muted">(volitelné)</span>
              </label>
              <div className="relative mt-2">
                <select
                  id="signup-region"
                  name="region"
                  value={region}
                  onChange={(event) => setRegion(event.target.value)}
                  className="h-12 w-full appearance-none rounded-xl bg-white pl-4 pr-10 text-base text-ink ring-1 ring-inset ring-line focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <option value="">Nevybráno</option>
                  {REGIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>

              <button
                type="submit"
                className="mt-6 flex min-h-12 w-full items-center justify-center rounded-full bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-hover"
              >
                Sledovat spuštění pilotu
              </button>
              <p className="mt-4 text-xs leading-5 text-muted">
                Jde o ukázku: e-mail se zatím nikam neodesílá a neukládá.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
