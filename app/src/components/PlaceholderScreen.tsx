import { SafeAreaView, StyleSheet, Text } from "react-native";

type Props = {
  title: string;
  owner: string;
};

// Temporary body for unbuilt screens so navigation is tappable end-to-end.
// Styling is intentionally plain until docs/design-references.md exists.
export function PlaceholderScreen({ title, owner }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.owner}>Owned by: {owner}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
  },
  owner: {
    fontSize: 14,
    color: "#666",
  },
});
