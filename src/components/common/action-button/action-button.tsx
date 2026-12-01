import { Pressable, Text } from "react-native";
import styles from "./action-button.styles";

// Controls backgroundcolor and default label
type ActionButtonVariant = "create" | "edit" | "delete" | "default";

interface ActionButtonProps {
  onPress: () => void;
  compact?: boolean;
  variant?: ActionButtonVariant;
  label?: string;
}
const defaultLabels: Record<ActionButtonVariant, string> = {
  create: "Create",
  edit: "Edit",
  delete: "Delete",
  default: "OK",
};

export function ActionButton({
  onPress,
  variant = "default",
  compact = false, // headerbuttons, can be changed to size later similar to variant
  label,
}: ActionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
        compact && styles.compact,
      ]}
    >
      <Text style={[styles.text, variant === "default" && styles.defaultText]}>
        {label ?? defaultLabels[variant]}
      </Text>
    </Pressable>
  );
}
