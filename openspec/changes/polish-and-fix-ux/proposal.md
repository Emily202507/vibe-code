## Why

The current MVP successfully tells a three-phase story (Hero → Selection → Verdict), but a self-review revealed seven concrete UX and code-quality issues that undermine the product's polish. Major names are rendered in ALL CAPS (feels like yelling in a mindfulness app), the dropdown isn't searchable across 175 entries, animations silently fail because a required plugin is missing, and users have no way to try another major without scrolling back up. Additionally, the user wants to curate the list to 20 high-impact majors, add generated imagery for visual warmth, and fix a string-comparison bug in the DecisionHelper.

## What Changes

- **Title-case all major names** instead of displaying raw ALL-CAPS CSV data.
- **Curate the major list to ~20 high-impact fields** instead of dumping all 175.
- **Replace the native `<select>` with a searchable/filterable dropdown** for the curated list.
- **Add a "Try another major" button** at the bottom of the verdict so users don't have to scroll up.
- **Install `tailwindcss-animate`** and wire it up so fade-in/slide-in animations actually work.
- **Fix the string-comparison bug** in `DecisionHelper.jsx` where `rateDiff` (a string from `.toFixed()`) is compared with `>` and `<`.
- **Add generated hero imagery** to the HeroStory section for visual warmth.
- **Update `index.html` SEO metadata** (title, description) to replace the default Vite boilerplate.
- **Delete orphaned component files** (`ConfidenceBadge.jsx`, `PremiumIndicator.jsx`) left over from the first iteration.

## Capabilities

### New Capabilities
- `curated-major-list`: Filter the 175-row CSV to a curated set of ~20 popular and diverse majors, title-cased for display.
- `hero-imagery`: Generate and integrate a calming, mindfulness-style hero image into the landing page.

### Modified Capabilities
_(none — no existing spec-level behavior is changing, only implementation polish)_

## Impact

- **Components modified**: `HeroStory.jsx`, `MajorSelection.jsx`, `DecisionHelper.jsx`, `App.jsx`, `index.html`, `index.css`.
- **Components deleted**: `ConfidenceBadge.jsx`, `PremiumIndicator.jsx`.
- **Dependencies added**: `tailwindcss-animate`.
- **No breaking changes** — the app's core data flow and storytelling structure remain the same.
