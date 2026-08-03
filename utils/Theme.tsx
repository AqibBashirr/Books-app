import { useColorScheme } from "react-native";
import { Colors } from "../constants/Colors";


export default function Theme() {
  const colorScheme = useColorScheme();
  let theme;
  if (colorScheme === "unspecified") {
    theme = Colors.light;
    return { theme, Colors };
  }
  theme = colorScheme === "dark" ? Colors.dark : Colors.light;
  return { theme, Colors };
}
