import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { money } from "../utils/format";
import { radius } from "../theme";

function Stat({ label, value, icon }) {
  return (
    <View style={styles.stat}>
      <View style={styles.statIcon}>
        <Feather name={icon} size={16} color="#fff" />
      </View>
      <View>
        <Text style={styles.statLabel}>{label}</Text>
        <Text style={styles.statValue}>{money(value)}</Text>
      </View>
    </View>
  );
}

export default function BalanceCard({ balance, income, expense }) {
  return (
    <LinearGradient colors={["#6C5CE7", "#8E7CFF"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
      <Text style={styles.label}>Available balance</Text>
      <Text style={styles.balance}>{money(balance)}</Text>
      <View style={styles.statsRow}>
        <Stat label="Income" value={income} icon="arrow-down-left" />
        <Stat label="Expenses" value={expense} icon="arrow-up-right" />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.xl, padding: 24 },
  label: { color: "#ffffffcc", fontSize: 14 },
  balance: { color: "#fff", fontSize: 38, fontWeight: "800", marginTop: 4 },
  statsRow: { flexDirection: "row", gap: 12, marginTop: 22 },
  stat: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#ffffff26",
    borderRadius: radius.md,
    padding: 12,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#ffffff33",
    alignItems: "center",
    justifyContent: "center",
  },
  statLabel: { color: "#ffffffcc", fontSize: 12 },
  statValue: { color: "#fff", fontSize: 15, fontWeight: "700" },
});
