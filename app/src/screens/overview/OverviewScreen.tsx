import { useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

import { DateStepper } from "@/components/DateStepper";
import { GradientBackground } from "@/components/GradientBackground";
import { ProgressBar } from "@/components/ProgressBar";
import { useDailyOverview } from "@/hooks/useDailyOverview";
import { colors } from "@/theme/colors";
import { formatDuration } from "@/utils/date";
import { pickProgressQuote } from "@/utils/progressQuote";

export function OverviewScreen() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const data = useDailyOverview(selectedDate);

  const caloriesOver = data.caloriesConsumed - data.calorieGoal;
  const caloriesRemaining = Math.abs(data.calorieGoal - data.caloriesConsumed);

  return (
    <View style={styles.root}>
      <GradientBackground />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <DateStepper date={selectedDate} onChange={setSelectedDate} />

          {data.isToday && data.msLeftInDay > 0 && (
            <View style={styles.section}>
              <Text style={styles.metaLabel}>Time left in day</Text>
              <Text style={styles.metaValue}>[{formatDuration(data.msLeftInDay)}]</Text>
              <Text style={styles.quote}>{pickProgressQuote()}</Text>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 16,
  },
  section: {
    alignItems: "center",
    gap: 4,
  },
  metaLabel: {
    color: colors.text.onDark,
    opacity: 0.7,
    fontSize: 13,
  },
  metaValue: {
    color: colors.text.onDark,
    fontSize: 28,
    fontWeight: "700",
  },
  quote: {
    color: colors.text.onDark,
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
  },
  card: {
    backgroundColor: colors.bg.elevated,
    borderRadius: 16,
    padding: 16,
    gap: 10,
  },
  cardTitle: {
    color: colors.text.onDark,
    fontSize: 16,
    fontWeight: "600",
  },
  cardSubtext: {
    color: colors.text.onDark,
    opacity: 0.8,
    fontSize: 13,
  },
  workoutItem: {
    color: colors.text.onDark,
    fontSize: 14,
  },
});
