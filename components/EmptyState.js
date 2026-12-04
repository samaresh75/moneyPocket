import { View, Text, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../theme";

export default function EmptyState({ icon = "inbox", title, subtitle }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.circle}>
        <Feather name={icon} size={26} color={colors.primary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", paddingVertical: 36, paddingHorizontal: 20 },
  circle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { marginTop: 14, fontSize: 16, fontWeight: "700", color: colors.text },
  sub: { marginTop: 4, fontSize: 13, color: colors.muted, textAlign: "center" },
});
