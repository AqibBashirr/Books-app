import {
  ActivityIndicator,
  Keyboard,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import ThemeView from "../../components/ViewTheme";
import ThemeText from "../../components/ThemedText";
import { Link, useRouter } from "expo-router";
import Spacer from "../../components/Spacer";

import ThemedPressable from "../../components/ThemedPressable";
import ThemedTextInput from "../../components/ThemedTextInput";
import { useState } from "react";
import { useUser } from "../../hooks/useUser";
import { Ionicons } from "@expo/vector-icons";

export default function Login() {
  const { login } = useUser();
  const router = useRouter(); // Added router for navigation

  // Standard React State
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const updateField = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleLogin = async () => {
    Keyboard.dismiss();
    setIsLoading(true);
    setError(""); // Clear previous errors

    try {
      // Assuming your login context function returns { success, user, error }
      // just like your register function does.
      const result = await login(formData);

      if (result?.success) {
        // Navigate to the main/home screen on success
        router.replace("/");
      } else {
        setError(result?.error || "Invalid email or password");
      }
    } catch (err) {
      setError(`Network failure. Try again. ${err}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemeView safe={true} style={styles.contaier}>
        <ThemeText style={[styles.CardTitle, { textAlign: "center" }]}>
          Login Your Account
        </ThemeText>
        <Spacer height={60} />

        <ThemeView style={styles.form}>
          <View style={styles.passwordContainer}>
            <ThemedTextInput
              style={[styles.input]}
              placeholder="Email Address"
              value={formData.email}
              onChangeText={(text) => updateField("email", text)}
              autoCapitalize="none"
              keyboardType="email-address"
              editable={!isLoading}
            />
          </View>
          <View style={styles.passwordContainer}>
            <ThemedTextInput
              style={[styles.input]}
              placeholder="Password"
              value={formData.password}
              onChangeText={(text) => updateField("password", text)}
              secureTextEntry={!showPassword}
              editable={!isLoading}
            />
            <TouchableOpacity
              style={styles.iconContainer}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? "eye-off" : "eye"}
                size={20}
                color="gray"
              />
            </TouchableOpacity>
          </View>

          {/* Status Messages */}
          {error ? (
            <ThemeText style={styles.errorText}>{error}</ThemeText>
          ) : null}

          <Spacer height={10} />

          <ThemedPressable
            onPointerEnter={handleLogin}
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={{ color: "#f2f2f2", textAlign: "center" }}>
                Login
              </Text>
            )}
          </ThemedPressable>
        </ThemeView>
        <Spacer />
        <Link href={"/Register"}>
          <ThemeText>Don't have an account? Register here</ThemeText>
        </Link>
      </ThemeView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  contaier: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  text: {
    color: "blue",
    textAlign: "center",
  },
  CardTitle: {
    fontWeight: "bold",
    marginVertical: 10, // FIXED: marginBlock -> marginVertical
    fontSize: 30,
  },
  cardBox: {
    marginTop: 20,
    backgroundColor: "#eee",
    borderRadius: 10,
    padding: 12,
    // FIXED: boxShadow string -> Native shadow properties
    shadowColor: "#000",
    shadowOffset: { width: 5, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  img: {
    height: 200,
    width: 200,
    borderRadius: 20,
  },
  form: {
    width: "100%",
    maxWidth: "70%", // Note: percentage maxWidth doesn't always behave perfectly in React Native, but works in Expo
    alignSelf: "center", // FIXED: marginInline -> alignSelf center
    gap: 10,
  },
  errorText: {
    color: "red",
    marginTop: 10,
    textAlign: "center",
  },
  successText: {
    color: "green",
    marginTop: 10,
    textAlign: "center",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
  },
  iconContainer: {
    padding: 8,
  },
});
