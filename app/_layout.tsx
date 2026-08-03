import { Stack } from "expo-router";
import { StatusBar, StyleSheet } from "react-native";
import Theme from "../utils/Theme";
import UserProvider from "../context/UserContext";
import BooksProvider from "../context/BooksContext";



export default function Layout() {
  //  we use this to get the current theme like is it dark|light|default
  // const colorScheme: ThemeColorsProps = useColorScheme();
  // const theme = colorScheme!=='unspecified'?Colors[colorScheme]: Colors.light;

  const { theme } = Theme();
 
  return (
    //     <View style={{flex:1,paddingBlock:10}}>
    //       {/* slot is used when i dont want to have a back button on top of my application  */}

    //       {/* <Slot/>   */}

    //       {/* we use stack instead of slot because it gives us the back button on top its like a stack when a new page comes it stacks one another like the stack  */}
    //       <Text>Footer</Text>
    //       </View>

    //       <Stack />

    //       if we want to change how all the header thing looks we can pass some value individually like below and also we can write the default value by simply using the above syntax/

    // if we want to change the title on the page above we use the title page name indicates the whom page the title i am changing we changed it from index which is the default name to Home

    // we could use headershown prop also in options which helps us to show or hide the header like i don't want to have header on home so i used headerShown false it does not show up

    // we can also use screenoptions on the parent stack to give all the screen's same style like the we change the header color we can also override the things that we dont want from parent to the children by using the same prop in the children to override just like i did it in the contact page children
    <UserProvider>
      <BooksProvider>
        <StatusBar/>

        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: theme.navBackground,
            },
            headerTintColor: theme.title,
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              title: "Home",
              headerBackVisible: false,
              // headerShown: false,
            }}
          ></Stack.Screen>
          <Stack.Screen
            name="about"
            options={{
              title: "about",
              // autoHideHomeIndicator:true
            }}
          ></Stack.Screen>
          <Stack.Screen
            name="contact"
            options={{
              title: "Contact",
              headerStyle: { backgroundColor: "blue" },
              // autoHideHomeIndicator:true
            }}
          ></Stack.Screen>
          <Stack.Screen
            name="(auth)"
            options={{
              headerShown: false,
              title: "Authentication",
            }}
          ></Stack.Screen>
          <Stack.Screen
            name="(dashboard)"
            options={{
              headerShown: false,
              title: "Dashboard",
            }}
          ></Stack.Screen>
        </Stack>
      </BooksProvider>
    </UserProvider>
  );
}

const styles = StyleSheet.create({});
