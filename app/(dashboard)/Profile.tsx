import { Pressable, StyleSheet, Text } from "react-native";
import ThemeView from "../../components/ViewTheme";
import ThemeText from "../../components/ThemedText";
import { Link, useRouter } from "expo-router";
import { useUser } from "../../hooks/useUser";
import Spacer from "../../components/Spacer";

export default function Profile() {
  const Router = useRouter();
  const { user, logout } = useUser();
  function handleLogout() {
    logout();
    Router.replace("/");
  }
  return (
    <ThemeView safe={true} style={styles.contaier}>
      <ThemeText title={true} style={styles.CardTitle}>
        Profile
      </ThemeText>
      {user !== null && (
        <>
          <ThemeText>{user.name}</ThemeText>
          <ThemeText>{user.email}</ThemeText>
          <ThemeText>{user.password}</ThemeText>
        </>
      )}
      {user !== null && (
        <Pressable onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutButtonText}>logOut</Text>
        </Pressable>
      )}

      {user === null && (
        <>
          <Spacer />
          <Link
            href="/Login"
            style={{
              backgroundColor: "green",
              paddingInline: 24,
              paddingBlock: 12,
              borderRadius: 10,
            }}
          >
            <Text
              style={{
                color: "#f2f2f2",
                textAlign: "center",
              }}
            >
              Login Your Account
            </Text>
          </Link>
        </>
      )}
      <Spacer height={20} />
      {/* <Link href={'/'}>
        <ThemeText>Back</ThemeText>
      </Link> */}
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
    // marginBlock: 40,
  },
  CardTitle: {
    fontWeight: "bold",
    marginBlock: 10,
    fontSize: 30,
  },
  logoutButton: {
    backgroundColor: "red",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    marginTop: 16,
  },
  logoutButtonText: {
    color: "#f2f2f2",
    textAlign: "center",
  },
});
