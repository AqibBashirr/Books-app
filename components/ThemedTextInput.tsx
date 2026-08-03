import { StyleProp, TextInput, TextInputProps, TextStyle } from "react-native";
import Theme from "../utils/Theme";

interface ThemedTextInputProps extends TextInputProps {
  style?: StyleProp<TextStyle>;
}
export default function ThemedTextInput({
  style,
  ...props
}: ThemedTextInputProps) {
  const { theme } = Theme();
  const inputStyle =[{color:theme.text}, style] ;

  return (
    <TextInput
      style={inputStyle}
      placeholderTextColor={theme.text}
      {...props}
    />
  );
}
