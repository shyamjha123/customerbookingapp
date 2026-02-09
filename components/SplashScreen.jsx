import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function CustomSplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>GO MY Driver</Text>
      <Text style={styles.subtitle}>Your Ride, Your Way</Text>
      <ActivityIndicator size="large" color="#38bdf8" style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#38bdf8",
    marginBottom: 10,
  },
  subtitle: {
    color: "#94a3b8",
    fontSize: 16,
    marginBottom: 40,
  },
  loader: {
    marginTop: 20,
  },
});
