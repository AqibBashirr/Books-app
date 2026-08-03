import { StyleProp, Text, TextProps } from "react-native";
import Theme from "../utils/Theme";
import { TextStyle } from "react-native";

interface ThemeTextProps extends TextProps {
  style?: StyleProp<TextStyle>;
  title?: boolean;
}

export default function ThemeText({
  style,
  title = false,
  ...props
}: ThemeTextProps) {
  const { theme } = Theme();
  const header = title ? theme.title : theme.text;
  return <Text style={[{color:header}, style]} {...props} />;
}
