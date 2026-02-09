import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider, // Keep ThemeProvider for UI theming
} from "@react-navigation/native"; // Keep for theming
import { Stack } from "expo-router"; // Keep Stack for navigation structure
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import CustomSplashScreen from "../components/SplashScreen";
// import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

// Prevent auto hiding splash before everything is ready
SplashScreen.preventAutoHideAsync();

// For UI preparation, we'll hide the splash screen immediately
// In a real app, you'd hide it after fonts/assets are loaded and auth is checked.
SplashScreen.hideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [isAppReady, setIsAppReady] = useState(false);

  useEffect(() => {
    // Simulate app initialization (e.g., loading fonts, checking auth)
    const timer = setTimeout(() => {
      setIsAppReady(true);
    }, 2500); // Show splash for 2.5 seconds on launch

    return () => clearTimeout(timer);
  }, []);

  if (!isAppReady) {
    return <CustomSplashScreen />;
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        {/* Auth + Main Screens (single stack) */}
        <Stack.Screen name="splash" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="verifyOtp" options={{ headerShown: false }} />
        {/* <Stack.Screen name="profileSetup" options={{ headerShown: false }} />
        <Stack.Screen
          name="profileSetupApproval"
          options={{ headerShown: false }}
        /> */}
        {/* Corrected name */}
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="myRidesScreen" options={{ headerShown: false }} />
        <Stack.Screen name="walletScreen" options={{ headerShown: false }} />
        <Stack.Screen name="profileScreen" options={{ headerShown: false }} />
        <Stack.Screen
          name="editProfileScreen"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Valetscreen"
          options={{
            headerTitle: "Go My Driver", // Custom title
            headerShown: true, // Header दिखाएं
             headerBackTitle: "Home",
            headerStyle: {
              backgroundColor: '#020617', // Background color
            },
            headerTintColor: '#f8fafc', // Text color
          }}
        />
        {/* <Stack.Screen name="PostLoadScreen" options={{ headerShown: false }} />
        <Stack.Screen name="MyLoadsScreen" options={{ headerShown: false }} />
        <Stack.Screen
          name="LoadDetailsScreen"
          options={{ headerShown: false }}
        /> */}
        {/* <Stack.Screen name="LiveChatScreen" options={{ headerShown: false }} />
        <Stack.Screen name="BidReviewScreen" options={{ headerShown: false }} />
        <Stack.Screen name="confirmBooking" options={{ headerShown: false }} />
        <Stack.Screen name="TrackingScreen" options={{ headerShown: false }} /> */}
        {/* <Stack.Screen
          name="LoadDetailScreen"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="LiveChatScreen" options={{ headerShown: false }} />
        <Stack.Screen name="BidSubmitScreen" options={{ headerShown: false }} />
        <Stack.Screen name="myTrips" options={{ headerShown: false }} />
        <Stack.Screen
          name="TripDetailScreen"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="TrackingScreen" options={{ headerShown: false }} />
        <Stack.Screen
          name="SubscriptionScreen"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SubscriptionDetails"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="ProfileScreen" options={{ headerShown: false }} /> */}
        {/* <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        /> */}
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
