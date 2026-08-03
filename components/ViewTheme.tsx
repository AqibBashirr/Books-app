import {
  StyleSheet,
  ViewProps,
  View,
  StyleProp,
  ViewStyle,
} from "react-native";
import Theme from "../utils/Theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ThemeViewProps extends ViewProps {
  style?: StyleProp<ViewStyle>;
  safe?: boolean;
}

export default function ThemeView({
  style,
  safe = false,
  ...props
}: ThemeViewProps) {
  const { theme } = Theme();
  if (!safe)
    return (
      <View style={[{ backgroundColor: theme.background }, style]} {...props} />
    );
  const SafeArea = useSafeAreaInsets();
  return (
    <View
      style={[
        {
          backgroundColor: theme.background,
          paddingTop: SafeArea.top,
          paddingBottom: SafeArea.bottom,
          paddingRight: SafeArea.right,
          paddingLeft: SafeArea.left,
        },
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({});
