# Architecture rules

- ShareActions sends Google click events through analytics.ts while retaining the existing Cloud events, so results and the share dialog use the same tracking without changing dashboard history.

- ImpactCard renders all funded items in one grid, with category labels inside tiles, so category changes never leave empty grid cells.

- ShareActions tracks the active share/save action separately from the mutual exclusion lock, so only the clicked button shows progress in both results and the share dialog.

- `HeroSunburst` draws seven curved SVG cutouts and keeps all ray geometry stationary and uses the hero's Framer Motion scroll value only for a bold downward gradient shine; reduced-motion visitors get a static sun, avoiding a WebGL dependency for this decorative effect.

- Spending bulk controls use `src/lib/spendingSteps.ts` to offer 100, 10 or single units based on the full selected budget, so every card follows the same rule.

- GitHub Pages deploys the Vite `dist` artifact using Bun and the checked-in text `bun.lock`, with frozen dependency installation; the npm lockfile is not the deployment source of truth because it can lag project dependency changes.
- Preserve the custom-domain CNAME and the SPA 404 fallback in the Pages artifact so the custom domain and client-side deep links remain usable.
- Queue Google Analytics commands as Arguments objects, not arrays, and disable automatic initial page views because the router sends page views explicitly.
- Keep retired public page addresses as replace-redirects to Home and remove their navigation and sitemap entries so shared links do not lead to dead pages.
- Colors come only from the semantic tokens in `src/index.css` (background, card, primary, secondary, muted, border, rally); components never name a hue, so the palette can change in one place.
- Display lettering uses the `font-poster` (wide), `font-display` (condensed) and `font-script` (brush accent) classes; do not set font families inline, so a typeface change stays in `src/index.css`.
- Share-link format, budget type, starter budgets and impact totals live in `src/lib/budgetShare.ts` with tests; the poster, share text and shared-link view all read from it so they cannot disagree.
- `PosterCard` sizes everything in container-width units from a 360px base so the same markup renders on screen and exports as a 1080x1920 image.
- Short share links (`?s=code`) save the budget through the `public-submit` function into `saved_budgets`, which has no direct client access; `src/lib/savedBudgets.ts` falls back to the long link when saving fails, and long links must keep opening, so sharing never depends on the backend being up.
