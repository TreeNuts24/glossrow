# Gloss Row

Studio-grade detailing, parked in your driveway.

**Personal portfolio concept build** for the GitHub repo [TreeNuts24/local-booking-studio](https://github.com/TreeNuts24/local-booking-studio). Every service, price, review, photo, and booking is **fictional sample data**. This is not a real detailing business, and it is not client or agency work.

Live demo: `https://YOUR-APP.grok.me` (placeholder — replace with the published URL).

## What you can try

- Pick a vehicle size and watch every package price and duration change.
- Switch one-time vs weekly, biweekly (marked most popular), or monthly.
- Filter packages, open a “More info” checklist, and add headlight, pet hair, sealant, or engine-bay work.
- Check a Nashville ZIP or neighborhood chip.
- Book a demo visit in four steps. The confirmation shows a `GR-` reference.
- Open **My demo bookings**, reload, and cancel. Bookings stay in `localStorage` on this browser only.

## Architecture

Vite + TanStack Start + React + strict TypeScript. No accounts and no database. Demo bookings never leave the browser.

- `src/data/` — packages, add-ons, vehicle multipliers, neighborhoods, FAQs, sample copy
- `src/lib/` — price and duration math, the 14-day slot generator, validators, and the storage module
- `src/components/` and `src/pages/` — UI
- `src/styles/` — light/dark CSS custom properties
- `tests/unit/` — Vitest
- `tests/e2e/` — Playwright at 375, 768, and 1280, plus axe-core

Prices are integer cents. A visit is `round(round(base × vehicle) × cadence)`. Add-ons use the same multipliers. Duration scales with vehicle size and does not change with the maintenance discount. Slot inventory is a stable hash, and times already past today are closed.

## Scripts

```bash
npm run dev          # local preview
npm run typecheck    # tsc --noEmit
npm run lint         # ESLint
npm run format:check # Prettier
npm run test:unit    # Vitest
npm run test:e2e     # Playwright (app must already be running)
npm run build        # production build
```

## Contact

Portfolio site: [zighresume.grok.me](https://zighresume.grok.me)

Email: [zghaykub@gmail.com](mailto:zghaykub@gmail.com)
