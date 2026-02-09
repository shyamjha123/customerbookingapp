import { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
const vehicles = [
  {
    id: "1",
    name: "Mini",
    price: "₹99",
    eta: "3 min",
    image:
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "2",
    name: "Sedan",
    price: "₹149",
    eta: "4 min",
    image:
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "3",
    name: "SUV",
    price: "₹199",
    eta: "6 min",
    image:
      "https://images.unsplash.com/photo-1617814076668-0c56c25f0c58?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "4",
    name: "Luxury",
    price: "₹299",
    eta: "8 min",
    image:
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800&q=80",
  },
];

export default function VehicleSlider() {
  const [selected, setSelected] = useState("1");

  return (
    <FlatList
      data={vehicles}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => {
        const isActive = selected === item.id;

        return (
          <TouchableOpacity
            style={[styles.card, isActive && styles.activeCard]}
            onPress={() => setSelected(item.id)}
            activeOpacity={0.8}
          >
            <Image source={{ uri: item.image }} style={styles.image} />

            <Text style={styles.name}>{item.name}</Text>

            <Text style={styles.price}>{item.price}</Text>

            <Text style={styles.eta}>ETA • {item.eta}</Text>

            {isActive && <View style={styles.activeDot} />}
          </TouchableOpacity>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },

  card: {
    width: 140,
    backgroundColor: "rgba(15, 23, 42, 0.95)",
    borderRadius: 18,
    padding: 14,
    marginRight: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1e293b",
  },

  activeCard: {
    borderColor: "#38bdf8",
    shadowColor: "#38bdf8",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
  },

  image: {
    width: 110,
    height: 70,
    resizeMode: "contain",
    marginBottom: 10,
  },

  name: {
    color: "#e5e7eb",
    fontSize: 14,
    fontWeight: "600",
  },

  price: {
    color: "#38bdf8",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 4,
  },

  eta: {
    color: "#94a3b8",
    fontSize: 11,
    marginTop: 2,
  },

  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#38bdf8",
    marginTop: 8,
  },
});
