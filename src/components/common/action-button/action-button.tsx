import { Pressable, Text } from 'react-native';
import styles from './action-button.styles';

// Variant must be one of these four strings
type ActionButtonVariant = 'create' | 'edit' | 'delete' | 'default';

interface ActionButtonProps {
  onPress: () => void;
  compact?: boolean;
  variant?: ActionButtonVariant; // chooses the apperance / styling
  label?: string; // chooses the visible text
  disabled?: boolean;
}

// This object provides a fallback label for every variant.
// Record ensures each variant has a string value.
const defaultLabels: Record<ActionButtonVariant, string> = {
  create: 'Create',
  edit: 'Edit',
  delete: 'Delete',
  default: 'OK',
};

export function ActionButton({
  onPress,
  variant = 'default',
  compact = false, // headerbuttons, can be changed to size later similar to variant
  label,
  disabled = false,
}: ActionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      accessibilityState={{ disabled }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
        compact && styles.compact,
        disabled && { opacity: 0.5 },
      ]}
    >
      <Text style={[styles.text, variant === 'default' && styles.defaultText]}>
        {label ?? defaultLabels[variant]}
      </Text>
    </Pressable>
  );
}
