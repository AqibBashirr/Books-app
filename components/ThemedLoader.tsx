import { ActivityIndicator, ActivityIndicatorProps } from "react-native";
import Theme from "../utils/Theme";
import ThemeView from "./ViewTheme";

interface ThemedLoaderProps extends ActivityIndicatorProps {}

export default function ThemedLoader({ ...props }: ThemedLoaderProps) {
  const { theme } = Theme();
  return (
    <ThemeView style={{ flex: 1, justifyContent:'center',alignItems:'center' }}>
      <ActivityIndicator color={theme.text} {...props} />
    </ThemeView>
  );
}
