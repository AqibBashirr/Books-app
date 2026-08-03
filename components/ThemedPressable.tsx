import { Pressable, StyleSheet } from "react-native";
import { Colors } from "../constants/Colors";
import { ReactNode } from "react";
import type { StyleProp, PressableProps } from "react-native";

interface ThemedPressableProps extends PressableProps {
  style?: StyleProp<PressableProps>;
  children?: ReactNode;
}

export default function ThemedPressable({
  style,
  children,
  ...props
}: ThemedPressableProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.btn, pressed && styles.press, style]}
      {...props}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingBlock: 12,
    paddingInline: 24,
    borderRadius: 10,
    backgroundColor: Colors.primary,
  },
  press: {
    opacity: 0.8,
  },
});
