## 1. Cleanup & Dependencies

- [ ] 1.1 Delete orphaned component files (`src/components/ConfidenceBadge.jsx`, `src/components/PremiumIndicator.jsx`)
- [ ] 1.2 Install `tailwindcss-animate` and wire it into `index.css`
- [ ] 1.3 Update `index.html` with proper SEO title and meta description

## 2. Data Curation & Formatting

- [ ] 2.1 Create `src/lib/curatedMajors.js` with a curated list of ~20 diverse major names (matching CSV `Major` column values)
- [ ] 2.2 Create `src/lib/toTitleCase.js` utility function to convert ALL-CAPS major names to Title Case at render time
- [ ] 2.3 Update `App.jsx` to filter parsed CSV data to only the curated majors

## 3. Searchable Dropdown

- [x] 3.1 Rewrite `MajorSelection.jsx` to replace the native `<select>` with a filterable text input + dropdown list
- [x] 3.2 Ensure popular-major chips still work as quick-select buttons
- [x] 3.3 Add "Don't see your major?" disclaimer below the selection area

## 4. Hero Imagery

- [x] 4.1 Generate a calming, abstract gradient hero image using the generate_image tool
- [x] 4.2 Copy the generated image to `public/hero.webp`
- [x] 4.3 Integrate the hero image into `HeroStory.jsx` as a background or decorative element

## 5. Bug Fixes & UX Polish

- [x] 5.1 Fix `DecisionHelper.jsx` string-comparison bug: convert `rateDiff` to a number before comparison
- [x] 5.2 Add a "Try another major" button at the bottom of the verdict section in `App.jsx` that scrolls back to selection
- [x] 5.3 Apply title-casing to all major name displays across components (`RealityCheckHero`, `ImpactCards`, `MajorSelection`)

## 6. Verification

- [x] 6.1 Run `npm run build` and verify zero errors
- [x] 6.2 Manually verify: animations fire, dark/light mode works, searchable dropdown filters correctly
- [x] 6.3 Manually verify: select "Architectural Engineering" to test the negative premium warning path
