import { Slot, Stack, Tabs, useRouter } from "expo-router";
import { StatusBar, StyleSheet } from "react-native";
import Theme from "../../utils/Theme";

import { Ionicons } from "@expo/vector-icons";
import UserOnly from "../../components/auth/userOnly";
import { useUser } from "../../hooks/useUser";

export default function Layout() {
  const { theme } = Theme();
  const { user } = useUser();
  const navigate = useRouter();
  // if (user === null) {
  //   return navigate.replace("/Login");
  // }
  return (
    <UserOnly>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: { backgroundColor: theme.navBackground },
          tabBarActiveTintColor: theme.iconColorFocused,
          tabBarInactiveTintColor: theme.iconColor,
          // tabBarIconStyle:theme
        }}
      >
        <Tabs.Screen
          name="books"
          options={{
            title: "Books",
            tabBarIcon: ({ focused }) => (
              <Ionicons
                name={focused ? "book" : "book-outline"}
                size={24}
                color={focused ? theme.iconColorFocused : theme.iconColor}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="Create"
          options={{
            title: "Create",
            tabBarIcon: ({ focused }) => (
              <Ionicons
                name={focused ? "create" : "create-outline"}
                size={24}
                color={focused ? theme.iconColorFocused : theme.iconColor}
              />
            ),
          }}
        />
        <Tabs.Screen
          name={"Profile"}
          options={{
            title: "Profile",
            tabBarIcon: ({ focused }) => (
              <Ionicons
                name={focused ? "person" : "person-outline"}
                size={24}
                color={focused ? theme.iconColorFocused : theme.iconColor}
              />
            ),
          }}
        />
        <Tabs.Screen
          name={"books/[id]"}
          options={{
           href:null
          }}
        />
      </Tabs>
    </UserOnly>
  );
}

const styles = StyleSheet.create({});
