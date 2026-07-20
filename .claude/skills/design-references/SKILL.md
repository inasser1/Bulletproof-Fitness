---
name: design-references
description: Use when building or styling any UI in this project. Points Claude to the team's chosen visual references (colors, fonts, component styles) instead of inventing a design direction on its own. Trigger whenever writing CSS, components, layouts, or discussing look-and-feel.
---

# Design References (this project only)

This project's rule: **Claude does not invent visual design.** All color, type,
and component decisions come from real references the team selected. This
skill's job is to make Claude use those references consistently instead of
defaulting to generic AI-generated patterns (Inter font, purple gradient,
rounded cards, safe neutrals).

## What to do

1. Before styling anything, check `docs/design-references.md` (in this repo)
   for the team's chosen references — screenshots, links, or descriptions of
   apps/sites we like.
2. If that file is empty or a needed decision isn't covered (e.g., we haven't
   picked an accent color yet), **stop and ask** rather than picking something
   generic. This is a decision-worthy choice per our Plan/Analyze workflow.
3. Once references exist, derive a small, explicit token system from them and
   reuse it everywhere:
   - Color palette (name 4–6 hex values, note where each is used)
   - Type pairing (display face + body face + any utility face)
   - Component style (rounded vs. sharp, shadow depth, spacing scale)
4. Keep a running note of the agreed token system at the top of
   `docs/design-references.md` so future sessions (and your teammate) don't
   have to re-derive it.

## What NOT to do

- Don't propose a "design direction" from scratch (no "here's a palette I
  think would look nice").
- Don't default to common AI-slop patterns: warm cream + serif + terracotta,
  near-black + single neon accent, or generic SaaS card layouts — unless
  those literally match a reference the team picked.
- Don't silently reuse a different app's aesthetic (e.g., "this looks like
  MyFitnessPal") unless that app is in the references file.

## Example trigger phrases

"Style the daily overview page", "what should the progress bar look like",
"pick a font for headings" — all of these should route through the
references file first, not through Claude's own taste.
