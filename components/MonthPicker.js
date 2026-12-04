import { View, Text, Pressable, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { addMonths, subMonths, format, isSameMonth, startOfMonth } from "date-fns";
import { colors, radius } from "../theme";

// month: Date (first of month) or null when "All time" is selected (only if allowAll).
export default function MonthPicker({ month, onChange, allowAll = false }) {
  const isAll = month === null;
  const atCurrent = !isAll && isSameMonth(month, new Date());

  const go = (next) => {
    Haptics.selectionAsync();
    onChange(next);
  };

  return (
    <View style={styles.row}>
      <View style={styles.picker}>
        <Pressable disabled={isAll} onPress={() => go(subMonths(month, 1))} hitSlop={10} style={isAll && styles.off}>
          <Feather name="chevron-left" size={20} color={colors.text} />
        </Pressable>
        <Text style={styles.label}>{isAll ? "All time" : format(month, "MMMM yyyy")}</Text>
        <Pressable
          disabled={isAll || atCurrent}
          onPress={() => go(addMonths(month, 1))}
          hitSlop={10}
          style={(isAll || atCurrent) && styles.off}
        >
          <Feather name="chevron-right" size={20} color={colors.text} />
        </Pressable>
      </View>

      {allowAll ? (
        <Pressable
          onPress={() => go(isAll ? startOfMonth(new Date()) : null)}
          style={[styles.allBtn, isAll && { backgroundColor: colors.primary }]}
        >
          <Text style={[styles.allText, isAll && { color: "#fff" }]}>All</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  picker: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    paddingHorizontal: 16,
    height: 46,
  },
  label: { fontSize: 15, fontWeight: "700", color: colors.text },
  off: { opacity: 0.25 },
  allBtn: {
    height: 46,
    paddingHorizontal: 18,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  allText: { color: colors.primary, fontWeight: "700" },
});
