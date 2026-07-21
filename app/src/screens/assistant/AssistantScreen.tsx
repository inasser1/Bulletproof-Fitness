import { SafeAreaView, StyleSheet, Text } from "react-native";

// Placeholder body — real chat UI/RAG wiring TBD (see .claude/skills/ai-assistant-guardrails).
// The disclaimer itself is a hard product requirement, not a styling choice, so it's
// included from the start rather than waiting on design references.
export function AssistantScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>AI Assistant</Text>
      <Text style={styles.disclaimer}>
        AI can make mistakes. Not a substitute for medical advice.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
  },
  disclaimer: {
    fontSize: 13,
    color: "#666",
    textAlign: "center",
  },
});
