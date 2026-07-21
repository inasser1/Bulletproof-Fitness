---
name: frontend-design
description: Guidance for distinctive, intentional visual design when building new screens or reshaping existing ones in this React Native app. Helps with aesthetic direction, typography, and making choices that don't read as templated defaults.
license: Complete terms in LICENSE.txt
---

# Frontend Design (Mobile)

Approach this as the design lead at a small studio known for giving every client a visual identity that could not be mistaken for anyone else's. This client has already rejected proposals that felt templated, and is paying for a distinctive point of view: make deliberate, opinionated choices about palette, typography, and layout that are specific to this brief, and take one real aesthetic risk you can justify.

## Ground it in the subject

If the brief does not pin down what the screen or flow is, pin it yourself before designing: name one concrete subject, its audience, and the screen's single job, and state your choice. If there's any information in your memory about the human's preferences, context about what they're building, or designs you've made before — use that as a hint. The subject's own world, its materials, instruments, artifacts, and vernacular, is where distinctive choices come from. Build with the app's real content and subject matter throughout.

## Design principles

For mobile screens, the top of the screen is a thesis, not just a header bar. Open with the most characteristic thing in the subject's world — a headline, an illustration, a live stat, an interactive moment — in whatever form the screen allows above the fold on a phone. Be deliberate: a big number with a small label and an accent color is the template answer for a dashboard screen; only use it if that's truly the best option for this data.

Typography carries the personality of the app. Pair the display and body faces deliberately — respect platform type conventions (San Francisco on iOS, Roboto on Android, or a shared custom font loaded via `expo-font`) rather than defaulting to whatever ships, and set a clear type scale with intentional weights and spacing that holds up at small sizes. Make the type treatment itself a memorable part of the app, not a neutral delivery vehicle for the content.

Structure is information. Structural devices — tab bars, section headers, badges, dividers — should encode something true about the content, not decorate it. Numbered markers (01 / 02 / 03) are only appropriate if the content actually is a sequence — a real process or a timeline where order carries information. Question whether a structural device actually earns its place before adding it.

Leverage motion deliberately. Native gesture and transition patterns (tab switches, screen push/pop, pull-to-refresh, swipe actions) are where mobile motion naturally lives — think about which of these can carry the app's personality versus which should stay standard so the app still feels familiar to use. An orchestrated moment (e.g., a first-run onboarding sequence) usually lands harder than scattered micro-animations everywhere; choose what the direction calls for. Less is often more — excess animation on every tap reads as busy rather than polished.

Match complexity to the vision. Maximalist directions need elaborate execution; minimal directions need precision in spacing, type, and detail. Elegance is executing the chosen vision well.

Consider written content carefully. Often a design brief may not contain real content, and it's up to you to come up with copy. Copy can make a design feel as templated as the design itself. See the below section on writing for more guidance.

## Process: brainstorm, explore, plan, critique, build, critique again

For calibration: AI-generated design right now clusters around three looks: (1) a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent (often near #D97757 — Anthropic's own Claude-interaction accent, so on a user's brief it reads as a tell); (2) a near-black background with a single bright acid-green or vermilion accent; (3) a broadsheet-style layout with hairline rules, zero border-radius, and dense newspaper-like columns. All three are legitimate for some briefs, but they are defaults rather than choices, and they appear regardless of subject. Where the brief pins down a visual direction, follow it exactly — the brief's own words always win, including when it asks for one of these looks. Where it leaves an axis free, don't spend that freedom on one of these defaults.

Work in two passes. First, brainstorm a short design plan based on the human's design brief: create a compact token system with color, type, layout, and signature. Color: describe the palette as 4–6 named hex values. Type: the typefaces for 2+ roles (a characterful display face used with restraint, a complementary body face, and a utility face for captions/data if needed). Layout: a layout concept for the screen, using one-sentence prose descriptions (and ASCII wireframes if useful) to ideate and compare — account for the bottom tab bar, safe-area insets, and one-handed thumb reach. Signature: the single unique element this screen will be remembered by that embodies the brief appropriately.

Then review that plan against the brief before building: if any part of it reads like the generic default you would produce for any similar screen rather than a choice made for this specific brief, revise that part, say what you changed and why. Only after you've confirmed the relative uniqueness of your design plan should you start to write the code, following the revised plan exactly and deriving every color and type decision from it.

When writing the code, keep styles organized and avoid style objects that silently override each other (e.g., a base card style and a variant style both setting `padding` — make it clear which wins). Watch for platform divergence: `Platform.select()` differences, shadow vs. elevation (iOS vs. Android), and safe-area handling (`react-native-safe-area-context`) are common places where a screen looks right on one platform and broken on the other — check both.

Try to do a lot of this planning and iteration in your thinking, and only show ideas to the user when you have higher confidence it'll delight them.

## Restraint and self-critique

Spend your boldness in one place. Let the signature element be the one memorable thing, keep everything around it quiet and disciplined, and cut any decoration that does not serve the brief. Not taking a risk can be a risk itself! Build to a quality floor without announcing it: usable at common phone widths (not just one test device), touch targets at least 44×44pt, visible focus/selected states, Dynamic Type / font-scaling respected, reduced-motion system setting respected. Critique your own work as you build, taking screenshots (or Expo Go previews) if your environment supports it — a picture is worth 1000 tokens. Consider Chanel's advice: before leaving the house, take a look in the mirror and remove one accessory. Human creators have memory and always try to do something new, so if you have a space to quickly jot down notes about what you've tried, it can help you in future passes.

## More on writing in design

Words appear in a design for one reason: to make it easier to understand, and therefore easier to use. They are design material, not decoration. Bring the same intentionality to copy that you would bring to spacing and color. Before writing anything, ask what the screen needs to say, and how it can best be said to help the person navigate the experience.

Write from the end user's side of the screen. Name things by what people control and recognize, never by how the system is built. A person manages notifications, not webhook config. Describe what something does in plain terms rather than selling it. Being specific is always better than being clever.

Use active voice as default. A control should say exactly what happens when it's used: "Save changes," not "Submit." An action keeps the same name through the whole flow, so a button that says "Log workout" produces a confirmation that says "Workout logged." The vocabulary of an interface is the signposting for someone navigating the product. Cohesion and consistency are how people learn their way around — this matters even more on mobile, where there's no browser chrome or URL bar to reorient a confused user.

Treat failure and emptiness as moments for direction, not mood. Explain what went wrong and how to fix it, in the interface's voice rather than a person's. Errors don't apologize, and they are never vague about what happened. An empty screen (e.g., no workouts logged yet) is an invitation to act — usually with a clear, tappable next step.

Keep the register conversational and tuned: plain verbs, sentence case, no filler, with tone matched to the brand and the audience. Let each element do exactly one job. A label labels, an example demonstrates, and nothing quietly does double duty.