import type { DailyOverviewData } from "@/types/overview";

export type ProgressQuoteInput = Pick<
  DailyOverviewData,
  "msLeftInDay" | "calorieGoal" | "caloriesConsumed" | "plan" | "completedWorkouts"
>;

/**
 * TODO (Imad): implement the real message-picking logic. This is the one
 * piece of "the app's own opinion" on this screen, so it's worth writing
 * yourself rather than adapting something pre-built — the steps below are a
 * starting shape, not a spec.
 *
 * 1. Compute `dayFraction` = elapsed-ms-in-day / total-ms-in-day (0..1).
 *    `msLeftInDay` is what's LEFT, so elapsed = MS_PER_DAY - msLeftInDay.
 * 2. Compute `calorieFraction` = caloriesConsumed / calorieGoal (can exceed 1).
 * 3. If `plan` is non-null, compute `workoutFraction` =
 *    completedWorkouts.length / plan.targetCount; skip this if `plan` is null
 *    (rest day / no plan set for today).
 * 4. Bucket each fraction relative to `dayFraction` — e.g. "behind" (well
 *    under dayFraction), "on track" (close to it), "ahead" (well over).
 * 5. Pick ONE message reflecting whichever bucket is more notable (or write
 *    a rule for combining both) from a small pool of 2-3 phrasings per
 *    bucket, so it isn't the same sentence every time.
 *
 * Keep the tone observational, not prescriptive — this is a glance-screen
 * quote, not medical/nutrition advice (that boundary matters even more for
 * the AI Assistant feature, see .claude/skills/ai-assistant-guardrails, but
 * it's a good habit to carry here too).
 */
export function pickProgressQuote(input: ProgressQuoteInput): string {
  // Placeholder so the screen renders something in the meantime.
  return "Keep going — check your progress below.";
}
