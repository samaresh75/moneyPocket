import { useMemo, useState } from "react";
import { SectionList, View, Text, RefreshControl, ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { isSameMonth, startOfMonth } from "date-fns";
import useDebounce from "../../hooks/useDebounce";
import { useTransactions, useConfirmDelete } from "../../hooks/useTransactions";
import { groupByDay, money, totals } from "../../utils/format";
import { colors } from "../../theme";
import SearchBar from "../../components/SearchBar";
import MonthPicker from "../../components/MonthPicker";
import CategoryChips from "../../components/CategoryChips";
import TransactionItem from "../../components/TransactionItem";
import EmptyState from "../../components/EmptyState";

export default function Expenses() {
  const { transactions, isLoading, isRefetching, refetch } = useTransactions();
  const confirmDelete = useConfirmDelete();

  const [month, setMonth] = useState(startOfMonth(new Date())); // null = all time
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const query = useDebounce(search, 250).trim().toLowerCase();

  const filtered = useMemo(
    () =>
      transactions.filter((t) => {
        if (month && !isSameMonth(new Date(t.date), month)) return false;
        if (category !== "All" && t.category !== category) return false;
        if (query) {
          const hay = `${t.note || ""} ${t.category} ${t.amount}`.toLowerCase();
          if (!hay.includes(query)) return false;
        }
        return true;
      }),
    [transactions, month, category, query]
  );

  const sections = useMemo(() => groupByDay(filtered), [filtered]);
  const { income, expense } = useMemo(() => totals(filtered), [filtered]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={["top"]}>
      <View style={styles.top}>
        <Text style={styles.title}>Expenses</Text>
        <SearchBar value={search} onChangeText={setSearch} />
        <MonthPicker month={month} onChange={setMonth} allowAll />
        <CategoryChips value={category} onChange={setCategory} />
        <View style={styles.summary}>
          <Text style={styles.summaryText}>{filtered.length} transactions</Text>
          <Text style={styles.summaryText}>
            <Text style={{ color: colors.expense, fontWeight: "700" }}>-{money(expense)}</Text>
            {"   "}
            <Text style={{ color: colors.income, fontWeight: "700" }}>+{money(income)}</Text>
          </Text>
        </View>
      </View>

      {isLoading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color={colors.primary} />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(t) => t.$id}
          stickySectionHeadersEnabled={false}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={colors.primary} />}
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              {section.total > 0 ? <Text style={styles.sectionTotal}>-{money(section.total)}</Text> : null}
            </View>
          )}
          renderItem={({ item }) => <TransactionItem tx={item} onLongPress={() => confirmDelete(item)} />}
          ListEmptyComponent={
            <EmptyState
              icon="search"
              title="Nothing found"
              subtitle="Try another month, category or search term. Long-press a transaction to delete it."
            />
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  top: { paddingHorizontal: 20, paddingTop: 8, gap: 12 },
  title: { fontSize: 26, fontWeight: "800", color: colors.text },
  summary: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  summaryText: { fontSize: 13, color: colors.muted },
  list: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 130 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", paddingTop: 14, paddingBottom: 10 },
  sectionTitle: { fontSize: 14, fontWeight: "700", color: colors.muted },
  sectionTotal: { fontSize: 13, fontWeight: "700", color: colors.muted },
});
