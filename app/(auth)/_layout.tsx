import { Stack } from "expo-router";
import { StatusBar, StyleSheet } from "react-native";
import Theme from "../../utils/Theme";
import GuestOnly from "../../components/auth/GuestOnly";


export default function Layout() {
  const { theme } = Theme();
  
  return (
    <GuestOnly>
      <StatusBar />
      <Stack screenOptions={{ headerShown: true, animation: "none" }} />
    </GuestOnly>
  );
}

const styles = StyleSheet.create({});
