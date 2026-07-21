import type { WorkoutPlanDay } from "@/types/overview";

// Stand-ins for what will eventually be real Supabase-backed data:
// - PLAN_BY_WEEKDAY  -> a `workout_plan_days` (+ `workout_plan_items`) query
// - LOGGED_WORKOUTS_BY_DATE -> a `workout_logs` query filtered to one date
// - CALORIE_GOAL / CALORIES_CONSUMED_BY_DATE -> a settings row + `food_logs` sum
// Replace this whole file once those tables exist; nothing outside it should
// need to change shape-wise if the real queries return the same types.

const PLAN_BY_WEEKDAY: Record<number, WorkoutPlanDay | null> = {
  0: null, // Sunday
  1: { label: "Push Day", targetCount: 3, plannedItems: ["Bench Press", "Overhead Press", "Tricep Pushdown"] },
  2: null,
  3: { label: "Pull Day", targetCount: 3, plannedItems: ["Deadlift", "Pull-Up", "Barbell Row"] },
  4: null,
  5: { label: "Legs Day", targetCount: 2, plannedItems: ["Squat", "Romanian Deadlift"] },
  6: null,
};

const LOGGED_WORKOUTS_BY_DATE: Record<string, string[]> = {
  // keyed by yyyy-mm-dd; empty until the real Fitness page logs something
};

const CALORIE_GOAL = 2200;
const CALORIES_CONSUMED_BY_DATE: Record<string, number> = {};

export function getMockPlanForWeekday(weekday: number): WorkoutPlanDay | null {
  return PLAN_BY_WEEKDAY[weekday] ?? null;
}

export function getMockCompletedWorkouts(isoDate: string): string[] {
  return LOGGED_WORKOUTS_BY_DATE[isoDate] ?? [];
}

export function getMockCalorieGoal(): number {
  return CALORIE_GOAL;
}

export function getMockCaloriesConsumed(isoDate: string): number {
  return CALORIES_CONSUMED_BY_DATE[isoDate] ?? 0;
}
