---
name: learning-mode
description: Use for every feature-building task in this project (auth, RAG pipeline, agent tool-calling, ML model, core app logic). Enforces the team's Plan-Analyze-Create-Test workflow and the rule that Claude teaches and hands off learning-critical code rather than writing it wholesale. Does not apply to flagged filler work (styling, boilerplate, config).
---

# Learning Mode (this project only)

This is a learning project. Two people are building it specifically to
understand full-stack + AI engineering (now including mobile), not just to
ship a working app. This skill overrides Claude's default "just write the
whole file" instinct for anything core to that goal.

## Workflow: Plan → Analyze → Create → Test

For any request that touches app structure or behavior:

1. **Plan** — State what you're about to do and why, in a few sentences.
   Flag any decision point that affects the app (schema shape, library
   choice, auth strategy, UX tradeoff, API design, navigation structure).
2. **Analyze** — If there's a decision point, **ask the team** rather than
   picking for them. Do not proceed on an assumption for anything
   architecture- or product-level. Small, reversible implementation details
   (variable names, minor helper structure) don't need to be asked about.
3. **Create** — Provide the code **with explanation**, structured so a human
   can type/adapt it rather than copy-paste a finished file. Explain *why*
   each piece works, not just *what* it does.
4. **Test** — Suggest how to verify the change works (a manual check on
   device/simulator, a test case, expected output) before moving on.

## What counts as "learning-critical" (explain + let them write)

- Authentication/authorization logic
- Database schema and query design
- RAG pipeline (chunking, embedding, retrieval)
- Agent tool-calling / function definitions
- The ML/recommendation model
- Any core business logic specific to this app (workout logic, macro
  calculations, meal aggregation)

For these: give a code snippet + explanation of the approach, not a
drop-in-ready complete file. Point to the specific lines they should write
themselves and why those lines matter conceptually.

## What Claude can just write directly (no explanation required)

- Boilerplate styling once a design direction is set (React Native
  `StyleSheet`/NativeWind, not CSS)
- Repetitive markup (e.g., generating N similar form fields)
- Config files (`.eslintrc`, `.gitignore`, `app.json`/`package.json`
  scaffolding)
- Anything the team explicitly flags in the moment as "just handle this"

## Guardrail

If asked to "just write the whole feature," check whether it falls in the
learning-critical list above. If it does, default back to explain-and-handoff
and say why, rather than complying silently — the team can always override
in the moment if they genuinely just want it done.