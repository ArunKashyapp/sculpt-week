# Oddeven's Workout

Fast, zero-ad weekly gym planner focused strictly on:
- **Slightly bigger, shaped chest** (`19 direct pec sets + 3 pullover sets / wk`)
- **6-pack abs** (`18 direct rectus abdominis sets + 5 oblique sets / wk`)
- **Bigger forearms** (`18 dynamic sets across brachioradialis, flexors, extensors + 7 carries / wk`)
- **Sharper face cut & jawline** (overall fat loss, sodium/potassium/water de-bloat, chin-tuck posture — zero myths)

## Features
- **Live 60fps anatomical ecorche animations** matching the studio greyscale + terracotta active-muscle style, synced to real exercise tempo (Play/Pause, `0.5× / 1× / 1.5×`, scrub slider).
- **Anatomy Reference Toggle** on featured exercises (`Dumbbell Pullover` using your uploaded reference and `Hanging Leg Raise`).
- **Exact timed daily schedule** — edit your start time per day (or globally) and every block recalculates `Start – End` timestamps automatically.
- **Week-by-week local saving** (`localStorage` keyed by ISO week like `2026-W52`) with previous-week progressive overload lookup, JSON backup export/import, and zero backend/database.
- **Auto rest timer** with Web Audio chime when checking off a set.
- **Science & Plan tab** summarizing the evidence and myths skipped for every goal.

## Run Locally
```bash
npm install
npm run dev
```

## Deploy Free on Vercel
```bash
npm install -g vercel
vercel --prod
```
Or push this folder to a GitHub repo and import it in [Vercel](https://vercel.com) — `vercel.json` is already configured.

## Adding More Anatomy Reference Images
Drop any studio illustration into `public/anatomy/<exercise-id>.jpg` and add `referenceImage: '/anatomy/<exercise-id>.jpg'` on that exercise in `src/data/exercises.ts`.
