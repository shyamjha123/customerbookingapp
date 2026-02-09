import { useRouter } from "expo-router";
import { useEffect } from "react";
import CustomSplashScreen from "../components/SplashScreen";

export default function SplashRoute() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Navigate to Home after 2 seconds
      router.replace("/");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return <CustomSplashScreen />;
}
