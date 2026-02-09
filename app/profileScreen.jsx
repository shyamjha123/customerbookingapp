import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router"; // navigation
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BottomTabs from "../components/bottom-tabs";

const user = {
  name: "Neha Gupta",
  email: "nehag@example.com",
  phone: "+91 9876543210",
  profilePic:
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&q=80",
};

export default function ProfileScreen() {
  const router = useRouter();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        friction: 5,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    setShowLogoutModal(false);
    router.replace("/login"); // navigate to login page
  };

  return (
    <>
      <ScrollView style={styles.container}>
        {/* HEADER */}
        <LinearGradient
          colors={["#2563eb", "#22c55e"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <Animated.Image
            source={{ uri: user.profilePic }}
            style={[styles.profilePic, { transform: [{ scale: scaleAnim }] }]}
          />
          <Text style={styles.userName}>{user.name}</Text>
        </LinearGradient>

        {/* INFO CARDS */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoText}>{user.email}</Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Phone</Text>
            <Text style={styles.infoText}>{user.phone}</Text>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => router.push("/editProfileScreen")}
          >
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* LOGOUT CONFIRMATION MODAL */}
        <Modal
          transparent
          visible={showLogoutModal}
          animationType="fade"
          onRequestClose={() => setShowLogoutModal(false)}
        >
          <View style={styles.modalOverlay}>
            <Animated.View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Logout</Text>
              <Text style={styles.modalMessage}>
                Are you sure you want to logout?
              </Text>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: "#f43f5e" }]}
                  onPress={confirmLogout}
                >
                  <Text style={styles.modalButtonText}>Yes</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: "#2563eb" }]}
                  onPress={() => setShowLogoutModal(false)}
                >
                  <Text style={styles.modalButtonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          </View>
        </Modal>
      </ScrollView>
      <BottomTabs />
    </>
  );
}

/* ------------------ STYLES ------------------ */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },

  /* HEADER */
  header: {
    paddingVertical: 40,
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
  },
  profilePic: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#ffffff",
    marginBottom: 12,
  },
  userName: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "700",
  },

  /* INFO CARD */
  infoCard: {
    backgroundColor: "#0f172a",
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  infoLabel: {
    color: "#94a3b8",
    fontSize: 12,
    marginBottom: 4,
  },
  infoText: {
    color: "#e5e7eb",
    fontSize: 16,
    fontWeight: "600",
  },

  editButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    marginHorizontal: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 12,
  },
  editText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },

  logoutButton: {
    backgroundColor: "#f43f5e",
    paddingVertical: 14,
    marginHorizontal: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },
  logoutText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },

  /* MODAL */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#0f172a",
    width: "80%",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  modalTitle: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },
  modalMessage: {
    color: "#94a3b8",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 4,
  },
  modalButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
});
