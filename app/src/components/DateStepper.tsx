import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "@/theme/colors";
import { addDays, formatDateLabel } from "@/utils/date";

type Props = {
  date: Date;
  onChangeDate: (date: Date) => void;
};

// Prev/next day stepper rather than a full calendar grid — see chat: keeps
// this Expo-Go-compatible (no native picker/dev-client requirement). Jumping
// to an arbitrary far-away date can be added later if it turns out to matter.
export function DateStepper({ date, onChangeDate }: Props) {
  const today = new Date();

  return (
    <View style={styles.row}>
      <Pressable hitSlop={12} onPress={() => onChangeDate(addDays(date, -1))}>
        <Text style={styles.arrow}>‹</Text>
      </Pressable>
      <Text style={styles.label}>{formatDateLabel(date, today)}</Text>
      <Pressable hitSlop={12} onPress={() => onChangeDate(addDays(date, 1))}>
        <Text style={styles.arrow}>›</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
  arrow: {
    fontSize: 24,
    color: colors.text.onDark,
    paddingHorizontal: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text.onDark,
    minWidth: 120,
    textAlign: "center",
  },
});
