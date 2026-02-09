import { LinearGradient } from "expo-linear-gradient";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";
import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import Carousel from "react-native-reanimated-carousel";

const { width } = Dimensions.get("window");

const offers = [
  {
    title: "Flat 30% OFF",
    subtitle: "On first ride",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957",
  },
  {
    title: "Free Driver Waiting",
    subtitle: "First 15 minutes",
    image: "https://images.unsplash.com/photo-1550355291-bbee04a92027",
  },
  {
    title: "Night Ride Offer",
    subtitle: "Save more after 10 PM",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
  },
];

export default function OffersCarousel() {
  const progressValue = useSharedValue(0);

  return (
    <View style={styles.container}>
      <Carousel
        width={width}
        height={180}
        autoPlay
        autoPlayInterval={3500}
        loop
        pagingEnabled
        data={offers}
        onProgressChange={(_, absoluteProgress) =>
          (progressValue.value = absoluteProgress)
        }
        renderItem={({ item, index }) => {
          return (
            <OfferCard
              item={item}
              index={index}
              progressValue={progressValue}
            />
          );
        }}
      />
    </View>
  );
}

function OfferCard({ item, index, progressValue }) {
  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      progressValue.value,
      [index - 1, index, index + 1],
      [0.9, 1, 0.9],
      Extrapolate.CLAMP
    );

    return {
      transform: [{ scale }],
    };
  });

  return (
    <Animated.View style={[styles.cardWrapper, animatedStyle]}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <LinearGradient
        colors={["rgba(0,0,0,0.1)", "rgba(0,0,0,0.8)"]}
        style={styles.overlay}
      />

      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </View>
    </Animated.View>
  );
}
const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },

  cardWrapper: {
    marginHorizontal: 16,
    borderRadius: 20,
    overflow: "hidden",
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },

  image: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  textContainer: {
    position: "absolute",
    bottom: 20,
    left: 16,
  },

  title: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
  },

  subtitle: {
    color: "#e5e7eb",
    fontSize: 14,
    marginTop: 4,
  },
});
