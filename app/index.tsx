import { Link, useRouter } from "expo-router";

import { Image, StyleSheet } from "react-native";
import ThemeView from "../components/ViewTheme";
import ThemeText from "../components/ThemedText";
import { useUser } from "../hooks/useUser";

const icon = require("../assets/icon.png");

export default function index() {
  
  return (
    <ThemeView safe={true} style={styles.contaier}>
      <Image source={icon} style={styles.img} accessibilityRole="image"></Image>
      <ThemeText style={styles.text}>index</ThemeText>
      <ThemeText title={true} style={[styles.text, styles.CardTitle]}>
        Hello
      </ThemeText>
      <Link href={"https://code3is.com"}>
        <ThemeText style={styles.text}>World!</ThemeText>
      </Link>

      {/* <ThemeView style={styles.cardBox}>
        <ThemeText>Hello This is card</ThemeText>
      </ThemeView> */}
      <Link href="/Login">
        <ThemeText>Login</ThemeText>
      </Link>
      {/* <Link href="/Register">Register</Link> */}
      <Link href="/books">Books</Link>
      {/* <Link href="/Create">Create</Link> */}
      <Link href="/Profile">
        <ThemeText>Profile</ThemeText>
      </Link>
    </ThemeView>
  );
}

const styles = StyleSheet.create({
  contaier: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    //  textAlign:'center',
    padding: 16,
    //  marginBlock:40
  },
  text: {
    color: "blue",
    textAlign: "center",
  },
  CardTitle: {
    fontWeight: "bold",
    marginBlock: 10,
    color: "black",
    fontSize: 30,
  },
  cardBox: {
    marginTop: 20,
    backgroundColor: "#eee",
    borderRadius: 10,
    padding: 12,
    boxShadow: "5px 1px 10px rgba(0,0,0,0.1)",
  },
  img: {
    height: 200,
    width: 200,
    borderRadius: 20,
  },
});
