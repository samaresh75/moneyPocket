import { KeyboardAvoidingView, Platform, ScrollView, View, Text, Image, StyleSheet } from "react-native";
import { colors, radius } from "../theme";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.bg }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <Image source={require("../assets/image.png")} style={styles.logo} resizeMode="contain" />
          <Text style={styles.tagline}>Know where your money goes</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          <View style={{ gap: 14, marginTop: 20 }}>{children}</View>
          <View style={styles.footer}>{footer}</View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 64, paddingBottom: 52, alignItems: "center", backgroundColor: "#EAF7EF" },
  logo: { width: 120, height: 120 },
  tagline: { color: "#0B6B45", fontSize: 14, fontWeight: "600", marginTop: 6 },
  card: {
    flex: 1,
    marginTop: -28,
    backgroundColor: colors.card,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: 24,
  },
  title: { fontSize: 24, fontWeight: "800", color: colors.text },
  subtitle: { fontSize: 14, color: colors.muted, marginTop: 4 },
  footer: { marginTop: 22, alignItems: "center" },
});
