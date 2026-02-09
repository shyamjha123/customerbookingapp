import { StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

export default function SafetyBanner() {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name="shield-check" size={22} color="#22c55e" />
      <Text style={styles.text}>
        Verified drivers • Live tracking • 24/7 Support
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#0f172a",
    marginHorizontal: 16,
    padding: 14,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  text: {
    color: "#cbd5f5",
    marginLeft: 10,
    fontSize: 13,
  },
});
