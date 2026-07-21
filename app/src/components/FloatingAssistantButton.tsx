import { Pressable, StyleSheet, Text } from "react-native";

import { openAssistant } from "@/navigation/navigationRef";

// Placeholder position/styling — final look (icon, color, exact placement
// above the tab bar) waits on docs/design-references.md.
export function FloatingAssistantButton() {
  return (
    <Pressable style={styles.button} onPress={openAssistant}>
      <Text style={styles.label}>AI</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    right: 20,
    bottom: 90,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#333",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    color: "#fff",
    fontWeight: "600",
  },
});
