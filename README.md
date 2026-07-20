# AI Fitness Coach

Built by **Imad Nasser** (CS) and **Sathish Sivakanthan** (CE) — two recent
grads and avid gym-goers building this to actually learn web development and
how to bring AI into a real application, not just to ship something.

## What this is

A web app for logging workouts and food, seeing daily progress at a glance,
and getting AI-assisted coaching that's grounded in credible sources rather
than making things up.

## Planned Features

- **Login** — secure authentication (hashed passwords, sessions/JWT)
- **Daily Overview** — half-moon charts for calories/macros, workout
  time/count, and date, each maxed at a user-set limit
- **Fitness** — log single or recurring workouts on a calendar, track logged
  vs. goal, view weight trend (visibility toggle in Settings)
- **Food** — progress bars for calories, carbs, protein, fat, and water; log
  individual items or group them into labeled meals
- **AI Assistant** — accessible from every page, grounded in credible
  sources only, always paired with an "AI can make mistakes / not medical
  advice" disclaimer
- **Account** — profile and settings

Full detail on all of this lives in
[`docs/PROJECT_REQUIREMENTS.md`](docs/PROJECT_REQUIREMENTS.md).

## How we're building this

- We write the code ourselves. The AI assistant explains and hands off
  learning-critical pieces (auth, RAG, agent tool-calling, the ML model)
  rather than generating finished files for them. It fills in low-stakes,
  repetitive stuff (boilerplate CSS, config) on its own.
- Design comes from real references we picked, not AI-generated defaults —
  see `docs/design-references.md`.
- Everything goes through git/GitHub: feature branches and PRs, no direct
  pushes to `main`.

This repo includes project-specific Claude Code skills in `.claude/skills/`
that enforce the workflow above automatically when working in this repo.

## Status

Just getting started — stack decisions are still open. See the
"Open Decisions" section in `docs/PROJECT_REQUIREMENTS.md`.
