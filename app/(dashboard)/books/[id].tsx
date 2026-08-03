import { useLocalSearchParams, useRouter } from "expo-router";
import ThemeText from "../../../components/ThemedText";
import ThemeView from "../../../components/ViewTheme";
import Theme from "../../../utils/Theme";
import { useBooks } from "../../../hooks/useBooks";
import { useEffect, useState } from "react";
import { Book } from "../../../context/BooksContext";

import { Pressable, Text } from "react-native";
import Spacer from "../../../components/Spacer";
import ThemedLoader from "../../../components/ThemedLoader";

export default function BookDetailsPage({ params }: { params: any }) {
  const [data, setData] = useState<Book | null>();
  const { theme } = Theme();
  const navigate = useRouter();
  const { id } = useLocalSearchParams();
  const { fetchBookByID, deleteBook } = useBooks();

  async function datafetch() {
    const book = await fetchBookByID(id as string);
    setData(book);
  }
  useEffect(() => {
    datafetch();
  }, [id]);

  async function handleDelete() {
    await deleteBook(id as string);
    setData(null)
    navigate.replace("/books");
  }

  if(!data){
    return <ThemeView
      safe={true}
      style={[
        {
          backgroundColor: theme.background,
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
        },
      ]}
    >
      <ThemedLoader/>
      </ThemeView>
  }

  return (
    <ThemeView
      safe={true}
      style={[
        {
          backgroundColor: theme.background,
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
        },
      ]}
    >
      <ThemeText>Details Page - {id}</ThemeText>
      <ThemeText></ThemeText>
      <ThemeText>{data.author}</ThemeText>
      <ThemeText>{data.title}</ThemeText>
      <ThemeText>{data.description}</ThemeText>
      <Spacer />
      <Pressable
        style={({ pressed }) => [
          {
            backgroundColor: "red",
            borderRadius: 10,
            paddingInline: 30,
            paddingBlock: 20,
          },
          pressed && { opacity: 0.8 },
        ]}
        onPress={handleDelete}
      >
        <Text style={{color:"white"}}>Delete</Text>
      </Pressable>
    </ThemeView>
  );
}
