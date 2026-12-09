import { useEffect, useMemo, useState } from "react";
import { ScrollView, View, Text, Pressable, ActivityIndicator, StyleSheet, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Calendar } from "react-native-calendars";
import { BarChart } from "react-native-gifted-charts";
import { Feather } from "@expo/vector-icons";
import { format, isSameMonth, parseISO, startOfMonth, subMonths } from "date-fns";
import { useTransactions, useConfirmDelete } from "../../hooks/useTransactions";
import { compact, dayKey, expensesByCategory, money, totals } from "../../utils/format";
import { colors, getCategory, radius, shadow } from "../../theme";
import MonthPicker from "../../components/MonthPicker";
import TransactionItem from "../../components/TransactionItem";
import EmptyState from "../../components/EmptyState";

function Tile({ label, value, color, bg }) {
  return (
    <View style={[styles.tile, { backgroundColor: bg }]}>
      <Text style={styles.tileLabel}>{label}</Text>
      <Text style={[styles.tileValue, { color }]} numberOfLines={1} adjustsFontSizeToFit>
        {money(value)}
      </Text>
    </View>
  );
}

export default function Analytics() {
  const { transactions, isLoading } = useTransactions();
  const confirmDelete = useConfirmDelete();
  const { width } = useWindowDimensions();

  const [month, setMonth] = useState(startOfMonth(new Date()));
  const [selectedDay, setSelectedDay] = useState(null);

  useEffect(() => setSelectedDay(null), [month]);

  const monthTx = useMemo(
    () => transactions.filter((t) => isSameMonth(new Date(t.date), month)),
    [transactions, month]
  );
  const { income, expense } = useMemo(() => totals(monthTx), [monthTx]);
  const prevExpense = useMemo(
    () => totals(transactions.filter((t) => isSameMonth(new Date(t.date), subMonths(month, 1)))).expense,
    [transactions, month]
  );
  const change = prevExpense > 0 ? ((expense - prevExpense) / prevExpense) * 100 : null;
  const categories = useMemo(() => expensesByCategory(monthTx), [monthTx]);

  // Last 6 months of expenses (bars are tappable to jump to that month)
  const bars = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const d = subMonths(month, 5 - i);
        const value = totals(transactions.filter((t) => isSameMonth(new Date(t.date), d))).expense;
        return {
          value,
          label: format(d, "MMM"),
          frontColor: i === 5 ? colors.primary : "#D9D4FF",
          onPress: () => setMonth(startOfMonth(d)),
        };
      }),
    [transactions, month]
  );
  const chartWidth = width - 130;
  const barWidth = 28;
  const spacing = Math.max(10, (chartWidth - 6 * barWidth) / 6);
  const maxBar = Math.max(...bars.map((b) => b.value), 100);

  // Calendar data
  const dayTotals = useMemo(() => {
    const map = {};
    for (const t of monthTx) {
      if (t.type !== "expense") continue;
      const k = dayKey(t.date);
      map[k] = (map[k] || 0) + t.amount;
    }
    return map;
  }, [monthTx]);

  const dayList = selectedDay ? monthTx.filter((t) => dayKey(t.date) === selectedDay) : [];
  const dayExpense = dayList.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const todayKey = format(new Date(), "yyyy-MM-dd");

  const renderDay = ({ date }) => {
    const key = date.dateString;
    const total = dayTotals[key];
    const selected = key === selectedDay;
    return (
      <Pressable
        onPress={() => setSelectedDay(selected ? null : key)}
        style={[
          styles.day,
          selected && { backgroundColor: colors.primary },
          !selected && key === todayKey && { borderWidth: 1, borderColor: colors.primary },
        ]}
      >
        <Text style={[styles.dayNum, selected && { color: "#fff" }]}>{date.day}</Text>
        <Text style={[styles.dayAmt, selected && { color: "#ffffffd9" }]}>{total ? compact(total) : " "}</Text>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Analytics</Text>
        <MonthPicker month={month} onChange={setMonth} />

        {isLoading ? (
          <ActivityIndicator style={{ marginTop: 40 }} color={colors.primary} />
        ) : (
          <>
            {/* Monthly summary */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Monthly summary</Text>
              <View style={styles.tiles}>
                <Tile label="Income" value={income} color={colors.income} bg={colors.incomeSoft} />
                <Tile label="Expenses" value={expense} color={colors.expense} bg={colors.expenseSoft} />
              </View>
              <View style={styles.tiles}>
                <Tile label="Saved" value={income - expense} color={colors.primary} bg={colors.primarySoft} />
                <View style={[styles.tile, { backgroundColor: colors.bg, justifyContent: "center" }]}>
                  <Text style={styles.tileLabel}>vs last month</Text>
                  {change === null ? (
                    <Text style={[styles.tileValue, { color: colors.muted }]}>–</Text>
                  ) : (
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                      <Feather
                        name={change > 0 ? "arrow-up-right" : "arrow-down-right"}
                        size={18}
                        color={change > 0 ? colors.expense : colors.income}
                      />
                      <Text style={[styles.tileValue, { color: change > 0 ? colors.expense : colors.income }]}>
                        {Math.abs(change).toFixed(0)}%
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </View>

            {/* Last 6 months */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Last 6 months</Text>
              <Text style={styles.cardSub}>Tap a bar to open that month</Text>
              <View style={{ marginTop: 16, marginLeft: -6 }}>
                <BarChart
                  data={bars}
                  width={chartWidth}
                  barWidth={barWidth}
                  spacing={spacing}
                  initialSpacing={10}
                  roundedTop
                  hideRules
                  noOfSections={4}
                  maxValue={maxBar}
                  yAxisThickness={0}
                  xAxisThickness={0}
                  yAxisTextStyle={{ color: colors.muted, fontSize: 11 }}
                  xAxisLabelTextStyle={{ color: colors.muted, fontSize: 11 }}
                  formatYLabel={(v) => compact(Number(v))}
                  isAnimated
                />
              </View>
            </View>

            {/* Category breakdown */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Spending by category</Text>
              {categories.length === 0 ? (
                <EmptyState icon="pie-chart" title="No expenses this month" />
              ) : (
                <View style={{ marginTop: 12, gap: 16 }}>
                  {categories.map((c) => {
                    const cat = getCategory(c.name);
                    const pct = expense > 0 ? (c.value / expense) * 100 : 0;
                    return (
                      <View key={c.name}>
                        <View style={styles.catRow}>
                          <View style={[styles.catIcon, { backgroundColor: cat.color + "1F" }]}>
                            <Feather name={cat.icon} size={16} color={cat.color} />
                          </View>
                          <Text style={styles.catName}>{c.name}</Text>
                          <Text style={styles.catPct}>{pct.toFixed(0)}%</Text>
                          <Text style={styles.catAmt}>{money(c.value)}</Text>
                        </View>
                        <View style={styles.track}>
                          <View style={[styles.fill, { width: `${pct}%`, backgroundColor: cat.color }]} />
                        </View>
                      </View>
                    );
                  })}
                </View>
              )}
            </View>

            {/* Calendar history */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Calendar history</Text>
              <Text style={styles.cardSub}>Daily spending – tap a date for details</Text>
              <Calendar
                key={format(month, "yyyy-MM")}
                current={format(month, "yyyy-MM-dd")}
                firstDay={1}
                hideArrows
                hideExtraDays
                disableMonthChange
                renderHeader={() => <View />}
                dayComponent={renderDay}
                theme={{ calendarBackground: "transparent", textSectionTitleColor: colors.muted }}
                style={{ paddingLeft: 0, paddingRight: 0, marginTop: 8 }}
              />

              {selectedDay ? (
                <View style={{ marginTop: 14 }}>
                  <View style={styles.dayHeader}>
                    <Text style={styles.cardTitle}>{format(parseISO(selectedDay), "EEEE, d MMM")}</Text>
                    <Text style={{ color: colors.expense, fontWeight: "800" }}>-{money(dayExpense)}</Text>
                  </View>
                  {dayList.length === 0 ? (
                    <Text style={{ color: colors.muted, marginTop: 8 }}>No transactions on this day.</Text>
                  ) : (
                    <View style={{ marginTop: 10 }}>
                      {dayList.map((tx) => (
                        <TransactionItem key={tx.$id} tx={tx} onLongPress={() => confirmDelete(tx)} />
                      ))}
                    </View>
                  )}
                </View>
              ) : null}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 16, paddingBottom: 130 },
  title: { fontSize: 26, fontWeight: "800", color: colors.text },
  card: { backgroundColor: colors.card, borderRadius: radius.xl, padding: 20, ...shadow },
  cardTitle: { fontSize: 17, fontWeight: "800", color: colors.text },
  cardSub: { fontSize: 12, color: colors.muted, marginTop: 2 },
  tiles: { flexDirection: "row", gap: 12, marginTop: 12 },
  tile: { flex: 1, borderRadius: radius.md, padding: 14 },
  tileLabel: { fontSize: 12, color: colors.muted, marginBottom: 4 },
  tileValue: { fontSize: 18, fontWeight: "800" },
  catRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  catIcon: { width: 30, height: 30, borderRadius: 10, alignItems: "center", justifyContent: "center", marginRight: 10 },
  catName: { flex: 1, fontSize: 14, fontWeight: "700", color: colors.text },
  catPct: { width: 42, fontSize: 12, color: colors.muted },
  catAmt: { fontSize: 14, fontWeight: "700", color: colors.text },
  track: { height: 8, borderRadius: 4, backgroundColor: colors.bg, overflow: "hidden" },
  fill: { height: 8, borderRadius: 4 },
  day: { width: 42, height: 46, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  dayNum: { fontSize: 14, fontWeight: "700", color: colors.text },
  dayAmt: { fontSize: 9, fontWeight: "700", color: colors.expense, marginTop: 1 },
  dayHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
});
