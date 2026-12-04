import { View, Text, Pressable, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { format } from "date-fns";
import { colors, getCategory, radius, shadow } from "../theme";
import { money } from "../utils/format";

export default function TransactionItem({ tx, onLongPress }) {
  const cat = getCategory(tx.category);
  const income = tx.type === "income";
  return (
    <Pressable
      onLongPress={onLongPress}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.75 }]}
    >
      <View style={[styles.icon, { backgroundColor: cat.color + "1F" }]}>
        <Feather name={cat.icon} size={20} color={cat.color} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.title} numberOfLines={1}>
          {tx.note || tx.category}
        </Text>
        <Text style={styles.sub} numberOfLines={1}>
          {tx.category} · {format(new Date(tx.date), "d MMM yyyy")}
        </Text>
      </View>
      <Text style={[styles.amount, { color: income ? colors.income : colors.expense }]}>
        {income ? "+" : "-"}
        {money(tx.amount)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 14,
    marginBottom: 10,
    ...shadow,
  },
  icon: { width: 44, height: 44, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 15, fontWeight: "700", color: colors.text },
  sub: { fontSize: 12, color: colors.muted, marginTop: 2 },
  amount: { fontSize: 15, fontWeight: "800" },
});
