import { StyleSheet, View } from "react-native";

import { colors } from "@/theme/colors";

type Props = {
  /** 0..1+ (values over 1 are clamped visually but callers may want the raw number for text) */
  progress: number;
};

// The plain straight bar for Overview — the Food page gets the fancier
// tiered/ranked version (see docs/design-references.md).
export function ProgressBar({ progress }: Props) {
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${clamped * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.bg.elevated,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 6,
    backgroundColor: colors.accent,
  },
});
