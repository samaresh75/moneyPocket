
import React, { useEffect, useRef } from "react";

import {
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  useWindowDimensions,
  Platform,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

export default function WelcomeScreen({ onContinue }) {
  const { width, height } = useWindowDimensions();

  const isWeb = Platform.OS === "web";
  const isSmall = width < 380;
  const isTablet = width >= 768;

  const logoScale = useRef(new Animated.Value(0.5)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const card1 = useRef(new Animated.Value(40)).current;
  const card2 = useRef(new Animated.Value(40)).current;
  const buttonY = useRef(new Animated.Value(30)).current;
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const entrance = Animated.stagger(180, [
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 6,
          useNativeDriver: true,
        }),
        Animated.timing(fade, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),

      Animated.spring(card1, {
        toValue: 0,
        friction: 7,
        useNativeDriver: true,
      }),

      Animated.spring(card2, {
        toValue: 0,
        friction: 7,
        useNativeDriver: true,
      }),

      Animated.spring(buttonY, {
        toValue: 0,
        friction: 7,
        useNativeDriver: true,
      }),
    ]);

    const floating = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: -8,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 8,
          duration: 1800,
          useNativeDriver: true,
        }),
      ])
    );

    entrance.start();
    floating.start();

    return () => {
      entrance.stop();
      floating.stop();
    };
  }, []);

  const logoSize = Math.min(
    isTablet ? 270 : width * 0.52,
    height * 0.29
  );

  return (
    <LinearGradient
      colors={["#003C2E", "#006B4F", "#001F19"]}
      style={styles.container}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="#003C2E"
      />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            {
              minHeight: isWeb ? Math.min(height, 900) : height,
            },
          ]}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View
            style={[
              styles.main,
              {
                maxWidth: isWeb ? 1100 : "100%",
                alignSelf: "center",
                width: "100%",
                paddingHorizontal: isTablet ? 50 : 24,
              },
            ]}
          >
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.brand}>
                money
                <Text style={styles.brandGold}>Pocket</Text>
              </Text>

              <View style={styles.secure}>
                <Text style={styles.secureText}>
                  ✦ SMART FINANCE
                </Text>
              </View>
            </View>

            {/* Responsive content */}
            <View
              style={[
                styles.content,
                isWeb && isTablet && styles.webContent,
              ]}
            >
              {/* Left section */}
              <View
                style={[
                  styles.leftSection,
                  isWeb && isTablet && styles.webLeft,
                ]}
              >
                <Animated.View
                  style={[
                    styles.heading,
                    { opacity: fade },
                  ]}
                >
                  <Text
                    style={[
                      styles.headingText,
                      {
                        fontSize: isSmall ? 30 : isTablet ? 48 : 35,
                      },
                    ]}
                  >
                    Your money.
                  </Text>

                  <Text
                    style={[
                      styles.headingGold,
                      {
                        fontSize: isSmall ? 30 : isTablet ? 48 : 35,
                      },
                    ]}
                  >
                    Your control.
                  </Text>

                  <Text style={styles.description}>
                    Track expenses, manage income and
                    build better financial habits.
                  </Text>
                </Animated.View>

                {/* Logo */}
                <Animated.View
                  style={[
                    styles.logoArea,
                    {
                      width: logoSize,
                      height: logoSize,
                      opacity: fade,
                      transform: [
                        { scale: logoScale },
                        { translateY: float },
                      ],
                    },
                  ]}
                >
                  <Image
                    source={require("../assets/image.png")}
                    style={styles.logo}
                    resizeMode="contain"
                  />
                </Animated.View>
              </View>

              {/* Right section */}
              <View
                style={[
                  styles.rightSection,
                  isWeb && isTablet && styles.webRight,
                ]}
              >
                {/* Balance Card */}
                <Animated.View
                  style={[
                    styles.balanceCard,
                    {
                      opacity: fade,
                      transform: [{ translateY: card1 }],
                    },
                  ]}
                >
                  <Text style={styles.cardLabel}>
                    ✦ TOTAL BALANCE
                  </Text>

                  <Text style={styles.balance}>
                    ₹ 24,850.00
                  </Text>

                  <Text style={styles.cardSmall}>
                    Your finances at a glance
                  </Text>
                </Animated.View>

                {/* Expense Card */}
                <Animated.View
                  style={[
                    styles.expenseCard,
                    {
                      opacity: fade,
                      transform: [{ translateY: card2 }],
                    },
                  ]}
                >
                  <View>
                    <Text style={styles.expenseLabel}>
                      THIS MONTH
                    </Text>

                    <Text style={styles.expense}>
                      ₹ 5,250
                    </Text>
                  </View>

                  <View style={styles.expenseIcon}>
                    <Text style={{ fontSize: 23 }}>
                      📉
                    </Text>
                  </View>
                </Animated.View>
              </View>
            </View>

            {/* Bottom CTA */}
            <Animated.View
              style={[
                styles.bottom,
                {
                  opacity: fade,
                  transform: [{ translateY: buttonY }],
                },
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={onContinue}
                style={styles.buttonWrapper}
              >
                <LinearGradient
                  colors={["#FFD84D", "#FFB900"]}
                  style={styles.button}
                >
                  <Text style={styles.buttonText}>
                    Get Started
                  </Text>

                  <Text style={styles.arrow}>→</Text>
                </LinearGradient>
              </TouchableOpacity>

              <Text style={styles.bottomText}>
                SIMPLE • SMART • SECURE
              </Text>
            </Animated.View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: "100%",
  },

  safeArea: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
  },

  main: {
    flex: 1,
    justifyContent: "space-between",
    paddingTop: 20,
    paddingBottom: 24,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  brand: {
    fontSize: 23,
    color: "#FFFFFF",
    fontWeight: "900",
  },

  brandGold: {
    color: "#FFC928",
  },

  secure: {
    backgroundColor: "#FFFFFF15",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },

  secureText: {
    color: "#FFD84D",
    fontSize: 9,
    fontWeight: "800",
  },

  content: {
    flexGrow: 1,
    justifyContent: "center",
  },

  webContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 50,
  },

  leftSection: {
    alignItems: "flex-start",
  },

  webLeft: {
    flex: 1,
  },

  heading: {
    marginTop: 35,
  },

  headingText: {
    color: "#FFFFFF",
    fontWeight: "900",
  },

  headingGold: {
    color: "#FFD84D",
    fontWeight: "900",
  },

  description: {
    color: "#C5E0D5",
    fontSize: 14,
    lineHeight: 23,
    marginTop: 12,
    maxWidth: 380,
  },

  logoArea: {
    alignSelf: "center",
    marginTop: 12,
  },

  logo: {
    width: "100%",
    height: "100%",
  },

  rightSection: {
    marginTop: 15,
    gap: 14,
  },

  webRight: {
    flex: 1,
    maxWidth: 420,
  },

  balanceCard: {
    backgroundColor: "#FFFFFF17",
    borderWidth: 1,
    borderColor: "#FFFFFF30",
    borderRadius: 22,
    padding: 20,
  },

  cardLabel: {
    fontSize: 10,
    color: "#C5E0D5",
    fontWeight: "800",
    letterSpacing: 1.2,
  },

  balance: {
    fontSize: 29,
    color: "#FFFFFF",
    fontWeight: "900",
    marginTop: 8,
  },

  cardSmall: {
    color: "#B8D9C9",
    fontSize: 11,
    marginTop: 5,
  },

  expenseCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    padding: 17,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 8,

    ...Platform.select({
      web: {
        boxShadow: "0px 8px 20px rgba(0,0,0,0.18)",
      },
      default: {},
    }),
  },

  expenseLabel: {
    fontSize: 10,
    color: "#64748B",
    fontWeight: "800",
    letterSpacing: 1,
  },

  expense: {
    color: "#003C2E",
    fontSize: 23,
    fontWeight: "900",
    marginTop: 7,
  },

  expenseIcon: {
    backgroundColor: "#E4F6E9",
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  bottom: {
    marginTop: 25,
  },

  buttonWrapper: {
    width: "100%",
  },

  button: {
    height: 58,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  buttonText: {
    fontSize: 17,
    fontWeight: "900",
    color: "#003C2E",
  },

  arrow: {
    position: "absolute",
    right: 22,
    fontSize: 24,
    color: "#003C2E",
  },

  bottomText: {
    textAlign: "center",
    color: "#A9CDBD",
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 18,
  },
});
