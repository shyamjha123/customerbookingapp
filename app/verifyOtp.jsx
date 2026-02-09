import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function OtpScreen() {
  const router = useRouter();
  const { phone } = useLocalSearchParams();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(30);

  const inputRefs = useRef([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleChange = (text, index) => {
    if (!/^\d?$/.test(text)) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleBackspace = (key, index) => {
    if (key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const verifyOtp = () => {
    const code = otp.join("");
    if (code.length < 4) {
      alert("Enter valid OTP");
      return;
    }

    console.log("OTP Verified:", code);
    // TODO: Verify OTP with backend / Firebase

    router.replace("/splash");
  };

  const resendOtp = () => {
    setTimer(30);
    console.log("OTP Resent to:", phone);
    // TODO: Resend OTP API
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.title}>OTP Verification</Text>
      <Text style={styles.subtitle}>
        Enter the OTP sent to <Text style={styles.phone}>+91 {phone}</Text>
      </Text>

      {/* OTP Inputs */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => (inputRefs.current[index] = ref)}
            style={styles.otpBox}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={({ nativeEvent }) =>
              handleBackspace(nativeEvent.key, index)
            }
          />
        ))}
      </View>

      {/* Timer / Resend */}
      {timer > 0 ? (
        <Text style={styles.timerText}>Resend OTP in {timer}s</Text>
      ) : (
        <TouchableOpacity onPress={resendOtp}>
          <Text style={styles.resendText}>Resend OTP</Text>
        </TouchableOpacity>
      )}

      {/* Verify Button */}
      <TouchableOpacity style={styles.button} onPress={verifyOtp}>
        <Text style={styles.buttonText}>Verify & Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#38bdf8",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    color: "#cbd5f5",
    textAlign: "center",
    marginBottom: 30,
  },

  phone: {
    color: "#38bdf8",
    fontWeight: "600",
  },

  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    marginBottom: 20,
  },

  otpBox: {
    width: 55,
    height: 55,
    borderRadius: 12,
    backgroundColor: "#0f172a",
    color: "#e5e7eb",
    fontSize: 20,
    textAlign: "center",
    borderWidth: 1,
    borderColor: "#38bdf8",
  },

  timerText: {
    color: "#94a3b8",
    marginBottom: 20,
  },

  resendText: {
    color: "#38bdf8",
    marginBottom: 20,
    fontWeight: "500",
  },

  button: {
    backgroundColor: "#38bdf8",
    width: "100%",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#020617",
    fontSize: 16,
    fontWeight: "600",
  },
});
