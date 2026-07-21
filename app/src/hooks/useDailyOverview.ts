import { useMemo } from "react";

import {
  getMockCalorieGoal,
  getMockCaloriesConsumed,
  getMockCompletedWorkouts,
  getMockPlanForWeekday,
} from "@/api/mockOverviewData";
import type { DailyOverviewData } from "@/types/overview";
import { isSameDay, msUntilMidnight, toISODate } from "@/utils/date";

// Mock-data-backed for now (see src/api/mockOverviewData.ts) — swap the
// getMock* calls for real Supabase queries once the backend/schema exist.
// The shape returned here (DailyOverviewData) is the contract the rest of
// the screen is built against, so it shouldn't need to change either way.
export function useDailyOverview(selectedDate: Date): DailyOverviewData {
  const isoDate = toISODate(selectedDate);
  const now = new Date();
  const isToday = isSameDay(selectedDate, now);

  return useMemo(() => {
    return {
      isToday,
      msLeftInDay: isToday ? msUntilMidnight(now) : null,
      calorieGoal: getMockCalorieGoal(),
      caloriesConsumed: getMockCaloriesConsumed(isoDate),
      plan: getMockPlanForWeekday(selectedDate.getDay()),
      completedWorkouts: getMockCompletedWorkouts(isoDate),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isoDate, isToday]);
}
