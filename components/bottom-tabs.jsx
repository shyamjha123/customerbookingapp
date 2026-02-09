import { usePathname, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

// --- Single Tab Item ---
const BottomNavItem = ({ icon, label, isFocused, onPress }) => (
  <TouchableOpacity style={styles.navItem} onPress={onPress}>
    <MaterialCommunityIcons
      name={icon}
      size={24}
      color={isFocused ? "#38bdf8" : "#64748b"}
    />
    <Text style={[styles.navItemText, isFocused && styles.navItemTextFocused]}>
      {label}
    </Text>
  </TouchableOpacity>
);

const BottomTabs = () => {
  const router = useRouter();
  const pathname = usePathname();

  const tabs = [
    {
      icon: "home",
      label: "Home",
      href: "/",
    },
    {
      icon: "clipboard-list",
      label: "My Rides",
      href: "/myRidesScreen",
    },
    {
      icon: "wallet",
      label: "Wallet",
      href: "/walletScreen",
    },
    {
      icon: "account",
      label: "Profile",
      href: "/profileScreen",
    },
  ];

  return (
    <View style={styles.bottomNav}>
      {tabs.map((tab) => (
        <BottomNavItem
          key={tab.href}
          icon={tab.icon}
          label={tab.label}
          isFocused={pathname === tab.href}
          onPress={() => router.replace(tab.href)}
        />
      ))}
    </View>
  );
};

export default BottomTabs;

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#020617",
    borderTopWidth: 1,
    borderTopColor: "#0f172a",
    paddingVertical: 12,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 10,
  },

  navItem: {
    alignItems: "center",
    padding: 6,
  },

  navItemText: {
    color: "#64748b",
    fontSize: 11,
    marginTop: 4,
  },

  navItemTextFocused: {
    color: "#38bdf8",
    fontWeight: "600",
  },
});
