import {View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useQueryClient } from "@tanstack/react-query";
import { Feather } from "@expo/vector-icons";
import { useAuth } from "../../context/AuthContext";
import { useTransactions } from "../../hooks/useTransactions";
import { colors, radius, shadow } from "../../theme";
import Button from "../../components/Button";
import { confirmAction } from "../../utils/dialog";
export default function Profile() {
  const { user, logout } = useAuth();
  const { transactions } = useTransactions();
  const qc = useQueryClient();

  const onLogout = () =>
  confirmAction("Log out?", "You can log back in anytime.", "Log out", async () => {
    await logout();
    qc.clear();
  });
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={["top"]}>
      <View style={styles.content}>
        <Text style={styles.title}>Profile</Text>

        <View style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{(user?.name || "?")[0].toUpperCase()}</Text>
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <View style={styles.pill}>
            <Feather name="list" size={14} color={colors.primary} />
            <Text style={styles.pillText}>{transactions.length} transactions tracked</Text>
          </View>
        </View>

        <Button title="Log out" variant="outline" onPress={onLogout} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 20 },
  title: { fontSize: 26, fontWeight: "800", color: colors.text },
  card: { backgroundColor: colors.card, borderRadius: radius.xl, padding: 28, alignItems: "center", ...shadow },
  avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center" },
  avatarText: { fontSize: 34, fontWeight: "800", color: colors.primary },
  name: { fontSize: 20, fontWeight: "800", color: colors.text, marginTop: 14 },
  email: { fontSize: 14, color: colors.muted, marginTop: 2 },
  pill: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 16, backgroundColor: colors.primarySoft, paddingHorizontal: 14, height: 34, borderRadius: 17 },
  pillText: { fontSize: 13, fontWeight: "700", color: colors.primary },
});
