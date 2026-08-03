import { StyleSheet, FlatList, Pressable } from "react-native";
import ThemeView from "../../components/ViewTheme";
import Spacer from "../../components/Spacer";

import ThemeText from "../../components/ThemedText";
import { useBooks } from "../../hooks/useBooks";
import ThemedLoader from "../../components/ThemedLoader";
import Theme from "../../utils/Theme";
import { useRouter } from "expo-router";

export default function Books() {
  const { books, isLoading } = useBooks();
  const navigate = useRouter();
  const { theme } = Theme();
  return (
    <ThemeView safe={true} style={styles.contaier}>
      <ThemeText title={true} style={styles.CardTitle}>
        Books
      </ThemeText>

      <FlatList
        data={books}
        keyExtractor={(item) => item.$id}
        contentContainerStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <Pressable
            style={{
              backgroundColor: theme.iconColor,
              paddingInline: 20,
              paddingBlock: 30,
              borderRadius: 10,
            }}
            onPress={() => navigate.push(`/books/${item.$id}`)}
          >
            <ThemeText style={{ color: theme.background }}>
              {item.title}
            </ThemeText>
            <ThemeText style={{ color: theme.background }}>
              {item.author}
            </ThemeText>
            <ThemeText style={{ color: theme.background }}>
              {item.description}
            </ThemeText>
          </Pressable>
        )}
      />
    </ThemeView>
  );
}

const styles = StyleSheet.create({
  contaier: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    // padding: 16,
    // marginBlock: 40,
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
});
