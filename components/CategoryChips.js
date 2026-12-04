import { ScrollView, Pressable, Text, StyleSheet } from "react-native";
import * as Haptics from "expo-haptics";
import { ALL_CATEGORIES, colors } from "../theme";

export default function CategoryChips({ value, onChange }) {
  const items = ["All", ...ALL_CATEGORIES.map((c) => c.name)];
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {items.map((name) => {
        const active = value === name;
        return (
          <Pressable
            key={name}
            onPress={() => {
              Haptics.selectionAsync();
              onChange(name);
            }}
            style={[styles.chip, active && styles.chipActive]}
          >
            <Text style={[styles.text, active && { color: "#fff" }]}>{name}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: 8, paddingRight: 8 },
  chip: {
    paddingHorizontal: 16,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  chipActive: { backgroundColor: colors.primary },
  text: { fontSize: 13, fontWeight: "600", color: colors.text },
});
