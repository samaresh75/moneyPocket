import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
  Pressable,
  Platform,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const MAX_W = 480; // content column width on tablets and web
const NATIVE = Platform.OS !== "web"; // native driver is not supported on web

const cardShadow = Platform.select({
  web: { boxShadow: "0px 8px 24px rgba(0,0,0,0.25)" },
  default: {
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
});

export default function WelcomeScreen({ onContinue }) {
  const { width: winW, height: winH } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const contentW = Math.min(winW, MAX_W);
  const logoSize = Math.max(120, Math.min(contentW * 0.5, winH * 0.26, 230));
  const titleSize = contentW < 360 ? 30 : 35;

  const logoScale = useRef(new Animated.Value(0.5)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const card1 = useRef(new Animated.Value(50)).current;
  const card2 = useRef(new Animated.Value(50)).current;
  const buttonY = useRef(new Animated.Value(40)).current;
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const intro = Animated.stagger(180, [
      Animated.parallel([
        Animated.spring(logoScale, { toValue: 1, friction: 6, useNativeDriver: NATIVE }),
        Animated.timing(fade, { toValue: 1, duration: 900, useNativeDriver: NATIVE }),
      ]),
      Animated.spring(card1, { toValue: 0, friction: 7, useNativeDriver: NATIVE }),
      Animated.spring(card2, { toValue: 0, friction: 7, useNativeDriver: NATIVE }),
      Animated.spring(buttonY, { toValue: 0, friction: 7, useNativeDriver: NATIVE }),
    ]);
    intro.start();

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, { toValue: -8, duration: 1800, useNativeDriver: NATIVE }),
        Animated.timing(float, { toValue: 8, duration: 1800, useNativeDriver: NATIVE }),
      ])
    );
    loop.start();

    return () => {
      intro.stop();
      loop.stop();
    };
  }, []);

  return (
    <LinearGradient colors={["#003C2E", "#006B4F", "#001F19"]} style={{ flex: 1 }}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={{ flexGrow: 1, alignItems: "center" }}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View
          style={[
            styles.content,
            {
              maxWidth: MAX_W,
              paddingTop: insets.top + (Platform.OS === "web" ? 32 : 20),
              paddingBottom: insets.bottom + 24,
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.brand}>
              money<Text style={{ color: "#FFC928" }}>Pocket</Text>
            </Text>
            <View style={styles.chip}>
              <Feather name="zap" size={11} color="#FFD84D" />
              <Text style={styles.chipText}>SMART FINANCE</Text>
            </View>
          </View>

          {/* Heading */}
          <Animated.View style={[styles.heading, { opacity: fade }]}>
            <Text style={[styles.title, { fontSize: titleSize }]}>Your money.</Text>
            <Text style={[styles.title, { fontSize: titleSize, color: "#FFD84D" }]}>Your control.</Text>
            <Text style={styles.description}>
              Track expenses, manage income and build better financial habits.
            </Text>
          </Animated.View>

          {/* Logo: fills the free space so nothing overlaps on small screens */}
          <View style={styles.logoArea}>
            <Animated.View
              style={{
                width: logoSize,
                height: logoSize,
                opacity: fade,
                transform: [{ scale: logoScale }, { translateY: float }],
              }}
            >
              <Image
                source={require("../assets/image.png")}
                style={{ width: "100%", height: "100%" }}
                resizeMode="contain"
              />
            </Animated.View>
          </View>

          {/* Balance card */}
          <Animated.View style={[styles.balanceCard, { opacity: fade, transform: [{ translateY: card1 }] }]}>
            <Text style={styles.cardLabel}>TOTAL BALANCE</Text>
            <Text style={styles.balance} numberOfLines={1} adjustsFontSizeToFit>
              ₹ 24,850.00
            </Text>
            <Text style={styles.cardSmall}>Your finances at a glance</Text>
          </Animated.View>

          {/* Expense card overlaps the corner of the balance card */}
          <Animated.View
            style={[styles.expenseCard, cardShadow, { opacity: fade, transform: [{ translateY: card2 }] }]}
          >
            <View>
              <Text style={[styles.cardLabel, { color: "#4B6B5F" }]}>THIS MONTH</Text>
              <Text style={styles.expense}>₹ 5,250</Text>
            </View>
            <View style={styles.expenseIcon}>
              <Feather name="trending-down" size={22} color="#0B6B45" />
            </View>
          </Animated.View>

          {/* Call to action */}
          <Animated.View style={[styles.bottom, { opacity: fade, transform: [{ translateY: buttonY }] }]}>
            <Pressable onPress={onContinue} style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
              <LinearGradient colors={["#FFD84D", "#FFB900"]} style={styles.button}>
                <Text style={styles.buttonText}>Get Started</Text>
                <View style={styles.arrow}>
                  <Feather name="arrow-right" size={22} color="#003C2E" />
                </View>
              </LinearGradient>
            </Pressable>
            <Text style={styles.bottomText}>SIMPLE • SMART • SECURE</Text>
          </Animated.View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, width: "100%", paddingHorizontal: 24 },

  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  brand: { fontSize: 23, color: "#FFFFFF", fontWeight: "800" },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  chipText: { color: "#FFD84D", fontSize: 10, fontWeight: "700", letterSpacing: 0.5 },

  heading: { marginTop: 28 },
  title: { color: "#FFFFFF", fontWeight: "800", lineHeight: 42 },
  description: { color: "#C5E0D5", fontSize: 14, lineHeight: 22, marginTop: 12 },

  logoArea: { flex: 1, minHeight: 150, alignItems: "center", justifyContent: "center", paddingVertical: 8 },

  balanceCard: {
    backgroundColor: "rgba(255,255,255,0.09)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.19)",
    borderRadius: 22,
    padding: 17,
    paddingBottom: 30,
  },
  cardLabel: { fontSize: 10, color: "#C5E0D5", fontWeight: "700", letterSpacing: 1.2 },
  balance: { fontSize: 29, color: "#FFFFFF", fontWeight: "800", marginTop: 8 },
  cardSmall: { color: "#B8D9C9", fontSize: 11, marginTop: 5 },

  expenseCard: {
    alignSelf: "flex-end",
    width: 200,
    marginTop: -22,
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  expense: { color: "#003C2E", fontSize: 21, fontWeight: "800", marginTop: 7 },
  expenseIcon: {
    backgroundColor: "#E4F6E9",
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  bottom: { marginTop: 22 },
  button: { height: 58, borderRadius: 18, flexDirection: "row", alignItems: "center", justifyContent: "center" },
  buttonText: { fontSize: 17, fontWeight: "800", color: "#003C2E" },
  arrow: { position: "absolute", right: 20 },
  bottomText: { textAlign: "center", color: "#A9CDBD", fontSize: 10, letterSpacing: 2, marginTop: 16 },
});