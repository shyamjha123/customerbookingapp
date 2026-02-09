import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

const actions = [
  {
    title: "Instant Ride",
    subtitle: "Nearby drivers",
    icon: "lightning-bolt",
    colors: ["#38bdf8", "#0ea5e9"],
  },
  {
    title: "Schedule",
    subtitle: "Ride later",
    icon: "calendar-clock",
    colors: ["#22c55e", "#16a34a"],
  },
  {
    title: "Packages",
    subtitle: "Daily / Monthly",
    icon: "briefcase-variant",
    colors: ["#a78bfa", "#7c3aed"],
  },
];

export default function QuickActions() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Quick Actions</Text>

      <View style={styles.row}>
        {actions.map((item, index) => (
          <TouchableOpacity key={index} activeOpacity={0.85}>
            <LinearGradient
              colors={item.colors}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.card}
            >
              <MaterialCommunityIcons
                name={item.icon}
                size={28}
                color="#020617"
              />

              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginTop: 10,
    marginBottom: 20,
  },

  heading: {
    color: "#e5e7eb",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  card: {
    width: 110,
    height: 120,
    borderRadius: 18,
    padding: 14,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },

  title: {
    color: "#020617",
    fontWeight: "700",
    fontSize: 14,
  },

  subtitle: {
    color: "#020617",
    fontSize: 11,
    opacity: 0.8,
  },
});
