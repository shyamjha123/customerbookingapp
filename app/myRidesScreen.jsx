import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomTabs from "../components/bottom-tabs";

/* ------------------ DUMMY DATA ------------------ */

const rides = [
  {
    id: "1",
    from: "MG Road",
    to: "Airport",
    date: "Today, 5:30 PM",
    price: "₹349",
    vehicle: "Sedan",
    status: "Active",
  },
  {
    id: "2",
    from: "Whitefield",
    to: "Electronic City",
    date: "Tomorrow, 9:00 AM",
    price: "₹499",
    vehicle: "SUV",
    status: "Upcoming",
  },
  {
    id: "3",
    from: "BTM",
    to: "Majestic",
    date: "12 Sep, 2:00 PM",
    price: "₹199",
    vehicle: "Mini",
    status: "Completed",
  },
  {
    id: "4",
    from: "Indiranagar",
    to: "Koramangala",
    date: "10 Sep, 6:00 PM",
    price: "₹150",
    vehicle: "Auto",
    status: "Cancelled",
  },
];

/* ------------------ MAIN SCREEN ------------------ */

export default function MyRidesScreen() {
  const [activeTab, setActiveTab] = useState("Active");

  const filteredRides = rides.filter((ride) => ride.status === activeTab);

  return (
    <>
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>My Rides</Text>

        <RideTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {filteredRides.length === 0 ? (
          <EmptyState />
        ) : (
          <FlatList
            data={filteredRides}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <RideCard ride={item} />}
            showsVerticalScrollIndicator={false}
          />
        )}
      </SafeAreaView>
      <BottomTabs />
    </>
  );
}

/* ------------------ COMPONENTS ------------------ */

const RideTabs = ({ activeTab, setActiveTab }) => {
  const tabs = ["Active", "Upcoming", "Completed", "Cancelled"];

  return (
    <View style={styles.tabsContainer}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab}
          style={[styles.tab, activeTab === tab && styles.activeTab]}
          onPress={() => setActiveTab(tab)}
        >
          <Text
            style={[styles.tabText, activeTab === tab && styles.activeTabText]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const RideCard = ({ ride }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardRow}>
        <Text style={styles.route}>
          {ride.from} ➝ {ride.to}
        </Text>
        <StatusBadge status={ride.status} />
      </View>

      <Text style={styles.date}>{ride.date}</Text>

      <View style={styles.cardFooter}>
        <Text style={styles.price}>{ride.price}</Text>
        <Text style={styles.vehicle}>{ride.vehicle}</Text>
      </View>
    </View>
  );
};

const StatusBadge = ({ status }) => {
  const bg =
    status === "Active"
      ? "#2563eb"
      : status === "Upcoming"
        ? "#f59e0b"
        : status === "Completed"
          ? "#22c55e"
          : "#ef4444";

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={styles.badgeText}>{status}</Text>
    </View>
  );
};

const EmptyState = () => (
  <View style={styles.empty}>
    <Text style={styles.emptyText}>No rides found 🚕</Text>
  </View>
);

/* ------------------ STYLES ------------------ */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 16,
  },

  header: {
    color: "#e5e7eb",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },

  /* Tabs */
  tabsContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },

  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1e293b",
    alignItems: "center",
    marginHorizontal: 4,
  },

  activeTab: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },

  tabText: {
    color: "#94a3b8",
  },

  activeTabText: {
    color: "#020617",
    fontWeight: "700",
  },

  /* Card */
  card: {
    backgroundColor: "#020617",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#1e293b",
  },

  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  route: {
    color: "#e5e7eb",
    fontSize: 16,
    fontWeight: "600",
  },

  date: {
    color: "#9ca3af",
    marginVertical: 6,
  },

  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  price: {
    color: "#22c55e",
    fontWeight: "700",
  },

  vehicle: {
    color: "#94a3b8",
  },

  /* Badge */
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  badgeText: {
    color: "#020617",
    fontSize: 12,
    fontWeight: "600",
  },

  /* Empty */
  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    color: "#64748b",
  },
});
