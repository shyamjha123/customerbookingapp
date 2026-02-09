import BottomTabs from "@/components/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const MyTripsScreen = () => {
  const navigation = useNavigation();

  const trips = [
    {
      id: "1",
      pickup: "Ahmedabad, Gujarat",
      drop: "Jaipur, Rajasthan",
      date: "03 Nov 2025",
      amount: "₹8,500",
      status: "Ongoing",
    },
    {
      id: "2",
      pickup: "Delhi",
      drop: "Mumbai",
      date: "28 Oct 2025",
      amount: "₹15,000",
      status: "Completed",
    },
    {
      id: "3",
      pickup: "Surat",
      drop: "Pune",
      date: "01 Nov 2025",
      amount: "₹10,200",
      status: "Ongoing",
    },
  ];

  const renderTrip = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.row}>
        <MaterialCommunityIcons
          name="truck-outline"
          size={26}
          color="#007BFF"
        />
        <View style={styles.locationContainer}>
          <Text style={styles.pickup}>{item.pickup}</Text>
          <MaterialCommunityIcons name="arrow-down" size={20} color="#888" />
          <Text style={styles.drop}>{item.drop}</Text>
        </View>
      </View>

      <View style={styles.tripInfo}>
        <Text style={styles.date}>{item.date}</Text>
        <Text style={styles.amount}>{item.amount}</Text>
      </View>

      <View style={styles.bottomRow}>
        <Text
          style={[
            styles.status,
            item.status === "Ongoing"
              ? styles.statusOngoing
              : styles.statusCompleted,
          ]}
        >
          {item.status}
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.detailButton}
            onPress={() =>
              navigation.navigate("TripDetailScreen", { trip: item })
            }
          >
            <Text style={styles.detailText}>View Details</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.trackButton}
            onPress={() =>
              navigation.navigate("TrackingScreen", { tripId: item.id })
            }
          >
            <MaterialCommunityIcons
              name="map-marker-path"
              size={18}
              color="#fff"
            />
            <Text style={styles.trackText}>Track</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <>
      <View style={styles.container}>
        <Text style={styles.title}>My Trips</Text>
        <FlatList
          data={trips}
          keyExtractor={(item) => item.id}
          renderItem={renderTrip}
          showsVerticalScrollIndicator={false}
        />
      </View>
      <BottomTabs />
    </>
  );
};

export default MyTripsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFD",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
    marginBottom: 16,
    marginTop: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  locationContainer: {
    marginLeft: 10,
  },
  pickup: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
  },
  drop: {
    fontSize: 15,
    color: "#555",
  },
  tripInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  date: {
    fontSize: 14,
    color: "#777",
  },
  amount: {
    fontSize: 15,
    fontWeight: "600",
    color: "#007BFF",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  status: {
    fontSize: 13,
    fontWeight: "700",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    textAlign: "center",
    minWidth: 90,
  },
  statusOngoing: {
    backgroundColor: "#FFF3CD",
    color: "#856404",
  },
  statusCompleted: {
    backgroundColor: "#D4EDDA",
    color: "#155724",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 10,
  },
  detailButton: {
    backgroundColor: "#E9ECEF",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  detailText: {
    fontSize: 13,
    color: "#333",
  },
  trackButton: {
    backgroundColor: "#007BFF",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  trackText: {
    color: "#fff",
    fontSize: 13,
  },
});
