import { useMemo } from "react";
import { ScrollView, View, Text, Pressable, RefreshControl, ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { isSameMonth } from "date-fns";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useAuth } from "../../context/AuthContext";
import { useTransactions, useConfirmDelete } from "../../hooks/useTransactions";
import { totals, expensesByCategory } from "../../utils/format";
import { colors, radius, shadow } from "../../theme";
import BalanceCard from "../../components/BalanceCard";
import SpendingDonut from "../../components/SpendingDonut";
import TransactionItem from "../../components/TransactionItem";
import EmptyState from "../../components/EmptyState";

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

export default function Home() {
  const { user } = useAuth();
  const { transactions, isLoading, isRefetching, refetch } = useTransactions();
  const confirmDelete = useConfirmDelete();

  const { income, expense, balance } = useMemo(() => totals(transactions), [transactions]);

  const monthExpenses = useMemo(
    () => transactions.filter((t) => t.type === "expense" && isSameMonth(new Date(t.date), new Date())),
    [transactions]
  );
  const monthTotal = useMemo(() => monthExpenses.reduce((s, t) => s + t.amount, 0), [monthExpenses]);
  const breakdown = useMemo(() => expensesByCategory(monthExpenses), [monthExpenses]);
  const recent = transactions.slice(0, 5);
  const firstName = (user?.name || "there").split(" ")[0];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={colors.primary} />}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.hello}>{greeting()},</Text>
            <Text style={styles.name}>{firstName} 👋</Text>
          </View>
          <Pressable onPress={() => router.push("/profile")} style={styles.avatar}>
            <Text style={styles.avatarText}>{firstName[0]?.toUpperCase()}</Text>
          </Pressable>
        </View>

        {isLoading ? (
          <ActivityIndicator style={{ marginTop: 60 }} color={colors.primary} />
        ) : (
          <>
            <Animated.View entering={FadeInDown.delay(0).springify()}>
              <BalanceCard balance={balance} income={income} expense={expense} />
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(80).springify()} style={styles.shortcuts}>
              <Pressable
                style={[styles.shortcut, { backgroundColor: colors.text }]}
                onPress={() => router.push({ pathname: "/add-transaction", params: { type: "expense" } })}
              >
                <Feather name="minus-circle" size={20} color="#fff" />
                <Text style={styles.shortcutText}>Add expense</Text>
              </Pressable>
              <Pressable
                style={[styles.shortcut, { backgroundColor: colors.incomeSoft }]}
                onPress={() => router.push({ pathname: "/add-transaction", params: { type: "income" } })}
              >
                <Feather name="plus-circle" size={20} color={colors.income} />
                <Text style={[styles.shortcutText, { color: colors.income }]}>Add income</Text>
              </Pressable>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(160).springify()} style={styles.card}>
              <Text style={styles.cardTitle}>Spending breakdown</Text>
              <Text style={styles.cardSub}>This month</Text>
              <SpendingDonut data={breakdown} total={monthTotal} />
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(240).springify()}>
              <View style={styles.sectionRow}>
                <Text style={styles.cardTitle}>Recent transactions</Text>
                <Pressable onPress={() => router.push("/expenses")} hitSlop={10}>
                  <Text style={styles.seeAll}>See all</Text>
                </Pressable>
              </View>
              {recent.length === 0 ? (
                <View style={styles.card}>
                  <EmptyState icon="inbox" title="No transactions yet" subtitle="Tap + to add your first one." />
                </View>
              ) : (
                recent.map((tx) => <TransactionItem key={tx.$id} tx={tx} onLongPress={() => confirmDelete(tx)} />)
              )}
            </Animated.View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 18, paddingBottom: 130 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  hello: { fontSize: 14, color: colors.muted },
  name: { fontSize: 24, fontWeight: "800", color: colors.text },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: colors.primary, fontSize: 18, fontWeight: "800" },
  shortcuts: { flexDirection: "row", gap: 12 },
  shortcut: {
    flex: 1,
    height: 54,
    borderRadius: radius.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  shortcutText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  card: { backgroundColor: colors.card, borderRadius: radius.xl, padding: 20, ...shadow },
  cardTitle: { fontSize: 17, fontWeight: "800", color: colors.text },
  cardSub: { fontSize: 12, color: colors.muted, marginTop: 2 },
  sectionRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  seeAll: { color: colors.primary, fontWeight: "700" },
});
