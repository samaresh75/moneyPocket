import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { format } from "date-fns";
import Feather from "../components/Icon";
import Button from "../components/Button";
import { useAddTransaction } from "../hooks/useTransactions";
import { colors, CURRENCY, EXPENSE_CATEGORIES, INCOME_CATEGORIES, radius } from "../theme";

// The native date picker does not exist on web, so load it only on Android / iOS.
const DateTimePicker = Platform.OS === "web" ? null : require("@react-native-community/datetimepicker").default;

const buzz = (fn) => {
  try {
    if (Platform.OS !== "web") fn();
  } catch {}
};

// Works when the page is opened directly by URL on web (no history to go back to).
const close = () => (router.canGoBack() ? router.back() : router.replace("/"));

export default function AddTransaction() {
  const params = useLocalSearchParams();
  const add = useAddTransaction();

  const [type, setType] = useState(params.type === "income" ? "income" : "expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(null);
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [error, setError] = useState("");

  const categories = type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
  const accent = type === "expense" ? colors.expense : colors.income;

  const switchType = (next) => {
    buzz(() => Haptics.selectionAsync());
    setType(next);
    setCategory(null);
    setError("");
  };

  const onAmountChange = (text) => {
    const clean = text.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1");
    const [whole, decimals] = clean.split(".");
    setAmount(decimals !== undefined ? `${whole}.${decimals.slice(0, 2)}` : clean);
    setError("");
  };

  const onSave = async () => {
    const value = parseFloat(amount);
    if (!value || value <= 0) return setError("Enter an amount greater than zero.");
    if (!category) return setError("Pick a category.");
    setError("");
    try {
      await add.mutateAsync({ type, amount: value, category, note: note.trim(), date: date.toISOString() });
      buzz(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
      close();
    } catch (e) {
      setError(e?.message || "Could not save. Please try again.");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.header}>
          <Text style={styles.title}>New transaction</Text>
          <Pressable onPress={close} style={styles.close} hitSlop={10}>
            <Feather name="x" size={20} color={colors.text} />
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.toggle}>
            {["expense", "income"].map((t) => (
              <Pressable
                key={t}
                onPress={() => switchType(t)}
                style={[styles.toggleBtn, type === t && { backgroundColor: t === "expense" ? colors.expense : colors.income }]}
              >
                <Text style={[styles.toggleText, type === t && { color: "#fff" }]}>
                  {t === "expense" ? "Expense" : "Income"}
                </Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.amountWrap}>
            <Text style={[styles.currency, { color: accent }]}>{CURRENCY}</Text>
            <TextInput
              value={amount}
              onChangeText={onAmountChange}
              placeholder="0"
              placeholderTextColor="#C9CCD5"
              keyboardType="decimal-pad"
              style={[styles.amountInput, { color: accent }]}
              maxLength={12}
            />
          </View>

          <Text style={styles.label}>Category</Text>
          <View style={styles.grid}>
            {categories.map((c) => {
              const active = category === c.name;
              return (
                <Pressable
                  key={c.name}
                  onPress={() => {
                    buzz(() => Haptics.selectionAsync());
                    setCategory(c.name);
                    setError("");
                  }}
                  style={[styles.catItem, active && { borderColor: c.color, backgroundColor: c.color + "14" }]}
                >
                  <View style={[styles.catIcon, { backgroundColor: c.color + "1F" }]}>
                    <Feather name={c.icon} size={20} color={c.color} />
                  </View>
                  <Text style={[styles.catText, active && { color: colors.text, fontWeight: "800" }]} numberOfLines={1}>
                    {c.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.label}>Date</Text>
          {Platform.OS === "web" ? (
            React.createElement("input", {
              type: "date",
              value: format(date, "yyyy-MM-dd"),
              max: format(new Date(), "yyyy-MM-dd"),
              onChange: (e) => e.target.value && setDate(new Date(e.target.value + "T12:00:00")),
              style: {
                height: 52,
                border: "none",
                borderRadius: 14,
                padding: "0 16px",
                fontSize: 15,
                backgroundColor: "#fff",
                color: "#12141A",
                fontFamily: "inherit",
              },
            })
          ) : (
            <>
              <Pressable style={styles.field} onPress={() => setShowPicker((s) => !s)}>
                <Feather name="calendar" size={18} color={colors.muted} />
                <Text style={styles.fieldText}>{format(date, "EEE, d MMM yyyy")}</Text>
              </Pressable>
              {showPicker && DateTimePicker ? (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display={Platform.OS === "ios" ? "inline" : "default"}
                  maximumDate={new Date()}
                  onChange={(event, selected) => {
                    if (Platform.OS === "android") setShowPicker(false);
                    if (selected) setDate(selected);
                  }}
                />
              ) : null}
            </>
          )}

          <Text style={styles.label}>Note (optional)</Text>
          <View style={styles.field}>
            <Feather name="edit-3" size={18} color={colors.muted} />
            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="e.g. Lunch with friends"
              placeholderTextColor={colors.muted}
              style={[styles.fieldText, { flex: 1 }]}
              maxLength={120}
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Button
            title={type === "expense" ? "Save expense" : "Save income"}
            onPress={onSave}
            loading={add.isPending}
            style={{ backgroundColor: accent }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 20, paddingBottom: 8 },
  title: { fontSize: 22, fontWeight: "800", color: colors.text },
  close: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" },
  content: { padding: 20, paddingTop: 8, paddingBottom: 30 },
  toggle: { flexDirection: "row", backgroundColor: colors.card, borderRadius: radius.lg, padding: 4 },
  toggleBtn: { flex: 1, height: 44, borderRadius: radius.md, alignItems: "center", justifyContent: "center" },
  toggleText: { fontSize: 15, fontWeight: "700", color: colors.muted },
  amountWrap: { flexDirection: "row", alignItems: "center", justifyContent: "center", marginVertical: 26 },
  currency: { fontSize: 38, fontWeight: "800", marginRight: 6 },
  amountInput: { fontSize: 52, fontWeight: "800", width: 200, textAlign: "left", padding: 0 },
  label: { fontSize: 13, fontWeight: "700", color: colors.muted, marginTop: 18, marginBottom: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  catItem: {
    width: "23%",
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  catIcon: { width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  catText: { marginTop: 6, fontSize: 11, fontWeight: "600", color: colors.muted },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    height: 52,
    paddingHorizontal: 16,
    borderRadius: radius.md,
    backgroundColor: colors.card,
  },
  fieldText: { fontSize: 15, color: colors.text },
  footer: { padding: 20, paddingTop: 8, gap: 10 },
  error: { color: colors.expense, fontSize: 14, fontWeight: "600", textAlign: "center" },
});