## Context

The Graduate Salary Premium Explorer is a mindfulness-inspired, storytelling web tool for anxious 3rd-year college students weighing whether grad school is worth the additional financial burden. It is built with Vite + React + Tailwind CSS v4, parses a local CSV client-side via PapaParse, and will be deployed as a static site. A self-review uncovered seven UX and code-quality issues that need fixing before submission to vibeit.work.

## Goals / Non-Goals

**Goals:**
- Curate the dataset down to ~20 diverse, high-impact majors and title-case their names for a calming, readable UI.
- Replace the native `<select>` with a filterable/searchable dropdown suitable for 20 entries.
- Add a "Try another major" button at the bottom of the verdict section so users can loop without scrolling.
- Fix the `rateDiff` string-comparison bug in `DecisionHelper.jsx`.
- Install `tailwindcss-animate` so fade-in/slide-in animations actually execute.
- Generate a calming hero image and integrate it into the HeroStory section.
- Update SEO metadata in `index.html`.
- Delete orphaned files (`ConfidenceBadge.jsx`, `PremiumIndicator.jsx`).

**Non-Goals:**
- No backend or database changes (we remain a fully static client-side app).
- No new data sources — we continue using `grad-students.csv` exclusively.
- No new phases or narrative restructuring — the Hero → Selection → Verdict arc stays.

## Decisions

**1. Curate to ~20 majors instead of filtering in the UI**
- *Rationale*: With only 20 items, a simple filtered list with clickable chips is friendlier than a complex combobox library. We avoid adding a heavy dependency like `downshift` or `cmdk`.
- *Alternative considered*: Keep all 175 with a full combobox. Rejected because it overwhelms the target persona (anxious students) with too many choices.

**2. Title-case via a utility function, not data transformation**
- *Rationale*: We keep the CSV untouched in `public/` and apply a `toTitleCase()` function at render time. This avoids data duplication and keeps the source of truth clean.

**3. `tailwindcss-animate` plugin for animations**
- *Rationale*: Our code already uses `animate-in`, `fade-in`, `slide-in-from-bottom-*` classes. This plugin provides exactly those utilities. It's lightweight (~3KB) and purpose-built for Tailwind.
- *Alternative considered*: Hand-writing `@keyframes` in `index.css`. Rejected because the plugin already matches our class naming conventions.

**4. Generated hero image placed in `public/` as a static asset**
- *Rationale*: We use the `generate_image` tool to create a calming, abstract gradient image, then copy it to `public/hero.webp`. This avoids external image hosting and keeps the deploy self-contained.

## Risks / Trade-offs

- **Curating to 20 majors means excluding students whose major isn't listed** → Mitigation: Choose a diverse set spanning STEM, business, arts, health, education, and social sciences. Include a disclaimer: "Don't see your major? We're working on expanding coverage."
- **`tailwindcss-animate` adds a dependency** → Mitigation: It's tiny, well-maintained, and exactly matches our existing class usage. Risk is minimal.
