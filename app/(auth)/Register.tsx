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
import ThemedPressable from "../../components/ThemedPressable";
import Spacer from "../../components/Spacer";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react"; 
import ThemedTextInput from "../../components/ThemedTextInput";
import { useUser } from "../../hooks/useUser";

export default function Register() {
  const { register } = useUser();
  const router = useRouter();
  // 1. Standard React State
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const updateField = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  // 2. Clean, standard async handler function
  const handleRegister = async () => {
    Keyboard.dismiss(); // Hide keyboard when they press submit
    setIsLoading(true);
    setError(""); // Clear any previous errors

    try {
      const result = await register(formData);

      if (!result.success) {
        setError(result.error || "Registration failed. Please try again.");
      }
       router.replace("/Profile");
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
   
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemeView safe={true} style={styles.contaier}>
        <ThemeText title={true} style={styles.CardTitle}>
          Register For an Account
        </ThemeText>
        <Spacer />

        <ThemeView style={styles.form}>
          <View style={styles.passwordContainer}>
            <ThemedTextInput
              style={[styles.input]}
              placeholder="Full Name"
              value={formData.name}
              onChangeText={(text) => updateField("name", text)}
              autoCapitalize="words" // Better for names
              keyboardType="default"
              editable={!isLoading}
            />
          </View>
          <Spacer height={10} />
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
          <Spacer height={10} />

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

          <Spacer height={20} />

          {/* The Submit Button */}
          <ThemedPressable onPress={handleRegister} disabled={isLoading}>
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={{ color: "#f2f2f2", textAlign: "center" }}>
                Register
              </Text>
            )}
          </ThemedPressable>
        </ThemeView>

        <Spacer height={100} />

        <Link href={"/Login"}>
          <ThemeText>Already have an account? Login here</ThemeText>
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
    textAlign: "center",
    padding: 16,
  },
  CardTitle: {
    fontWeight: "bold",
    marginVertical: 10,
    color: "black",
    fontSize: 30,
  },
  cardBox: {
    marginTop: 20,
    backgroundColor: "#eee",
    borderRadius: 10,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 5, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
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
  form: {
    width: "70%",
  },
  input: {
    flex: 1,
    paddingVertical: 12,
  },
  iconContainer: {
    padding: 8,
  },
});
