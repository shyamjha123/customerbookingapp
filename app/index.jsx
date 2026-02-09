import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from "expo-linear-gradient";
import * as Location from "expo-location";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
// import MapView from "react-native-maps";
import DateTimePicker from "@react-native-community/datetimepicker";
import BottomTabs from "../components/bottom-tabs";

const { width } = Dimensions.get("window");

const CAR_TYPES = [
  { id: "Hatchback", name: "HATCHBACK", rate: 100 },
  { id: "Sedan", name: "SEDAN", rate: 120 },
  { id: "Electric Car", name: "ELECTRIC", rate: 140 },
  { id: "SUV", name: "SUV", rate: 160 },
  { id: "Luxury", name: "LUXURY", rate: 250 },
];

const TRIP_MODES = [
  { id: "Incity", icon: "city-variant-outline" },
  { id: "Outstation", icon: "highway" },
  { id: "Daily", icon: "calendar-clock" },
  { id: "Valet", icon: "car-key" },
];

export default function HomeScreen() {
  const navigation = useNavigation();
  const userName = "Balaji";
  const [currentModal, setCurrentModal] = useState(""); // 'daily' or 'custom'
  const [tripType, setTripType] = useState("Incity");
  const [rideType, setRideType] = useState("One Way");
  const [pickup, setPickup] = useState("Current Location");
  const [drop, setDrop] = useState("");
  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropCoords, setDropCoords] = useState(null);
  const [mapRegion, setMapRegion] = useState({
    latitude: 12.9716,
    longitude: 77.5946,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });
  const [selectedCarType, setSelectedCarType] = useState(null);
  const [transmission, setTransmission] = useState("Manual");
  const [showCarTypeDropdown, setShowCarTypeDropdown] = useState(false);
  const [showTransmissionDropdown, setShowTransmissionDropdown] =
    useState(false);
  const [bookingType, setBookingType] = useState("Now");

  // Date Time State
  const [date, setDate] = useState(new Date());
  const [duration, setDuration] = useState(4); // hours
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [tempDate, setTempDate] = useState(new Date());
  const [showMap, setShowMap] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const [selectedDates, setSelectedDates] = useState([]);
  const [dailyHours, setDailyHours] = useState(8); // Default 8 hours per day
  // Existing state variables के साथ नीचे जोड़ें:
  const [showCustomDateTimeModal, setShowCustomDateTimeModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [showDailyBookingModal, setShowDailyBookingModal] = useState(false);
  const [selectedDatesDaily, setSelectedDatesDaily] = useState([]);
  const [dailyHoursPerDay, setDailyHoursPerDay] = useState(8);
  const [tempDailyDates, setTempDailyDates] = useState([]);
  // Android Picker States
  const [showAndroidPicker, setShowAndroidPicker] = useState(false);
  const [androidPickerMode, setAndroidPickerMode] = useState("date"); // 'date' or 'time'
  const [androidTempDate, setAndroidTempDate] = useState(new Date());
  const [isSelectingDate, setIsSelectingDate] = useState(true);
  // Animations
  const slideAnim = useRef(new Animated.Value(50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permission to access location was denied");
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setMapRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
      setPickupCoords(location.coords);
      // Optional: Reverse geocode initial location
      // const address = await Location.reverseGeocodeAsync(location.coords);
      // if (address.length > 0) setPickup(`${address[0].name}, ${address[0].city}`);
    })();

    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const formatDate = (d) => {
    return d.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
    });
  };

  const formatTime = (d) => {
    return d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleOpenMap = (field) => {
    setActiveField(field);
    setShowMap(true);
  };

  const getPrice = () => {
    if (!selectedCarType) return 0;
    const car = CAR_TYPES.find((c) => c.id === selectedCarType);
    let price = car ? car.rate * duration : 0;

    // Night Charge Logic (10 PM - 6 AM) for Incity
    if (tripType === "Incity") {
      const h = date.getHours();
      if (h >= 22 || h < 6) {
        price += 200;
      }
    }
    return price;
  };

  const handleConfirmLocation = async () => {
    try {
      const addressList = await Location.reverseGeocodeAsync({
        latitude: mapRegion.latitude,
        longitude: mapRegion.longitude,
      });

      if (addressList.length > 0) {
        const addr = addressList[0];
        const formattedAddress = `${addr.name || addr.street || "Unknown"}, ${addr.city
          }`;

        if (activeField === "pickup") {
          setPickup(formattedAddress);
          setPickupCoords({
            latitude: mapRegion.latitude,
            longitude: mapRegion.longitude,
          });
        } else {
          setDrop(formattedAddress);
          setDropCoords({
            latitude: mapRegion.latitude,
            longitude: mapRegion.longitude,
          });
        }
      }
    } catch (error) {
      console.log("Geocoding error:", error);
    }
    setShowMap(false);
  };

  const updateTime = (h, m, period) => {
    const newDate = new Date(tempDate);
    let hour = h;
    if (period === "PM" && hour !== 12) hour += 12;
    if (period === "AM" && hour === 12) hour = 0;
    newDate.setHours(hour);
    newDate.setMinutes(m);
    setTempDate(newDate);
  };

  // const handleTripTypeChange = (type) => {
  //   setTripType(type);
  //   if (type === "Daily") {
  //     setRideType("Round Trip");
  //     setDuration(7); // Min 3 days -> 7 days package
  //   } else {
  //     setDuration(4); // Default hours
  //   }
  // };

  const handleTripTypeChange = (type) => {
    setTripType(type);

    if (type === "Valet") {
      // Valet screen navigate करें
      navigation.navigate('Valetscreen');
      return; // यहाँ return करें ताकि state update न हो
    }

    if (type === "Daily") {
      setRideType("Round Trip");
      setDuration(7);
    } else {
      setDuration(4);
    }
  };

  // Schedule button press handler
  const handleSchedulePress = () => {
    if (tripType === "Daily") {
      setShowDailyBookingModal(true);
    } else {
      if (Platform.OS === "android") {
        // Android: Show system picker directly
        setAndroidTempDate(new Date());
        setAndroidPickerMode("date");
        setShowAndroidPicker(true);
        setIsSelectingDate(true);
      } else {
        // iOS: Show custom modal
        setShowCustomDateTimeModal(true);
      }
    }
  };

  const calculateTotalFare = (daysCount) => {
    let total = daysCount * 500; // Base fare ₹500 per day

    // Add GST
    total += 29;

    // Add Night Charge if applicable
    if (selectedTime.getHours() >= 22 || selectedTime.getHours() < 6) {
      total += 200;
    }

    // Add Outstation charge if applicable
    if (tripType === 'Outstation') {
      total += 200;
    }

    return total;
  };

  return (
    <View style={styles.container}>
      {showAndroidPicker && Platform.OS === "android" && (
        <DateTimePicker
          value={androidPickerMode === "date" ? selectedDate : selectedTime}
          mode={androidPickerMode}
          display="default"
          minimumDate={new Date()}
          onChange={(event, selected) => {
            setShowAndroidPicker(false);

            if (event.type === "set" && selected) {
              if (androidPickerMode === "date") {
                setSelectedDate(selected);
              } else {
                setSelectedTime(selected);
              }
            }

            // Modal को close नहीं करें, बस picker close करें
            setCurrentModal("");
          }}
        />
      )}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.appName}>Welcome {userName}!</Text>
              <View style={styles.locationRow}>
                <Ionicons name="location" size={16} color="#38bdf8" />
                <Text style={styles.locationText}>HSR Layout, Bangalore</Text>
                <Ionicons name="chevron-down" size={16} color="#94a3b8" />
              </View>
            </View>
            <TouchableOpacity style={styles.profileBtn}>
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=100&q=80",
                }}
                style={styles.profileImg}
              />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Main Booking Card */}
        <Animated.View
          style={[
            styles.bookingCard,
            { transform: [{ translateY: slideAnim }], opacity: fadeAnim },
          ]}
        >
          {/* Trip Type Tabs */}
          <View style={styles.tripTypeContainer}>
            {TRIP_MODES.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.tripTab,
                  tripType === item.id && styles.activeTripTab,
                ]}
                onPress={() => handleTripTypeChange(item.id)}
              >
                <MaterialCommunityIcons
                  name={item.icon}
                  size={20}
                  color={tripType === item.id ? "#0f172a" : "#94a3b8"}
                  style={{ marginBottom: 4 }}
                />
                <Text
                  style={[
                    styles.tripTabText,
                    tripType === item.id && styles.activeTripTabText,
                  ]}
                >
                  {item.id}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Ride Type Sub-Selection */}
          {/* {tripType !== "Daily" ? (
            <View style={styles.rideTypeContainer}>

              {["One Way", "Round Trip"].map((type) => (
                <TouchableOpacity
                  key={type}
                  style={styles.rideTypeOption}
                  onPress={() => setRideType(type)}
                >
                  <View
                    style={[
                      styles.rideTypeRadio,
                      rideType === type && styles.activeRideTypeRadio,
                    ]}
                  >
                    {rideType === type && (
                      <View style={styles.rideTypeRadioInner} />
                    )}
                  </View>
                  <Text
                    style={[
                      styles.rideTypeText,
                      rideType === type && styles.activeRideTypeText,
                    ]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.rideTypeContainer}>
              <Text style={styles.dailyNote}>Round Trip • Min 3 Days</Text>
            </View>
          )} */}

          {/* Ride Type Sub-Selection */}
          {/* Ride Type Sub-Selection */}
          {/* Ride Type Sub-Selection - Show only for Incity and Outstation */}
          {(tripType === "Incity" || tripType === "Outstation") && (
            <View style={styles.rideTypeContainer}>
              {["One Way", "Round Trip"].map((type) => (
                <TouchableOpacity
                  key={type}
                  style={styles.rideTypeOption}
                  onPress={() => setRideType(type)}
                >
                  <View
                    style={[
                      styles.rideTypeRadio,
                      rideType === type && styles.activeRideTypeRadio,
                    ]}
                  >
                    {rideType === type && (
                      <View style={styles.rideTypeRadioInner} />
                    )}
                  </View>
                  <Text
                    style={[
                      styles.rideTypeText,
                      rideType === type && styles.activeRideTypeText,
                    ]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Daily Trip Type Note - Show only for Daily */}
          {tripType === "Daily" && (
            <View style={styles.rideTypeContainer}>
              <Text style={styles.dailyNote}>Round Trip • Min 7 Days</Text>
            </View>
          )}

          {/* Valet के लिए कुछ नहीं दिखाएं */}
          {/* Locations */}
          <View style={styles.inputSection}>
            <View style={styles.timeline}>
              <View style={[styles.dot, { backgroundColor: "#22c55e" }]} />
              <View style={styles.line} />
              <View style={[styles.dot, { backgroundColor: "#ef4444" }]} />
            </View>
            <View style={styles.inputs}>
              <TouchableOpacity
                style={styles.inputWrapper}
                onPress={() => handleOpenMap("pickup")}
              >
                <Text style={styles.inputLabel}>Pickup Location</Text>
                <Text style={styles.input} numberOfLines={1}>
                  {pickup || "Select Pickup Location"}
                </Text>
              </TouchableOpacity>

              <View style={styles.divider} />

              <TouchableOpacity
                style={styles.inputWrapper}
                onPress={() => handleOpenMap("drop")}
              >
                <Text style={styles.inputLabel}>Destination</Text>
                <Text
                  style={[styles.input, !drop && { color: "#64748b" }]}
                  numberOfLines={1}
                >
                  {drop || "Select Destination"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Time Selection (Now / Schedule) */}
          <View style={styles.scheduleBlock}>
            <View style={styles.scheduleToggleContainer}>
              <TouchableOpacity
                style={[
                  styles.scheduleOption,
                  bookingType === "Now" && styles.activeScheduleOption,
                ]}
                onPress={() => {
                  setBookingType("Now");
                  setDate(new Date());
                }}
              >
                <Text
                  style={[
                    styles.scheduleOptionText,
                    bookingType === "Now" && styles.activeScheduleOptionText,
                  ]}
                >
                  Now
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.scheduleOption,
                  bookingType === "Schedule" && styles.activeScheduleOption,
                ]}
                onPress={() => {
                  setBookingType("Schedule");

                  if (tripType === "Daily") {
                    setShowDailyBookingModal(true);
                  } else {
                    // सीधे custom modal show करें (यह अब Android और iOS दोनों के लिए है)
                    setShowCustomDateTimeModal(true);
                  }
                }}
              >
                <Text
                  style={[
                    styles.scheduleOptionText,
                    bookingType === "Schedule" &&
                    styles.activeScheduleOptionText,
                  ]}
                >
                  Schedule
                </Text>
              </TouchableOpacity>
            </View>

            {bookingType === "Schedule" && (
              <TouchableOpacity
                onPress={() => setShowCustomDateTimeModal(true)}
                style={styles.scheduleDisplay}
              >
                <MaterialCommunityIcons
                  name="calendar-clock"
                  size={20}
                  color="#38bdf8"
                />
                <Text style={styles.scheduleDisplayText}>
                  {formatDate(date)}, {formatTime(date)}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* DateTimePicker Modal */}
          {/* Custom Date Time Selection Modal */}
          {/* Custom Date Time Selection Modal */}
          <Modal
            visible={showCustomDateTimeModal}
            transparent
            animationType="slide"
            onRequestClose={() => setShowCustomDateTimeModal(false)}
          >
            <View style={styles.customModalOverlay}>
              <View style={styles.customModalContent}>
                <View style={styles.customModalHeader}>
                  <Text style={styles.customModalTitle}>
                    Select Date & Time
                  </Text>
                  <TouchableOpacity
                    onPress={() => setShowCustomDateTimeModal(false)}
                    style={styles.closeButton}
                  >
                    <Ionicons name="close" size={24} color="#94a3b8" />
                  </TouchableOpacity>
                </View>

                <ScrollView
                  style={styles.pickersScroll}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.pickersScrollContent}
                >
                  {/* Date Picker */}
                  <View style={styles.pickerSection}>
                    <Text style={styles.pickerLabel}>Select Date</Text>

                    {Platform.OS === "ios" ? (
                      // iOS: Direct inline picker
                      <View style={styles.pickerContainer}>
                        <DateTimePicker
                          value={selectedDate}
                          mode="date"
                          display="spinner"
                          minuteInterval={15} 
                          minimumDate={new Date()}
                          onChange={(event, date) => {
                            if (date) setSelectedDate(date);
                          }}
                          style={styles.datePicker}
                          themeVariant="dark"
                        />
                      </View>
                    ) : (
                      // Android: Button to trigger system picker
                      <TouchableOpacity
                        style={styles.androidPickerButton}
                        onPress={() => {
                          // Date picker show करें
                          setAndroidPickerMode("date");
                          setShowAndroidPicker(true);
                        }}
                      >
                        <View style={styles.androidButtonContent}>
                          <MaterialCommunityIcons
                            name="calendar"
                            size={20}
                            color="#38bdf8"
                          />
                          <Text style={styles.androidButtonText}>
                            {formatDate(selectedDate)}
                          </Text>
                          <Ionicons
                            name="chevron-forward"
                            size={20}
                            color="#94a3b8"
                          />
                        </View>
                      </TouchableOpacity>
                    )}
                  </View>

                  {/* Time Picker */}
                  <View style={styles.pickerSection}>
                    <Text style={styles.pickerLabel}>Select Time</Text>

                    {Platform.OS === "ios" ? (
                      // iOS: Direct inline picker
                      <View style={styles.pickerContainer}>
                        <DateTimePicker
                          value={selectedTime}
                          mode="time"
                          display="spinner"
                          minuteInterval={15} 
                          onChange={(event, time) => {
                            if (time) setSelectedTime(time);
                          }}
                          style={styles.timePicker}
                          themeVariant="dark"
                        />
                      </View>
                    ) : (
                      // Android: Button to trigger system picker
                      <TouchableOpacity
                        style={styles.androidPickerButton}
                        onPress={() => {
                          // Time picker show करें
                          setAndroidPickerMode("time");
                          setShowAndroidPicker(true);
                        }}
                      >
                        <View style={styles.androidButtonContent}>
                          <MaterialCommunityIcons
                            name="clock-outline"
                            size={20}
                            color="#38bdf8"
                          />
                          <Text style={styles.androidButtonText}>
                            {formatTime(selectedTime)}
                          </Text>
                          <Ionicons
                            name="chevron-forward"
                            size={20}
                            color="#94a3b8"
                          />
                        </View>
                      </TouchableOpacity>
                    )}
                  </View>

                  {/* Selected Date Time Preview */}
                  <View style={styles.selectedDateTimePreview}>
                    <MaterialCommunityIcons
                      name="calendar-clock"
                      size={20}
                      color="#38bdf8"
                    />
                    <Text style={styles.selectedDateTimeText}>
                      Selected: {formatDate(selectedDate)},{" "}
                      {formatTime(selectedTime)}
                    </Text>
                  </View>
                </ScrollView>

                {/* Confirm Button - Fixed at bottom */}
                <View style={styles.confirmButtonContainer}>
                  <TouchableOpacity
                    style={styles.confirmDateTimeButton}
                    onPress={() => {
                      // Combine date and time
                      const combinedDate = new Date(selectedDate);
                      combinedDate.setHours(selectedTime.getHours());
                      combinedDate.setMinutes(selectedTime.getMinutes());
                      combinedDate.setSeconds(0);

                      setDate(combinedDate);
                      setShowCustomDateTimeModal(false);
                    }}
                  >
                    <Text style={styles.confirmDateTimeButtonText}>
                      Confirm Schedule
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
          {/* Daily Booking Modal */}
          {/* Daily Booking Modal */}
          <Modal
            visible={showDailyBookingModal}
            transparent
            animationType="slide"
            onRequestClose={() => setShowDailyBookingModal(false)}
          >
            <View style={styles.dailyModalOverlay}>
              <View style={styles.dailyModalContent}>
                <View style={styles.dailyModalHeader}>
                  <Text style={styles.dailyModalTitle}>Select Date & Time</Text>
                  <TouchableOpacity
                    onPress={() => setShowDailyBookingModal(false)}
                    style={styles.closeButton}
                  >
                    <Ionicons name="close" size={24} color="#94a3b8" />
                  </TouchableOpacity>
                </View>

                {/* Complete ScrollView for everything */}
                <ScrollView
                  style={styles.dailyPickersScroll}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.dailyPickersScrollContent}
                >
                  {/* Instructions */}

                  {/* Start Date & Time Selection */}
                  <View style={styles.sectionContainer}>
                    {/* Date Picker */}
                    <View style={styles.pickerSection}>
                      <Text style={styles.pickerLabel}>Select Start Date</Text>

                      {Platform.OS === "ios" ? (
                        // iOS: Inline picker
                        <View style={styles.pickerContainer}>
                          <DateTimePicker
                            value={selectedDate}
                            mode="date"
                            display="spinner"
                            minuteInterval={15} 
                            minimumDate={new Date()}
                            onChange={(event, date) => {
                              if (date) setSelectedDate(date);
                            }}
                            style={styles.datePicker}
                            themeVariant="dark"
                          />
                        </View>
                      ) : (
                        // Android: Button to trigger system picker
                        <TouchableOpacity
                          style={styles.androidPickerButton}
                          onPress={() => {
                            // Date picker show करें
                            setAndroidPickerMode("date");
                            setShowAndroidPicker(true);
                            // ये बताने के लिए कि यह daily modal के लिए है
                            setCurrentModal("daily"); // इसके लिए state बनाना होगा
                          }}
                        >
                          <View style={styles.androidButtonContent}>
                            <MaterialCommunityIcons
                              name="calendar"
                              size={20}
                              color="#38bdf8"
                            />
                            <Text style={styles.androidButtonText}>
                              {formatDate(selectedDate)}
                            </Text>
                            <Ionicons
                              name="chevron-forward"
                              size={20}
                              color="#94a3b8"
                            />
                          </View>
                        </TouchableOpacity>
                      )}
                    </View>

                    {/* Time Picker */}
                    <View style={styles.pickerSection}>
                      <Text style={styles.pickerLabel}>Select Start Time</Text>

                      {Platform.OS === "ios" ? (
                        // iOS: Inline picker
                        <View style={styles.pickerContainer}>
                          <DateTimePicker
                            value={selectedTime}
                            mode="time"
                            display="spinner"
                            minuteInterval={15}
                            onChange={(event, time) => {
                              if (time) setSelectedTime(time);
                            }}
                            style={styles.timePicker}
                            themeVariant="dark"
                          />
                        </View>
                      ) : (
                        // Android: Button to trigger system picker
                        <TouchableOpacity
                          style={styles.androidPickerButton}
                          onPress={() => {
                            // Time picker show करें
                            setAndroidPickerMode("time");
                            setShowAndroidPicker(true);
                            setCurrentModal("daily");
                          }}
                        >
                          <View style={styles.androidButtonContent}>
                            <MaterialCommunityIcons
                              name="clock-outline"
                              size={20}
                              color="#38bdf8"
                            />
                            <Text style={styles.androidButtonText}>
                              {formatTime(selectedTime)}
                            </Text>
                            <Ionicons
                              name="chevron-forward"
                              size={20}
                              color="#94a3b8"
                            />
                          </View>
                        </TouchableOpacity>
                      )}
                    </View>

                    {/* Selected Start DateTime Preview */}
                    <View style={styles.selectedStartDateTime}>
                      <MaterialCommunityIcons
                        name="calendar-start"
                        size={16}
                        color="#38bdf8"
                      />
                      <Text style={styles.selectedStartDateTimeText}>
                        Starts on: {formatDate(selectedDate)},{" "}
                        {formatTime(selectedTime)}
                      </Text>
                    </View>
                  </View>

                  {/* Rest of the modal content remains same... */}
                  {/* Multi-Date Selection Section */}
                  <View style={styles.sectionContainer}>


                    {/* Multi-Date Selection */}
                    <View style={styles.pickerSection}>
                      <Text style={styles.pickerLabel}>
                        Select Dates (Min: 3 Days)
                      </Text>

                      <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.multiDateScroll}
                      >
                        {Array.from({ length: 30 }, (_, index) => {
                          const d = new Date();
                          d.setDate(d.getDate() + index);
                          const dateStr = d.toISOString().split("T")[0];
                          const formattedDate = d.toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                          });
                          const dayName = d.toLocaleDateString("en-US", {
                            weekday: "short",
                          });
                          const isSelected = tempDailyDates?.includes(dateStr);

                          return (
                            <TouchableOpacity
                              key={dateStr}
                              style={[
                                styles.multiDateSlot,
                                isSelected && styles.activeMultiDateSlot,
                              ]}
                              onPress={() => {
                                let newDates = [...tempDailyDates];
                                if (isSelected) {
                                  // Remove date
                                  newDates = newDates.filter(
                                    (d) => d !== dateStr,
                                  );
                                } else {
                                  // Add date (max 30 days)
                                  if (newDates.length < 30) {
                                    newDates.push(dateStr);
                                    // Sort dates
                                    newDates.sort();
                                  }
                                }
                                setTempDailyDates(newDates);
                              }}
                            >
                              <Text
                                style={[
                                  styles.multiDateDay,
                                  isSelected && styles.activeMultiDateText,
                                ]}
                              >
                                {dayName}
                              </Text>
                              <Text
                                style={[
                                  styles.multiDateNum,
                                  isSelected && styles.activeMultiDateText,
                                ]}
                              >
                                {formattedDate}
                              </Text>
                              {isSelected && (
                                <View style={styles.dateCheckmark}>
                                  <Ionicons
                                    name="checkmark"
                                    size={10}
                                    color="#fff"
                                  />
                                </View>
                              )}
                            </TouchableOpacity>
                          );
                        })}
                      </ScrollView>

                      {/* Selected Dates Summary */}
                      {tempDailyDates.length > 0 && (
                        <View style={styles.selectedDatesSummary}>
                          <View style={styles.summaryLeftContainer}>
                            <Text style={styles.summaryText}>
                              Selected: {tempDailyDates.length} days
                            </Text>
                            {tempDailyDates.length > 0 && tempDailyDates.length < 3 && (
                              <Text style={styles.warningText}>
                                (Minimum 3 days required)
                              </Text>
                            )}
                          </View>

                          <TouchableOpacity
                            onPress={() => setTempDailyDates([])}
                            style={styles.clearButton}
                          >
                            <Text style={styles.clearButtonText}>
                              Clear All
                            </Text>
                          </TouchableOpacity>
                        </View>
                      )}
                    </View>
                  </View>

                  {/* Hours per day selection */}
                  <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Estimated Usage</Text>

                    <View style={styles.pickerSection}>

                      <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                      >
                        {[4, 6, 8, 10, 12].map((hrs) => (
                          <TouchableOpacity
                            key={hrs}
                            style={[
                              styles.timeSlot,
                              dailyHoursPerDay === hrs && styles.activeTimeSlot,
                            ]}
                            onPress={() => setDailyHoursPerDay(hrs)}
                          >
                            <Text
                              style={[
                                styles.timeSlotText,
                                dailyHoursPerDay === hrs &&
                                styles.activeTimeSlotText,
                              ]}
                            >
                              {hrs} {hrs === 1 ? "hr/day" : "hrs/day"}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  </View>

                  {/* Package Summary */}
                  {tempDailyDates.length >= 3 && (
                    <View style={styles.packageSummarySection}>


                      <View style={styles.packageSummaryContainer}>
                        <MaterialCommunityIcons
                          name="package-variant"
                          size={24}
                          color="#10b981"
                        />
                        <View style={styles.packageSummaryContent}>
                          <Text style={styles.packageTitle}>
                            {tempDailyDates.length} Days × {dailyHoursPerDay} hrs/day
                          </Text>
                          <Text style={styles.totalHoursText}>
                            Total: {tempDailyDates.length * dailyHoursPerDay} Hours
                          </Text>
                          <View style={styles.packageStatus}>
                            <MaterialCommunityIcons
                              name={tempDailyDates.length >= 3 ? "check-circle" : "alert-circle"}
                              size={16}
                              color={tempDailyDates.length >= 3 ? "#10b981" : "#f59e0b"}
                            />
                            <Text
                              style={[
                                styles.packageStatusText,
                                {
                                  color:
                                    tempDailyDates.length >= 3 ? "#10b981" : "#f59e0b",
                                },
                              ]}
                            >
                              Valid Package (Minimum {tempDailyDates.length >= 7 ? '7' : '3'} days free)
                            </Text>
                          </View>
                        </View>
                      </View>

                      {/* Estimated Package Cost Section */}
                      <View style={styles.estimatedCostContainer}>
                        <Text style={styles.sectionTitle}>Estimated Package Cost</Text>


                        {/* Total Calculation */}
                        <View style={styles.totalCalculation}>
                          <View style={styles.calcRow}>
                            <Text style={styles.calcLabel}>Est. Package Cost</Text>
                            <Text style={styles.calcValue}>
                              ({tempDailyDates.length} Days × ₹500) = ₹{tempDailyDates.length * 500}
                            </Text>
                          </View>
                          <View style={styles.calcRow}>
                            <Text style={styles.calcLabel}>GST</Text>
                            <Text style={styles.calcValue}>₹29</Text>
                          </View>

                          {/* Night Charge - check if any selected date has night timing */}
                          {(selectedTime.getHours() >= 22 || selectedTime.getHours() < 6) && (
                            <View style={styles.calcRow}>
                              <Text style={styles.calcLabel}>Night Charge</Text>
                              <Text style={styles.calcValue}>₹200</Text>
                            </View>
                          )}

                          {/* Outstation Charge - for Outstation trip type */}
                          {tripType === 'Outstation' && (
                            <View style={styles.calcRow}>
                              <Text style={styles.calcLabel}>Outskirt Fees</Text>
                              <Text style={styles.calcValue}>₹200</Text>
                            </View>
                          )}

                          <View style={styles.totalRow}>
                            <Text style={styles.totalLabel}>Estimated Fare</Text>
                            <Text style={styles.totalValue}>
                              ₹{calculateTotalFare(tempDailyDates.length)}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </View>
                  )}

                  {/* Minimum Requirement Note */}
                  {tempDailyDates.length < 7 && (
                    <View style={styles.warningContainer}>
                      <MaterialCommunityIcons
                        name="alert"
                        size={18}
                        color="#f59e0b"
                      />
                      <Text style={styles.warningText}>
                        Please select at least 3 days to proceed
                      </Text>
                    </View>
                  )}
                </ScrollView>

                {/* Main Confirm Schedule Button */}
                <View style={styles.dailyConfirmButtonContainer}>
                  <TouchableOpacity
                    style={[
                      styles.confirmDateTimeButton,
                      tempDailyDates.length < 3 && styles.disabledButton,
                    ]}
                    onPress={() => {
                      if (tempDailyDates.length < 3) {
                        alert("Please select minimum 3 days");
                        return;
                      }

                      // Set the selected dates and hours
                      setSelectedDatesDaily(tempDailyDates);
                      setDailyHours(dailyHoursPerDay);
                      setDuration(tempDailyDates.length);

                      // Calculate start date and time
                      const combinedDate = new Date(selectedDate);
                      combinedDate.setHours(selectedTime.getHours());
                      combinedDate.setMinutes(selectedTime.getMinutes());
                      combinedDate.setSeconds(0);

                      setDate(combinedDate);
                      setShowDailyBookingModal(false);
                    }}
                    disabled={tempDailyDates.length < 3}
                  >
                    <Text style={styles.confirmDateTimeButtonText}>
                      Confirm Schedule
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
          {/* Night Charge Note */}
          {tripType === "Incity" &&
            (date.getHours() >= 22 || date.getHours() < 6) && (
              <View style={styles.nightChargeContainer}>
                <MaterialCommunityIcons
                  name="weather-night"
                  size={16}
                  color="#fbbf24"
                />
                <Text style={styles.nightChargeText}>
                  Night charges applied: ₹200 (10 PM - 6 AM)
                </Text>
              </View>
            )}

          {/* Car Type & Transmission Selection */}
          <View style={styles.selectionRow}>
            {/* Car Type Dropdown */}
            <View style={styles.dropdownContainer}>
              <Text style={styles.sectionTitle}>Car Type</Text>
              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => {
                  setShowCarTypeDropdown(!showCarTypeDropdown);
                  setShowTransmissionDropdown(false);
                }}
              >
                <Text style={styles.dropdownText}>
                  {selectedCarType || "Select"}
                </Text>
                <Ionicons name="chevron-down" size={18} color="#94a3b8" />
              </TouchableOpacity>
              {showCarTypeDropdown && (
                <View style={styles.dropdownList}>
                  {CAR_TYPES.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setSelectedCarType(item.id);
                        setShowCarTypeDropdown(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{item.name}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            {/* Transmission Dropdown */}
            <View style={styles.dropdownContainer}>
              <Text style={styles.sectionTitle}>Transmission</Text>
              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => {
                  setShowTransmissionDropdown(!showTransmissionDropdown);
                  setShowCarTypeDropdown(false);
                }}
              >
                <Text style={styles.dropdownText}>{transmission}</Text>
                <Ionicons name="chevron-down" size={18} color="#94a3b8" />
              </TouchableOpacity>
              {showTransmissionDropdown && (
                <View style={styles.dropdownList}>
                  {["MANUAL", "AUTOMATIC"].map((item) => (
                    <TouchableOpacity
                      key={item}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setTransmission(item);
                        setShowTransmissionDropdown(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </View>

          {/* Reserve Daily Driver Option - ADD THIS SECTION */}
          {tripType === "Daily" && (
            <View style={styles.dailyDriverSection}>
              <View style={styles.dailyDriverHeader}>
                <MaterialCommunityIcons
                  name="car-seat"
                  size={20}
                  color="#3b82f6"
                />
                <Text style={styles.dailyDriverTitle}>
                  Reserve Daily Driver
                </Text>
                <TouchableOpacity>
                  <Ionicons
                    name="information-circle"
                    size={18}
                    color="#94a3b8"
                  />
                </TouchableOpacity>
              </View>

              <Text style={styles.dailyDriverDesc}>
                Book a dedicated driver for multiple days
              </Text>

              <View style={styles.dailyDriverOptions}>
                <TouchableOpacity style={styles.dailyDriverCard}>
                  <MaterialCommunityIcons
                    name="calendar-clock"
                    size={20}
                    color="#3b82f6"
                  />
                  <View style={styles.dailyDriverCardContent}>
                    <Text style={styles.dailyDriverCardTitle}>
                      Multiple Days Package
                    </Text>
                    <Text style={styles.dailyDriverCardDesc}>
                      Same driver for all selected dates
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color="#64748b" />
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Price Display */}
          {selectedCarType && (
            <View style={styles.priceContainer}>
              <Text style={styles.priceLabel}>Estimated Price</Text>
              <Text style={styles.priceValue}>₹{getPrice()}</Text>
            </View>
          )}

          {/* Book Button */}
          <TouchableOpacity style={styles.bookButton} activeOpacity={0.8}>
            <Text style={styles.bookButtonText}>Find Driver</Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </TouchableOpacity>
        </Animated.View>

        {/* Promo Banner */}
        <View style={styles.banner}>
          <LinearGradient
            colors={["#2563eb", "#3b82f6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bannerGradient}
          >
            <View>
              <Text style={styles.bannerTitle}>Get 20% OFF</Text>
              <Text style={styles.bannerSub}>
                On your first outstation ride
              </Text>
            </View>
            <MaterialCommunityIcons
              name="ticket-percent"
              size={40}
              color="#fff"
              style={{ opacity: 0.8 }}
            />
          </LinearGradient>
        </View>
      </ScrollView>

      {/* Date Picker Modal  */}
      <Modal
        visible={showDatePicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowDatePicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Date & Time</Text>

            {/* Date Selection */}
            <View style={styles.pickerContainer}>
              <Text style={styles.pickerLabel}>Date</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {[0, 1, 2, 3, 4, 5, 6].map((day) => {
                  const d = new Date();
                  d.setDate(d.getDate() + day);
                  const isSelected = d.getDate() === tempDate.getDate();
                  return (
                    <TouchableOpacity
                      key={day}
                      style={[
                        styles.dateSlot,
                        isSelected && styles.activeDateSlot,
                      ]}
                      onPress={() => {
                        const newDate = new Date(tempDate);
                        newDate.setDate(d.getDate());
                        newDate.setMonth(d.getMonth());
                        setTempDate(newDate);
                      }}
                    >
                      <Text
                        style={[
                          styles.dateSlotDay,
                          isSelected && styles.activeDateSlotText,
                        ]}
                      >
                        {d.toLocaleDateString("en-US", { weekday: "short" })}
                      </Text>
                      <Text
                        style={[
                          styles.dateSlotNum,
                          isSelected && styles.activeDateSlotText,
                        ]}
                      >
                        {d.getDate()}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Time Selection */}
            <View style={styles.pickerContainer}>
              <Text style={styles.pickerLabel}>Time</Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => {
                      const currentH = tempDate.getHours() % 12 || 12;
                      const isSelected = currentH === h;
                      return (
                        <TouchableOpacity
                          key={h}
                          style={[
                            styles.timeSlot,
                            isSelected && styles.activeTimeSlot,
                          ]}
                          onPress={() => {
                            const currentAmPm =
                              tempDate.getHours() >= 12 ? "PM" : "AM";
                            const currentMin = tempDate.getMinutes();
                            updateTime(h, currentMin, currentAmPm);
                          }}
                        >
                          <Text
                            style={[
                              styles.timeSlotText,
                              isSelected && styles.activeTimeSlotText,
                            ]}
                          >
                            {h}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>
                </View>

                {/* Minutes Picker (15 min gap) */}
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {[0, 15, 30, 45].map((m) => {
                      const isSelected = tempDate.getMinutes() === m;
                      return (
                        <TouchableOpacity
                          key={m}
                          style={[
                            styles.timeSlot,
                            isSelected && styles.activeTimeSlot,
                          ]}
                          onPress={() => {
                            const currentH = tempDate.getHours() % 12 || 12;
                            const currentAmPm =
                              tempDate.getHours() >= 12 ? "PM" : "AM";
                            updateTime(currentH, m, currentAmPm);
                          }}
                        >
                          <Text
                            style={[
                              styles.timeSlotText,
                              isSelected && styles.activeTimeSlotText,
                            ]}
                          >
                            {m === 0 ? "00" : m}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>
                </View>

                <View style={styles.amPmWrapper}>
                  {["AM", "PM"].map((period) => {
                    const currentAmPm = tempDate.getHours() >= 12 ? "PM" : "AM";
                    const isSelected = currentAmPm === period;
                    return (
                      <TouchableOpacity
                        key={period}
                        style={[
                          styles.amPmItem,
                          isSelected && styles.activeAmPmItem,
                        ]}
                        onPress={() => {
                          const currentH = tempDate.getHours() % 12 || 12;
                          const currentMin = tempDate.getMinutes();
                          updateTime(currentH, currentMin, period);
                        }}
                      >
                        <Text
                          style={[
                            styles.amPmText,
                            isSelected && styles.activeAmPmText,
                          ]}
                        >
                          {period}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </View>

            {/* Duration Selection */}
            {/* Duration Selection - UPDATED as per client requirements */}
            {/*  <View style={styles.pickerContainer}>
              <Text style={styles.pickerLabel}>Select Package</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {tripType === "Daily"
                  ? // Days package: Min 7 days (7, 14, 21, 30)
                    [7, 14, 21, 30].map((days) => (
                      <TouchableOpacity
                        key={days}
                        style={[
                          styles.timeSlot,
                          duration === days && styles.activeTimeSlot,
                        ]}
                        onPress={() => setDuration(days)}
                      >
                        <Text
                          style={[
                            styles.timeSlotText,
                            duration === days && styles.activeTimeSlotText,
                          ]}
                        >
                          {days} {days === 1 ? "Day" : "Days"}
                        </Text>
                      </TouchableOpacity>
                    ))
                  : // Hours package: 1 to 18 hours
                    [
                      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                      18,
                    ].map((hrs) => (
                      <TouchableOpacity
                        key={hrs}
                        style={[
                          styles.timeSlot,
                          duration === hrs && styles.activeTimeSlot,
                        ]}
                        onPress={() => setDuration(hrs)}
                      >
                        <Text
                          style={[
                            styles.timeSlotText,
                            duration === hrs && styles.activeTimeSlotText,
                          ]}
                        >
                          {hrs} {hrs === 1 ? "hr" : "hrs"}
                        </Text>
                      </TouchableOpacity>
                    ))}
              </ScrollView>
            </View>*/}

            {/* Duration Selection - DRIVEU STYLE MULTIPLE DATE SELECTION */}
            <View style={styles.pickerContainer}>
              <Text style={styles.pickerLabel}>
                {tripType === "Daily"
                  ? "Select Dates & Hours"
                  : "Select Package"}
              </Text>

              {tripType === "Daily" ? (
                <View>
                  <Text style={styles.subLabel}>
                    Select Dates (Min: 7 Days)
                  </Text>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.multiDateScroll}
                  >
                    {Array.from({ length: 30 }, (_, index) => {
                      const d = new Date();
                      d.setDate(d.getDate() + index);
                      const dateStr = d.toISOString().split("T")[0];
                      const formattedDate = d.toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                      });
                      const dayName = d.toLocaleDateString("en-US", {
                        weekday: "short",
                      });
                      const isSelected = selectedDates?.includes(dateStr);

                      return (
                        <TouchableOpacity
                          key={dateStr}
                          style={[
                            styles.multiDateSlot,
                            isSelected && styles.activeMultiDateSlot,
                          ]}
                          onPress={() => {
                            let newDates = selectedDates || [];
                            if (isSelected) {
                              // Remove date if already selected
                              newDates = newDates.filter((d) => d !== dateStr);
                            } else {
                              // Add date (max 30 days)
                              if (newDates.length < 30) {
                                newDates = [...newDates, dateStr];
                              }
                            }
                            setSelectedDates(newDates);

                            // Auto-update duration based on selected days count
                            if (newDates.length > 0) {
                              const daysCount = newDates.length;
                              if (daysCount >= 7 && daysCount < 14) {
                                setDuration(7);
                              } else if (daysCount >= 14 && daysCount < 21) {
                                setDuration(14);
                              } else if (daysCount >= 21) {
                                setDuration(21);
                              }
                            }
                          }}
                        >
                          <Text
                            style={[
                              styles.multiDateDay,
                              isSelected && styles.activeMultiDateText,
                            ]}
                          >
                            {dayName}
                          </Text>
                          <Text
                            style={[
                              styles.multiDateNum,
                              isSelected && styles.activeMultiDateText,
                            ]}
                          >
                            {formattedDate}
                          </Text>
                          {isSelected && (
                            <View style={styles.dateCheckmark}>
                              <Ionicons
                                name="checkmark"
                                size={10}
                                color="#fff"
                              />
                            </View>
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>

                  {/* Selected Dates Summary */}
                  {selectedDates && selectedDates.length > 0 && (
                    <View style={styles.selectedDatesSummary}>
                      <Text style={styles.summaryText}>
                        Selected: {selectedDates.length} days
                        {selectedDates.length < 3 && (
                          <Text style={styles.warningText}>
                            {" "}
                            (Minimum 3 days required)
                          </Text>
                        )}
                      </Text>
                      <TouchableOpacity
                        onPress={() => setSelectedDates([])}
                        style={styles.clearButton}
                      >
                        <Text style={styles.clearButtonText}>Clear All</Text>
                      </TouchableOpacity>
                    </View>
                  )}

                  {/* Hours per day selection */}
                  <Text style={[styles.subLabel, { marginTop: 16 }]}>
                    Hours per Day
                  </Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {[4, 6, 8, 10, 12].map((hrs) => (
                      <TouchableOpacity
                        key={hrs}
                        style={[
                          styles.timeSlot,
                          dailyHours === hrs && styles.activeTimeSlot,
                        ]}
                        onPress={() => setDailyHours(hrs)}
                      >
                        <Text
                          style={[
                            styles.timeSlotText,
                            dailyHours === hrs && styles.activeTimeSlotText,
                          ]}
                        >
                          {hrs} {hrs === 1 ? "hr/day" : "hrs/day"}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>

                  {/* Package Summary for Daily */}
                  {selectedDates && selectedDates.length >= 7 && dailyHours && (
                    <View style={styles.packageSummary}>
                      <Text style={styles.summaryText}>
                        Package: {selectedDates.length} Days × {dailyHours}{" "}
                        hrs/day
                      </Text>
                      <Text style={styles.totalHoursText}>
                        Total: {selectedDates.length * dailyHours} hours
                      </Text>
                    </View>
                  )}
                </View>
              ) : (
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {[
                    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                    18,
                  ].map((hrs) => (
                    <TouchableOpacity
                      key={hrs}
                      style={[
                        styles.timeSlot,
                        duration === hrs && styles.activeTimeSlot,
                      ]}
                      onPress={() => setDuration(hrs)}
                    >
                      <Text
                        style={[
                          styles.timeSlotText,
                          duration === hrs && styles.activeTimeSlotText,
                        ]}
                      >
                        {hrs} {hrs === 1 ? "hr" : "hrs"}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}
            </View>

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={() => {
                setDate(tempDate);
                setShowDatePicker(false);
              }}
            >
              <Text style={styles.confirmButtonText}>Confirm Schedule</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Map Selection Modal */}
      <Modal
        visible={showMap}
        animationType="slide"
        onRequestClose={() => setShowMap(false)}
      >
        <View style={styles.mapContainer}>
          <View style={styles.mapHeader}>
            <TouchableOpacity
              onPress={() => setShowMap(false)}
              style={styles.backBtn}
            >
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.mapTitle}>
              Select {activeField === "pickup" ? "Pickup" : "Drop"} Point
            </Text>
          </View>

          <View style={{ flex: 1, position: "relative" }}>
            {/* <MapView
              style={{ flex: 1 }}
              region={mapRegion}
              onRegionChangeComplete={(region) => setMapRegion(region)}
              showsUserLocation={true}
            /> */}
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop",
              }}
              style={{ width: "100%", height: "100%", opacity: 0.6 }}
              resizeMode="cover"
            />
            <View
              style={{
                position: "absolute",
                top: 20,
                alignSelf: "center",
                backgroundColor: "rgba(0,0,0,0.6)",
                padding: 8,
                borderRadius: 8,
              }}
            >
              <Text style={{ color: "#cbd5f5", fontSize: 12 }}>
                Map Module Missing - Using Mock
              </Text>
            </View>

            <View style={styles.centerMarkerContainer} pointerEvents="none">
              <MaterialCommunityIcons
                name="map-marker"
                size={48}
                color="#ef4444"
                style={{ marginBottom: 48 }}
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.confirmLocBtn}
            onPress={handleConfirmLocation}
          >
            <Text style={styles.confirmLocText}>Confirm Location</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      <BottomTabs />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  appName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  locationText: {
    color: "#cbd5f5",
    fontSize: 14,
  },
  profileImg: {
    width: 45,
    height: 45,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#38bdf8",
  },
  bookingCard: {
    backgroundColor: "#0f172a",
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 24,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
    borderWidth: 1,
    borderColor: "#1e293b",
  },
  tripTypeContainer: {
    flexDirection: "row",
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 4,
    marginBottom: 12,
  },
  tripTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 10,
  },
  activeTripTab: {
    backgroundColor: "#38bdf8",
  },
  tripTabText: {
    color: "#94a3b8",
    fontSize: 12,
    fontWeight: "600",
  },
  activeTripTabText: {
    color: "#0f172a",
    fontWeight: "700",
  },
  rideTypeContainer: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 20,
    paddingHorizontal: 4,
  },
  rideTypeOption: {
    flexDirection: "row",
    alignItems: "center",
  },
  rideTypeRadio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#64748b",
    marginRight: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  activeRideTypeRadio: {
    borderColor: "#38bdf8",
  },
  rideTypeRadioInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#38bdf8",
  },
  rideTypeText: {
    color: "#94a3b8",
    fontSize: 14,
    fontWeight: "500",
  },
  activeRideTypeText: {
    color: "#fff",
    fontWeight: "600",
  },
  dailyNote: {
    color: "#38bdf8",
    fontSize: 14,
    fontWeight: "600",
  },
  inputSection: {
    flexDirection: "row",
    marginBottom: 20,
  },
  timeline: {
    alignItems: "center",
    marginRight: 12,
    paddingVertical: 12,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: "#334155",
    marginVertical: 4,
  },
  inputs: {
    flex: 1,
  },
  inputWrapper: {
    flex: 1,
    justifyContent: "center",
  },
  inputLabel: {
    color: "#64748b",
    fontSize: 12,
    marginBottom: 4,
  },
  input: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    paddingVertical: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#1e293b",
    marginVertical: 12,
  },
  scheduleBlock: {
    marginBottom: 20,
  },
  scheduleToggleContainer: {
    flexDirection: "row",
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 4,
    marginBottom: 10,
  },
  scheduleOption: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 10,
  },
  activeScheduleOption: {
    backgroundColor: "#38bdf8",
  },
  scheduleOptionText: {
    color: "#94a3b8",
    fontWeight: "600",
  },
  activeScheduleOptionText: {
    color: "#0f172a",
    fontWeight: "700",
  },
  scheduleDisplay: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
  },
  scheduleDisplayText: {
    color: "#fff",
    marginLeft: 8,
    fontWeight: "600",
    fontSize: 14,
  },
  nightChargeContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(251, 191, 36, 0.1)",
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(251, 191, 36, 0.3)",
  },
  nightChargeText: {
    color: "#fbbf24",
    fontSize: 12,
    marginLeft: 8,
    fontWeight: "600",
  },
  sectionTitle: {
    color: "#cbd5f5",
    fontSize: 16,
    // fontWeight: "700",
    marginBottom: 12,
  },
  carList: {
    paddingBottom: 10,
  },
  carItem: {
    alignItems: "center",
    marginRight: 20,
  },
  carIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#1e293b",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#334155",
  },
  selectedCarIconCircle: {
    backgroundColor: "#38bdf8",
    borderColor: "#38bdf8",
  },
  carName: {
    color: "#64748b",
    fontSize: 12,
  },
  selectedCarName: {
    color: "#38bdf8",
    fontWeight: "700",
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    paddingHorizontal: 4,
  },
  priceLabel: {
    color: "#cbd5f5",
    fontSize: 16,
  },
  priceValue: {
    color: "#22c55e",
    fontSize: 24,
    fontWeight: "800",
  },
  bookButton: {
    backgroundColor: "#38bdf8",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 16,
    borderRadius: 16,
    marginTop: 16,
    gap: 8,
  },
  bookButtonText: {
    color: "#0f172a",
    fontSize: 18,
    fontWeight: "700",
  },
  banner: {
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 20,
    overflow: "hidden",
  },
  bannerGradient: {
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bannerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
  },
  bannerSub: {
    color: "#e0f2fe",
    fontSize: 14,
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#0f172a",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 400,
  },
  modalTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 24,
    textAlign: "center",
  },
  pickerContainer: {
    marginBottom: 24,
  },
  pickerLabel: {
    color: "#94a3b8",
    marginBottom: 12,
    fontSize: 14,
  },
  dateSlot: {
    backgroundColor: "#1e293b",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: "center",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#334155",
  },
  activeDateSlot: {
    backgroundColor: "#38bdf8",
    borderColor: "#38bdf8",
  },
  dateSlotDay: {
    color: "#94a3b8",
    fontSize: 12,
    marginBottom: 4,
  },
  dateSlotNum: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  activeDateSlotText: {
    color: "#0f172a",
  },
  timeSlot: {
    backgroundColor: "#1e293b",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#334155",
  },
  activeTimeSlot: {
    backgroundColor: "#38bdf8",
    borderColor: "#38bdf8",
  },
  timeSlotText: {
    color: "#fff",
    fontWeight: "600",
  },
  activeTimeSlotText: {
    color: "#0f172a",
  },
  confirmButton: {
    backgroundColor: "#38bdf8",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
  },
  confirmButtonText: {
    color: "#0f172a",
    fontSize: 16,
    fontWeight: "700",
  },
  mapContainer: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  mapHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: "#1e293b",
  },
  backBtn: {
    marginRight: 16,
  },
  mapTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  centerMarkerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  confirmLocBtn: {
    backgroundColor: "#38bdf8",
    margin: 20,
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  confirmLocText: {
    color: "#0f172a",
    fontSize: 16,
    fontWeight: "700",
  },
  amPmWrapper: {
    flexDirection: "row",
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: "#334155",
    marginLeft: 10,
  },
  amPmItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  activeAmPmItem: {
    backgroundColor: "#38bdf8",
  },
  amPmText: {
    color: "#94a3b8",
    fontWeight: "600",
    fontSize: 12,
  },
  activeAmPmText: {
    color: "#0f172a",
    fontWeight: "700",
  },
  selectionRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 10,
    zIndex: 10,
  },
  dropdownContainer: {
    flex: 1,
  },
  dropdown: {
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  dropdownText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  dropdownList: {
    marginTop: 6,
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: "#334155",
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },
  dropdownItemText: {
    color: "#cbd5f5",
    fontSize: 14,
  },

  multiDateScroll: {
    marginTop: 8,
    paddingVertical: 8,
  },
  multiDateSlot: {
    width: 60,
    height: 70,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f1f5f9",
    borderRadius: 10,
    marginHorizontal: 4,
    paddingVertical: 8,
    position: "relative",
  },
  activeMultiDateSlot: {
    backgroundColor: "#3b82f6",
  },
  multiDateDay: {
    fontSize: 12,
    color: "#64748b",
    fontWeight: "500",
    marginBottom: 2,
  },
  multiDateNum: {
    fontSize: 14,
    color: "#1e293b",
    fontWeight: "600",
  },
  activeMultiDateText: {
    color: "#fff",
  },
  dateCheckmark: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#10b981",
    borderRadius: 8,
    width: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  subLabel: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: "500",
    marginBottom: 6,
  },

  selectedDatesSummary: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start", // Changed to flex-start
    marginTop: 12,
    padding: 12,
    backgroundColor: "#1e293b",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#334155",
  },
  summaryText: {
    fontSize: 14,
    color: "#cbd5f5",
    fontWeight: "500",
    marginBottom: 4, // Added margin
  },
  warningText: {
    color: "#ef4444",
    fontSize: 12,
  },
  clearButton: {
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  clearButtonText: {
    fontSize: 12,
    color: "#64748b",
    fontWeight: "500",
    whiteSpace: "nowrap",
  },
  packageSummary: {
    backgroundColor: "#f0f9ff",
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#bae6fd",
  },
  totalHoursText: {
    fontSize: 14,
    color: "#0369a1",
    fontWeight: "600",
    marginTop: 4,
  },
  reserveDriverButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#3b82f6",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 16,
    gap: 8,
  },
  reserveDriverText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    flex: 1,
  },

  // OR Detailed section style
  dailyDriverSection: {
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 16,
    marginTop: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#334155",
  },
  dailyDriverHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  dailyDriverTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },
  dailyDriverDesc: {
    color: "#94a3b8",
    fontSize: 12,
    marginBottom: 12,
  },
  dailyDriverOptions: {
    marginTop: 8,
  },
  dailyDriverCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0f172a",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#334155",
  },
  dailyDriverCardContent: {
    flex: 1,
    marginLeft: 10,
  },
  dailyDriverCardTitle: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },
  dailyDriverCardDesc: {
    color: "#94a3b8",
    fontSize: 11,
  },
  scheduledText: {
    color: "#38bdf8",
    fontSize: 12,
    textAlign: "center",
    marginVertical: 8,
  },
  customModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "flex-end",
  },
  customModalContent: {
    backgroundColor: "#0f172a",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: "70%", // Fixed height
    maxHeight: "70%",
  },
  customModalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#1e293b",
  },
  customModalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  closeButton: {
    padding: 4,
  },
  pickersScroll: {
    flex: 1,
  },
  pickersScrollContent: {
    padding: 20,
    paddingBottom: 80, // Space for the fixed button
  },
  pickerSection: {
    marginBottom: 20,
  },
  pickerLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#cbd5f5",
    marginBottom: 12,
  },
  pickerContainer: {
    backgroundColor: "#1e293b",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    overflow: "hidden",
  },
  datePicker: {
    height: 120, // Reduced height
    backgroundColor: "#1e293b",
  },
  timePicker: {
    height: 120, // Reduced height
    backgroundColor: "#1e293b",
  },
  selectedDateTimePreview: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(56, 189, 248, 0.1)",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "rgba(56, 189, 248, 0.3)",
    gap: 12,
  },
  selectedDateTimeText: {
    color: "#38bdf8",
    fontSize: 14,
    fontWeight: "600",
    flex: 1,
  },
  confirmButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: "#0f172a",
    borderTopWidth: 1,
    borderTopColor: "#1e293b",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  confirmDateTimeButton: {
    backgroundColor: "#38bdf8",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  confirmDateTimeButtonText: {
    color: "#0f172a",
    fontSize: 16,
    fontWeight: "700",
  },

  // Daily Booking Modal Styles
  dailyModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "flex-end",
  },
  dailyModalContent: {
    backgroundColor: "#0f172a",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: "85%", // More height for daily booking
    maxHeight: "85%",
  },
  dailyModalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#1e293b",
  },
  dailyModalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  dailyPickersScroll: {
    flex: 1,
  },
  dailyPickersScrollContent: {
    padding: 20,
    paddingBottom: 90, // Space for the fixed button
  },
  instructionsContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(56, 189, 248, 0.1)",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: "rgba(56, 189, 248, 0.3)",
  },
  instructionsText: {
    color: "#38bdf8",
    fontSize: 12,
    flex: 1,
  },
  multiDateScroll: {
    marginTop: 8,
    paddingVertical: 8,
  },
  multiDateSlot: {
    width: 60,
    height: 70,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1e293b",
    borderRadius: 10,
    marginHorizontal: 4,
    paddingVertical: 8,
    position: "relative",
    borderWidth: 1,
    borderColor: "#334155",
  },
  activeMultiDateSlot: {
    backgroundColor: "#3b82f6",
    borderColor: "#3b82f6",
  },
  multiDateDay: {
    fontSize: 12,
    color: "#94a3b8",
    fontWeight: "500",
    marginBottom: 2,
  },
  multiDateNum: {
    fontSize: 14,
    color: "#cbd5f5",
    fontWeight: "600",
  },
  activeMultiDateText: {
    color: "#fff",
  },
  dateCheckmark: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#10b981",
    borderRadius: 8,
    width: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  selectedDatesSummary: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    paddingHorizontal: 4,
  },
  summaryText: {
    fontSize: 14,
    color: "#cbd5f5",
    fontWeight: "500",
  },
  warningText: {
    color: "#f59e0b",
    fontSize: 12,
  },
  clearButton: {
    backgroundColor: "#1e293b",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#334155",
  },
  clearButtonText: {
    fontSize: 12,
    color: "#94a3b8",
    fontWeight: "500",
  },
  packageSummary: {
    flexDirection: "row",
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.3)",
    alignItems: "center",
    gap: 12,
  },
  packageSummaryContent: {
    flex: 1,
  },
  packageTitle: {
    fontSize: 14,
    color: "#10b981",
    fontWeight: "600",
    marginBottom: 2,
  },
  totalHoursText: {
    fontSize: 13,
    color: "#34d399",
    fontWeight: "500",
  },
  validPackageText: {
    fontSize: 11,
    color: "#10b981",
    fontWeight: "500",
    marginTop: 4,
  },
  warningContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(245, 158, 11, 0.1)",
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: "rgba(245, 158, 11, 0.3)",
  },
  dailyConfirmButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: "#0f172a",
    borderTopWidth: 1,
    borderTopColor: "#1e293b",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  confirmDailyButton: {
    backgroundColor: "#38bdf8",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#475569",
    opacity: 0.7,
  },
  confirmDailyButtonText: {
    color: "#0f172a",
    fontSize: 16,
    fontWeight: "700",
  },
  packageHoursText: {
    color: "#0f172a",
    fontSize: 12,
    marginTop: 2,
    opacity: 0.9,
  },
  // New styles to add
  sectionContainer: {
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#334155",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 12,
  },
  selectedStartDateTime: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(56, 189, 248, 0.1)",
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "rgba(56, 189, 248, 0.3)",
    gap: 8,
  },
  selectedStartDateTimeText: {
    color: "#38bdf8",
    fontSize: 14,
    fontWeight: "500",
  },
  packageSummarySection: {
    marginTop: 8,
  },
  packageStatus: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 6,
  },
  packageStatusText: {
    fontSize: 12,
    fontWeight: "500",
  },
  confirmButtonContent: {
    alignItems: "center",
  },
  packageSummaryContainer: {
    flexDirection: "row",
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.3)",
    alignItems: "center",
    gap: 12,
  },

  // Daily Confirm Button Container (Fixed at bottom)
  dailyConfirmButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: "#0f172a",
    borderTopWidth: 1,
    borderTopColor: "#1e293b",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },

  // Confirm Button Style (Main Button)
  confirmDateTimeButton: {
    backgroundColor: "#38bdf8",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    width: "100%",
  },

  confirmDateTimeButtonText: {
    color: "#0f172a",
    fontSize: 16,
    fontWeight: "700",
  },

  // Disabled Button Style
  disabledButton: {
    backgroundColor: "#475569",
    opacity: 0.7,
  },
  summaryLeftContainer: {
    flex: 1,
  },
  androidPickerButton: {
    backgroundColor: "#1e293b",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    marginTop: 8,
  },
  androidButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  androidButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    marginLeft: 12,
  },
  estimatedCostContainer: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  costTable: {
    marginTop: 12,
    backgroundColor: '#0f172a',
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#334155',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  tableHeaderText: {
    flex: 1,
    color: '#cbd5f5',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  tableCell: {
    flex: 1,
    color: '#94a3b8',
    fontSize: 12,
    textAlign: 'center',
  },
  moreDaysRow: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  moreDaysText: {
    color: '#64748b',
    fontSize: 11,
    fontStyle: 'italic',
  },
  totalCalculation: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#0f172a',
    borderRadius: 8,
  },
  calcRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  calcLabel: {
    color: '#94a3b8',
    fontSize: 12,
  },
  calcValue: {
    color: '#cbd5f5',
    fontSize: 12,
    fontWeight: '500',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  totalLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  totalValue: {
    color: '#22c55e',
    fontSize: 18,
    fontWeight: '700',
  },
});
