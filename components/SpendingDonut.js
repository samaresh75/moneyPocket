import { View, Text, StyleSheet } from "react-native";
import { PieChart } from "react-native-gifted-charts";
import { colors, getCategory } from "../theme";
import { money, moneyShort } from "../utils/format";
import EmptyState from "./EmptyState";

// data: [{ name, value }] sorted high -> low
export default function SpendingDonut({ data, total }) {
  if (!data.length) {
    return <EmptyState icon="pie-chart" title="No spending yet" subtitle="Add an expense to see your breakdown." />;
  }
  const pie = data.map((d) => ({ value: d.value, color: getCategory(d.name).color }));

  return (
    <View>
      <View style={{ alignItems: "center", marginVertical: 10 }}>
        <PieChart
          data={pie}
          donut
          radius={88}
          innerRadius={60}
          innerCircleColor={colors.card}
          centerLabelComponent={() => (
            <View style={{ alignItems: "center" }}>
              <Text style={styles.centerLabel}>Spent</Text>
              <Text style={styles.centerValue}>{moneyShort(total)}</Text>
            </View>
          )}
        />
      </View>

      {data.slice(0, 5).map((d) => {
        const cat = getCategory(d.name);
        const pct = total > 0 ? Math.round((d.value / total) * 100) : 0;
        return (
          <View key={d.name} style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: cat.color }]} />
            <Text style={styles.legendName}>{d.name}</Text>
            <Text style={styles.legendPct}>{pct}%</Text>
            <Text style={styles.legendAmt}>{money(d.value)}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  centerLabel: { fontSize: 12, color: colors.muted },
  centerValue: { fontSize: 20, fontWeight: "800", color: colors.text },
  legendRow: { flexDirection: "row", alignItems: "center", paddingVertical: 7 },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  legendName: { flex: 1, fontSize: 14, color: colors.text, fontWeight: "600" },
  legendPct: { width: 44, fontSize: 13, color: colors.muted },
  legendAmt: { fontSize: 14, fontWeight: "700", color: colors.text },
});
