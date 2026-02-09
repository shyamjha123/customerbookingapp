import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Animated,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomTabs from "../components/bottom-tabs";

/* ------------------ DUMMY DATA ------------------ */
const transactions = [
  {
    id: "1",
    type: "Credit",
    amount: "+₹500",
    description: "Wallet top-up",
    date: "02 Jan 2026",
  },
  {
    id: "2",
    type: "Debit",
    amount: "-₹199",
    description: "Ride payment (Sedan)",
    date: "01 Jan 2026",
  },
  {
    id: "3",
    type: "Credit",
    amount: "+₹1000",
    description: "Promo cashback",
    date: "31 Dec 2025",
  },
];

/* ------------------ MAIN SCREEN ------------------ */
export default function WalletScreen() {
  const [balance, setBalance] = useState(2500);
  const addMoneyAnim = useState(new Animated.Value(1))[0];

  const handleAddMoney = () => {
    // Animate button
    Animated.sequence([
      Animated.timing(addMoneyAnim, {
        toValue: 0.9,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(addMoneyAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Simulate adding money
      setBalance(balance + 500);
    });
  };

  return (
    <>
      <SafeAreaView style={styles.container}>
        {/* WALLET BALANCE CARD */}
        <LinearGradient
          colors={["#2563eb", "#22c55e"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.balanceCard}
        >
          <Text style={styles.balanceLabel}>Wallet Balance</Text>
          <Text style={styles.balanceAmount}>₹{balance}</Text>
        </LinearGradient>

        {/* ADD MONEY BUTTON */}
        <Animated.View style={{ transform: [{ scale: addMoneyAnim }] }}>
          <TouchableOpacity
            style={styles.addMoneyButton}
            onPress={handleAddMoney}
            activeOpacity={0.8}
          >
            <Text style={styles.addMoneyText}>+ Add Money</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* TRANSACTIONS */}
        <Text style={styles.txHeader}>Recent Transactions</Text>
        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TransactionItem tx={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 50 }}
        />
      </SafeAreaView>

      <BottomTabs />
    </>
  );
}

/* ------------------ TRANSACTION ITEM ------------------ */
const TransactionItem = ({ tx }) => {
  const isCredit = tx.type === "Credit";
  return (
    <View
      style={[
        styles.txCard,
        { borderLeftColor: isCredit ? "#22c55e" : "#f43f5e" },
      ]}
    >
      <View>
        <Text style={styles.txDesc}>{tx.description}</Text>
        <Text style={styles.txDate}>{tx.date}</Text>
      </View>
      <Text
        style={[styles.txAmount, { color: isCredit ? "#22c55e" : "#f43f5e" }]}
      >
        {tx.amount}
      </Text>
    </View>
  );
};

/* ------------------ STYLES ------------------ */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 16,
  },

  /* BALANCE CARD */
  balanceCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  balanceLabel: {
    color: "#cbd5f5",
    fontSize: 16,
    marginBottom: 8,
  },
  balanceAmount: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "700",
  },

  /* ADD MONEY BUTTON */
  addMoneyButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 20,
  },
  addMoneyText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },

  /* TRANSACTIONS HEADER */
  txHeader: {
    color: "#e5e7eb",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },

  /* TRANSACTION ITEM */
  txCard: {
    backgroundColor: "#0f172a",
    padding: 16,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    borderLeftWidth: 5,
  },
  txDesc: {
    color: "#e5e7eb",
    fontWeight: "600",
    fontSize: 14,
  },
  txDate: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 4,
  },
  txAmount: {
    fontWeight: "700",
    fontSize: 16,
  },
});
