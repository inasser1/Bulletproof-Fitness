# Design References

Living document. Source of truth for visual decisions (see
`.claude/skills/design-references`). Update this as the team finalizes things —
don't let decisions live only in chat or in the Google Doc.

## Agreed so far

- **Palette direction:** dark "royale" green + beige. Primary surfaces are a
  deep green (gradient variant under consideration for backgrounds), text/
  accents on those surfaces are beige/cream.

### Color tokens (starting proposal — easy to adjust, this is the only place they're defined)

| Token | Hex | Use |
|---|---|---|
| `bg.primary` | `#16342C` | Main deep royale green background |
| `bg.elevated` | `#1F4A3C` | Cards/elevated surfaces on top of primary bg; also the lighter end of the "royale green gradient" background |
| `surface.light` | `#EFE7D3` | Beige/cream panels (e.g. Food page's macro-bar panel) |
| `text.onDark` | `#F4EFE2` | Text/icons on green backgrounds |
| `text.onLight` | `#1F2E27` | Text on beige panels |
| `accent` | `#C9A227` | Muted gold — progress-bar fills, highlights, active states |

Not pulled from the Dribbble reference directly (couldn't extract exact
pixel colors from it) — these are a concrete starting point inside the
green+beige direction you specified. Flag anything that looks off once it's
on a real screen and we'll adjust the table above (nothing else should
hardcode a color outside it).

## Reference sources

- `docs/BulletProof Fitness.pdf` — hand-drawn wireframes + notes, added
  2026-07-21 (partial, being finalized in a shared Google Doc).
- Food page layout reference: [Dribbble — Admin Dashboard UI Design for SaaS
  Web App Interface](https://dribbble.com/shots/24595413-Admin-Dashboard-UI-Design-for-SaaS-Web-App-Interfaces)
  — dark green section headers/cards, cream macro-bar panel.

## Page-by-page notes

### Login (teammate's page)

- Logo, Username, Password, "Forgot Username", "Forgot Password".

### Overview (Imad's page)

Confirmed direction (supersedes the original README gauge-chart plan and the
PDF sketch's exact shapes — both were about rough placement, not final look).
This screen is a quick "check my progress" glance, not a detailed dashboard —
the fancier/denser stuff (macro bars, rank tiers) lives on the Food page, not
here. Top to bottom:

1. Date picker (maybe — still deciding whether this belongs in v1)
2. Time left in the day
3. A short contextual quote/message about progress, based on how much of the
   day is left vs. how much progress has been made
4. Calories consumed vs. daily total — one simple straight progress bar (not
   the fancier tiered/ranked one from the Food page)
5. Workouts completed (today)

### Food (teammate's page)

- Calorie progress bar with a gamified rank/tier system (e.g. "S Tier" when
  within 100 calories of the daily limit; triggers an alert if exceeded while
  cutting, not while bulking).
- Macro progress bars (Protein / Fat / Carb) on a cream panel, plus a sugar
  gram counter (e.g. "Sugar: 38g").
- List of meals consumed, grouped by meal label (Breakfast, Lunch 1, Lunch 2,
  Dinner, ...).
- Meal Creator entry point.
- Ingredient/Food/Meal search-and-add entry point.

### Fitness (Imad's page)

- Not yet designed.

### Account (Imad's page)

- Not yet designed.

## Open questions to resolve with the team

- [ ] Whether the Overview screen includes a date picker in v1.
- [ ] Fitness and Account page design direction (currently blank in the PDF).
