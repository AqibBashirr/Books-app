import {
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import ThemeView from "../../components/ViewTheme";
import ThemeText from "../../components/ThemedText";
import ThemedPressable from "../../components/ThemedPressable";
import ThemedTextInput from "../../components/ThemedTextInput";
import Spacer from "../../components/Spacer";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useBooks } from "../../hooks/useBooks";
import { useRouter } from "expo-router";

export default function Create() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    author: "",
  });
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const { createBook } = useBooks();

  const updateField = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  async function handleAddBook() {
    Keyboard.dismiss();
    setError("");

    // setFormData((prev) => {
    //   return {
    //     title: prev.title.trim(),
    //     description: prev.description.trim(),
    //     author: prev.author.trim(),
    //   };
    // });

    function handleError(key: string, message: string) {
      setFormData((prev) => ({ ...prev, [message.toLowerCase()]: key.trim() }));
      if (!key.trim()) return setError(`${message} is empty`);
    }
    if (!formData.title) return handleError(formData.title, "Title");
    if (!formData.author) return handleError(formData.author, "Author");

    if (!formData.description)
      return handleError(formData.description, "Description");

    setIsLoading(true);
    try {
      const res = await createBook(formData);
      // if (res?.success) {
      //   // Navigate to the main/home screen on success
      router.replace("/books");
      // } else {
      //   setError(res?.error || "Invalid email or password");
      // }
    } catch (error) {
      setError(`Network failure. Try again. ${error}`);

      if (error instanceof Error) {
        throw new Error("Failed to Pulish", error);
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemeView safe={true} style={styles.contaier}>
        <ThemeText title={true} style={styles.CardTitle}>
          Add Book
        </ThemeText>
        <Spacer />
        <ThemeView style={styles.form}>
          <View style={styles.inputContainer}>
            <ThemedTextInput
              style={[styles.input]}
              placeholder="Book Title"
              value={formData.title}
              onChangeText={(text) => updateField("title", text)}
              autoCapitalize="none"
              keyboardType="default"
              editable={!isLoading}
            />
          </View>
          <View style={styles.inputContainer}>
            <ThemedTextInput
              style={[styles.input, { minHeight: 30, maxHeight: 100 }]}
              placeholder="Author"
              value={formData.author}
              onChangeText={(text) => updateField("author", text)}
              multiline={true}
              editable={!isLoading}
            />
          </View>
          <View style={styles.inputContainer}>
            <ThemedTextInput
              style={[styles.input, { maxHeight: 100 }]}
              placeholder="Description"
              value={formData.description}
              onChangeText={(text) => updateField("description", text)}
              multiline={true}
              editable={!isLoading}
            />
          </View>

          {/* Status Messages */}
          {error ? (
            <ThemeText style={styles.errorText}>{error}</ThemeText>
          ) : null}

          <Spacer height={10} />

          <ThemedPressable
            onPointerEnter={handleAddBook}
            onPress={handleAddBook}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={{ color: "#f2f2f2", textAlign: "center" }}>
                Publish
              </Text>
            )}
          </ThemedPressable>
        </ThemeView>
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
    // marginBlock: 40,
  },
  text: {
    color: "blue",
    textAlign: "center",
  },
  CardTitle: {
    fontWeight: "bold",
    marginBlock: 10,
    fontSize: 30,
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
  inputContainer: {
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
