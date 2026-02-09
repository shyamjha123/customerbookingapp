import { useRouter } from "expo-router";
import { useState } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState("");

  const handleSendOTP = () => {
    if (phone.length < 10) {
      alert("Enter valid mobile number");
      return;
    }
    console.log("OTP sent to:", phone);
    router.push({ pathname: "/verifyOtp", params: { phone } });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* App Title */}
      <Text style={styles.logo}>GO MY Driver</Text>
      <Text style={styles.subtitle}>Login with your mobile number</Text>

      {/* Input Card */}
      <View style={styles.card}>
        <Text style={styles.label}>Mobile Number</Text>

        <View style={styles.inputWrapper}>
          <Text style={styles.countryCode}>+91</Text>
          <TextInput
            placeholder="Enter phone number"
            placeholderTextColor="#777"
            keyboardType="number-pad"
            maxLength={10}
            value={phone}
            onChangeText={setPhone}
            style={styles.input}
          />
        </View>

        {/* Send OTP Button */}
        <TouchableOpacity style={styles.button} onPress={handleSendOTP}>
          <Text style={styles.buttonText}>Send OTP</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        By continuing, you agree to our Terms & Privacy Policy
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a", // dark blue-black
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  logo: {
    fontSize: 32,
    fontWeight: "700",
    color: "#38bdf8", // sky blue
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
    marginBottom: 30,
  },

  card: {
    width: "100%",
    backgroundColor: "#020617",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },

  label: {
    color: "#cbd5f5",
    marginBottom: 6,
    fontSize: 13,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0f172a",
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 20,
  },

  countryCode: {
    color: "#38bdf8",
    fontSize: 16,
    marginRight: 6,
  },

  input: {
    flex: 1,
    height: 50,
    color: "#e5e7eb",
    fontSize: 16,
  },

  button: {
    backgroundColor: "#38bdf8",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#020617",
    fontSize: 16,
    fontWeight: "600",
  },

  footer: {
    color: "#64748b",
    fontSize: 11,
    marginTop: 20,
    textAlign: "center",
  },
});
