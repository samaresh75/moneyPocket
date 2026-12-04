
import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  View,
  StyleSheet,
} from "react-native";

import {
  Stack,
  useRouter,
  useSegments,
} from "expo-router";

import { StatusBar } from "expo-status-bar";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

import { SafeAreaProvider } from "react-native-safe-area-context";

import {
  AuthProvider,
  useAuth,
} from "../context/AuthContext";

import WelcomeScreen from "../components/WelcomeScreen";

import { colors } from "../theme";


function Gate() {
  const { user, loading } = useAuth();

  const segments = useSegments();
  const router = useRouter();

  const [welcomeDone, setWelcomeDone] = useState(false);


  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === "(auth)";

    // Wait until the welcome screen is completed.
    if (!user && !welcomeDone) return;

    // Logged out users can access authentication screens only.
    if (!user && !inAuthGroup) {
      router.replace("/login");
    }

    // Logged-in users should not access login/register.
    else if (user && inAuthGroup) {
      router.replace("/");
    }

  }, [user, loading, segments, welcomeDone, router]);


  // Welcome screen for logged-out users.
  const showWelcome =
    !loading && !user && !welcomeDone;


  return (
    <View style={styles.container}>

      <StatusBar style="light" />

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: colors.bg,
          },
        }}
      >
        <Stack.Screen
          name="add-transaction"
          options={{
            presentation: "modal",
          }}
        />
      </Stack>


      {/* Loading */}
      {loading && (
        <View style={[styles.overlay, styles.loading]}>
          <ActivityIndicator
            size="large"
            color="#FFD84D"
          />
        </View>
      )}


      {/* Welcome */}
      {showWelcome && (
        <View style={styles.overlay}>
          <WelcomeScreen
            onContinue={() => {
              setWelcomeDone(true);
              router.replace("/login");
            }}
          />
        </View>
      )}

    </View>
  );
}


export default function RootLayout() {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30000,
          },
        },
      })
  );

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={client}>
        <AuthProvider>
          <Gate />
        </AuthProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
  },

  loading: {
    backgroundColor: "#003C2E",
    alignItems: "center",
    justifyContent: "center",
  },
});
