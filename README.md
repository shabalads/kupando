# Kupando – landing page

Česká landing page připravované služby Kupando (porovnání nákupního košíku v Česku a Bavorsku včetně nákladů na cestu).

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

- `src/lib/calculator.ts` – čistá logika modelového výpočtu a formátování částek (bez UI).
- `src/components/` – sekce stránky; `"use client"` mají jen Header, Calculator, Faq a PilotSignup.
- Barvy jsou theme tokeny v `src/app/globals.css` (`@theme`).

Všechny ceny jsou modelové příklady, formulář nemá backend.
