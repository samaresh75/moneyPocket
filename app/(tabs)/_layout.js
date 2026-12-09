import { View, Pressable, StyleSheet } from "react-native";
import { Tabs, router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { colors, shadow } from "../../theme";

const tabIcon = (name) => ({ color }) => <Feather name={name} size={22} color={color} />;

function AddButton() {
  return (
    <View style={styles.addWrap}>
      <Pressable
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          router.push("/add-transaction");
        }}
        style={styles.addBtn}
      >
        <Feather name="plus" size={28} color="#fff" />
      </Pressable>
    </View>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
        tabBarStyle: {
          height: 62 + insets.bottom,
          paddingTop: 8,
          paddingBottom: insets.bottom + 6,
          backgroundColor: colors.card,
          borderTopWidth: 0,
          ...shadow,
          shadowOffset: { width: 0, height: -4 },
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: tabIcon("home") }} />
      <Tabs.Screen name="expenses" options={{ title: "Expenses", tabBarIcon: tabIcon("list") }} />
      <Tabs.Screen name="add" options={{ tabBarButton: () => <AddButton /> }} />
      <Tabs.Screen name="analytics" options={{ title: "Analytics", tabBarIcon: tabIcon("pie-chart") }} />
      <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: tabIcon("user") }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  addWrap: { flex: 1, alignItems: "center" },
  addBtn: {
    width: 58,
    height: 58,
    borderRadius: 29,
    marginTop: -20,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
});
