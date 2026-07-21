export type WorkoutPlanDay = {
  label: string;
  targetCount: number;
  plannedItems: string[];
};

export type DailyOverviewData = {
  isToday: boolean;
  /** null on any day other than today — "time left" only means something for today */
  msLeftInDay: number | null;
  calorieGoal: number;
  caloriesConsumed: number;
  plan: WorkoutPlanDay | null;
  completedWorkouts: string[];
};
