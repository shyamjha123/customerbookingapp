import { StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

const TrackingMap = ({ driverLocation, customerLocation, routePath }) => {
  return (
    <View style={styles.map}>
      <MaterialCommunityIcons
        name="map-search-outline"
        size={80}
        color="#999"
      />
      <Text style={styles.placeholderText}>Map View Is Not Available</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  map: {
    width: "100%",
    height: "60%",
    backgroundColor: "#e9ecef",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
});

export default TrackingMap;
