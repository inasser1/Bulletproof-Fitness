# AI Fitness Coach — Project Requirements

## Overview
A web app for logging workouts and food intake, visualizing daily progress, and
getting personalized guidance from an AI assistant grounded in credible fitness
and nutrition sources.

## Working Agreement (read this before using the AI assistant in this project)
- **We write the code.** The AI assistant provides code *snippets with
  explanations* for learning-critical parts (auth logic, RAG pipeline, agent
  tool-calling, ML model) — we type/adapt it ourselves rather than copy-pasting
  wholesale.
- **AI can autofill low-stakes, repetitive work**: boilerplate CSS, filler
  copy, repetitive markup, config files — anything we explicitly flag as "not
  core learning."
- **AI workflow = Plan → Analyze → Create → Test.** Before any change that
  affects app structure/behavior, the assistant proposes a plan and asks
  clarifying questions on anything decision-worthy (schema choices, library
  choices, UX tradeoffs). It does not unilaterally decide things that affect
  the app.
- **No AI-generated visual design.** Colors, fonts, widget styles, layout
  inspiration come from real references we choose (Dribbble, Mobbin, existing
  apps, etc.) and get handed to the AI as a style guide/tool, not invented by
  the AI from scratch.
- **Version control is mandatory.** All work goes through git/GitHub —
  feature branches, PRs, commit history that shows real progress.

---

## Pages / Features

### 1. Login Page
- Secure authentication (password hashing, session/JWT handling)
- Standard flows: sign up, log in, log out, password reset

### 2. Daily Overview
- Half-moon (radial/gauge) charts for at-a-glance daily stats, each maxed at a
  **user-defined limit**:
  - Daily caloric intake + macro breakdown
  - Workout time / workout count
  - Date display

### 3. Fitness
- **Add Workout**
  - Add a single ad-hoc workout (e.g., "walking")
  - Or build a recurring workout list: assign specific workouts to specific
    days on a calendar, with a minimum number of workouts required that day
- **Logged vs. Goal**
  - Logged workouts displayed against recommended/set goals
- **Weight Tracking**
  - Current weight or weight trend chart
  - Visibility toggle for this in Settings (user can hide it)

### 4. Food
- Progress bars: Calories, Carbs, Protein, Fat, Water
- Add a food item or full dish → appears in a running list, progress bars
  update automatically
- Group food items under a labeled "meal" (e.g., Breakfast) — meal groups all
  its items and rolls up into the same progress bars

### 5. AI Assistant
- Accessible via a persistent button on every page
- **Guardrails:**
  - Must not provide information it can't ground in a credible source
  - No fabricated claims — if uncertain or ungrounded, say so instead of
    guessing
  - Always visible disclaimer near the assistant UI, e.g. *"AI can make
    mistakes — not a substitute for medical advice"*

### 6. Account Page
- Settings (including weight-trend visibility toggle from Fitness page)
- Profile management

---

## Technical Notes

### Data Sources
- Need a food/nutrition database (e.g., USDA FoodData Central API) and a
  workout/exercise database (e.g., a public exercise API or curated dataset)
  to pre-fill Food and Fitness pages instead of requiring fully manual entry.

### AI Assistant Architecture
- RAG: assistant answers grounded in a fixed set of credible fitness/nutrition
  sources (not open-ended web knowledge)
- Tool use: assistant can read user's logged data and call app functions
  (e.g., suggest next workout) rather than only chatting
- Guardrails/eval: test cases confirming refusal of ungrounded or unsafe
  (e.g., medical) claims

### Design
- No AI-generated UI design. We source real design references (colors, type,
  components) ourselves and feed them to the AI as a reference/style guide
  during build.

---

## Open Decisions (to resolve together before/at build start)
- [ ] Frontend framework/stack
- [ ] Backend framework/stack
- [ ] Database choice
- [ ] Auth approach (roll our own vs. Supabase/Auth0/etc.)
- [ ] Specific food + workout data sources
- [ ] Design reference set (links/screenshots to build a style guide from)
