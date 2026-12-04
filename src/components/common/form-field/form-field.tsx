import { KeyboardTypeOptions, Text, TextInput, View } from 'react-native';
import styles from './form-field.styles';
import { placeholderText as placeholderTextGray } from '@/styles/colors';

type FormFieldProps = {
  value: string;
  label: string;
  onChangeText: (text: string) => void;
  placeholderText: string;
  accessibilityLabel?: string;
  keyboardType?: KeyboardTypeOptions;
  editable?: boolean;
  errorText: string;
};

export function FormField({
  value,
  label,
  onChangeText,
  placeholderText,
  accessibilityLabel, // if none is given, label is used instead
  keyboardType = 'default',
  editable = true,
  errorText,
}: FormFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholderText}
        placeholderTextColor={placeholderTextGray}
        accessibilityLabel={accessibilityLabel ?? label}
        editable={editable}
        keyboardType={keyboardType}
        style={styles.input}
      />

      {errorText !== '' && <Text style={styles.error}>{errorText}</Text>}
    </View>
  );
}
