import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

const SCREEN_HEIGHT = Dimensions.get("window").height;

export default function BookingCard() {
  const [status, setStatus] = useState("idle");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

  const openForm = () => {
    setShowForm(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const closeForm = () => {
    Animated.timing(slideAnim, {
      toValue: SCREEN_HEIGHT,
      duration: 400,
      useNativeDriver: true,
    }).start(() => setShowForm(false));
  };

  const submitBooking = () => {
    closeForm();
    setStatus("searching");
    setMessage("Searching nearby drivers...");

    setTimeout(() => {
      setMessage("Driver found! Assigning...");
    }, 2000);

    setTimeout(() => {
      setStatus("assigned");
      setMessage("Driver on the way 👨‍✈️");
    }, 4000);
  };

  return (
    <>
      {/* MAIN CARD */}
      <View style={styles.card}>
        <Text style={styles.title}>Book a Professional Driver</Text>

        {status !== "idle" && (
          <View style={styles.statusBox}>
            {status === "searching" && (
              <ActivityIndicator size="small" color="#38bdf8" />
            )}
            <Text style={styles.statusText}>{message}</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={openForm}
          activeOpacity={0.9}
        >
          <Text style={styles.buttonText}>Get Driver Now</Text>
        </TouchableOpacity>
      </View>

      {/* FORM MODAL */}
      <Modal
        transparent
        visible={showForm}
        animationType="none"
        onRequestClose={closeForm}
      >
        {/* OVERLAY */}
        <View style={styles.overlay} />

        {/* SLIDE FORM */}
        <Animated.View
          style={[
            styles.formContainer,
            { transform: [{ translateY: slideAnim }] },
          ]}
        >
          <View style={styles.dragBar} />

          <Text style={styles.formTitle}>Driver Booking Details</Text>

          <Input icon="clock-outline" placeholder="Duration (Hours / Days)" />
          <Input icon="car-outline" placeholder="Manual / Automatic" />
          <Input
            icon="account-outline"
            placeholder="Driver Preference (Optional)"
          />
          <Input icon="cash-multiple" placeholder="Payment Mode" />

          <TouchableOpacity style={styles.submitBtn} onPress={submitBooking}>
            <Text style={styles.submitText}>Confirm Driver Booking</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={closeForm}>
            <Text style={styles.cancel}>Cancel</Text>
          </TouchableOpacity>
        </Animated.View>
      </Modal>
    </>
  );
}

/* INPUT COMPONENT */
const Input = ({ icon, placeholder }) => (
  <View style={styles.inputBox}>
    <MaterialCommunityIcons name={icon} size={20} color="#38bdf8" />
    <TextInput
      placeholder={placeholder}
      placeholderTextColor="#94a3b8"
      style={styles.input}
    />
  </View>
);

/* STYLES */
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0f172a",
    margin: 16,
    padding: 20,
    borderRadius: 20,
  },

  title: {
    color: "#e5e7eb",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },

  button: {
    backgroundColor: "#38bdf8",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "#020617",
    fontWeight: "700",
    fontSize: 16,
  },

  statusBox: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  statusText: {
    marginLeft: 10,
    color: "#cbd5f5",
  },

  overlay: {
    position: "absolute",
    backgroundColor: "rgba(0,0,0,0.6)",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },

  formContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#020617",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
  },

  dragBar: {
    width: 40,
    height: 5,
    backgroundColor: "#334155",
    alignSelf: "center",
    borderRadius: 10,
    marginBottom: 10,
  },

  formTitle: {
    color: "#e5e7eb",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0f172a",
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 12,
  },

  input: {
    flex: 1,
    color: "#e5e7eb",
    paddingVertical: 12,
    marginLeft: 10,
  },

  submitBtn: {
    backgroundColor: "#22c55e",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  submitText: {
    color: "#020617",
    fontWeight: "700",
  },

  cancel: {
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 14,
  },
});
