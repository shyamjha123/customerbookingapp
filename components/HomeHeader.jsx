import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Notification from "../components/Notification"; // adjust path if needed

export default function HomeHeader() {
  const router = useRouter();
  const [showNotification, setShowNotification] = useState(false);

  const handleBellPress = () => {
    setShowNotification(true);
  };

  return (
    <>
      <View style={styles.container}>
        <View>
          <Text style={styles.locationLabel}>Current Location</Text>
          <Text style={styles.location}>Bengaluru, India</Text>
        </View>

        <TouchableOpacity style={styles.iconBtn} onPress={handleBellPress}>
          <MaterialCommunityIcons
            name="bell-outline"
            size={22}
            color="#38bdf8"
          />
        </TouchableOpacity>
      </View>

      {/* Animated Notification */}
      {showNotification && (
        <Notification
          message="You have new ride updates & offers!"
          type="info"
          onPress={() => {
            setShowNotification(false);
            router.push("/notifications");
          }}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  locationLabel: {
    color: "#94a3b8",
    fontSize: 12,
  },
  location: {
    color: "#e5e7eb",
    fontSize: 16,
    fontWeight: "600",
  },
  iconBtn: {
    backgroundColor: "#0f172a",
    padding: 10,
    borderRadius: 14,
  },
});
