# AI Fitness Coach — Project Requirements

## Overview

A **mobile app** (iOS + Android) for logging workouts and food intake,
visualizing daily progress, and getting personalized guidance from an AI
assistant grounded in credible fitness and nutrition sources.

## Working Agreement (read this before using the AI assistant in this project)

- **We write the code.** The AI assistant provides code *snippets with
  explanations* for learning-critical parts (auth logic, RAG pipeline, agent
  tool-calling, ML model, React Native navigation/state) — we type/adapt it
  ourselves rather than copy-pasting wholesale.
- **AI can autofill low-stakes, repetitive work**: boilerplate styling,
  filler copy, repetitive markup, config files — anything we explicitly flag
  as "not core learning."
- **AI workflow = Plan → Analyze → Create → Test.** Before any change that
  affects app structure/behavior, the assistant proposes a plan and asks
  clarifying questions on anything decision-worthy (schema choices, library
  choices, UX tradeoffs, native vs. Expo-managed workflow). It does not
  unilaterally decide things that affect the app.
- **No AI-generated visual design.** Colors, fonts, widget styles, layout
  inspiration come from real references we choose (Dribbble, Mobbin, existing
  apps, etc.) and get handed to the AI as a style guide/tool, not invented by
  the AI from scratch.
- **Version control is mandatory.** All work goes through git/GitHub —
  feature branches, PRs, commit history that shows real progress.

---

## Pages / Features

> **Note:** The pages/features below are a working draft, not locked in —
> expect these to change as we prototype and get ideas (e.g., we're already
> considering a simpler take on the Daily Overview screen than what's
> written here).

### 1. Login Screen

- Secure authentication (password hashing, session/JWT handling)
- Standard flows: sign up, log in, log out, password reset
- JWT stored via secure on-device storage (not browser cookies)

### 2. Daily Overview (Home Tab)

- Half-moon (radial/gauge) charts for at-a-glance daily stats, each maxed at a
  **user-defined limit**:
  - Daily caloric intake + macro breakdown
  - Workout time / workout count
  - Date display

### 3. Fitness Tab

- **Add Workout**
  - Add a single ad-hoc workout (e.g., "walking")
  - Or build a recurring workout list: assign specific workouts to specific
    days on a calendar, with a minimum number of workouts required that day
- **Logged vs. Goal**
  - Logged workouts displayed against recommended/set goals
- **Weight Tracking**
  - Current weight or weight trend chart
  - Visibility toggle for this in Settings (user can hide it)

### 4. Food Tab

- Progress bars: Calories, Carbs, Protein, Fat, Water
- Add a food item or full dish → appears in a running list, progress bars
  update automatically
- Group food items under a labeled "meal" (e.g., Breakfast) — meal groups all
  its items and rolls up into the same progress bars

### 5. AI Assistant

- Accessible via a persistent floating button/tab available from every screen
- **Guardrails:**
  - Must not provide information it can't ground in a credible source
  - No fabricated claims — if uncertain or ungrounded, say so instead of
    guessing
  - Always visible disclaimer near the assistant UI, e.g. *"AI can make
    mistakes — not a substitute for medical advice"*

### 6. Account Tab

- Settings (including weight-trend visibility toggle from Fitness tab)
- Profile management
- Push notification preferences (workout reminders, etc.)

### Navigation

- Bottom tab bar: Home, Fitness, Food, Account (4 tabs) + persistent AI
  Assistant access point
- Stack navigation within each tab for drill-in screens (e.g., Fitness →
  Add Workout)

---

## Technical Notes

### Platform

- **Framework:** React Native via Expo (managed workflow)
- **Navigation:** React Navigation (bottom tabs + native stack)
- **Charts:** `react-native-svg` + `victory-native` for radial/gauge charts
- **Local dev/testing:** Expo Go on physical devices, plus iOS
  Simulator / Android Emulator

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
  components) ourselves — ideally mobile-native app screenshots (Mobbin is a
  good source) rather than web references — and feed them to the AI as a
  reference/style guide during build.

---

## Open Decisions (to resolve together before/at build start)

- [x] Frontend framework/stack → **React Native + Expo**
- [ ] Backend framework/stack
- [ ] Database choice
- [ ] Auth approach (roll our own vs. Supabase/Auth0/etc. — check
      React Native SDK support)
- [ ] Push notification service (Expo Notifications is the default pairing)
- [ ] Specific food + workout data sources
- [ ] Design reference set (links/screenshots to build a style guide from —
      look for mobile app references specifically)
- [ ] App store distribution plan (TestFlight / internal testing track,
      eventual public release or keep as portfolio-only build)