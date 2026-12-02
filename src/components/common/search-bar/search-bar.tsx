import { placeholderText } from '@/styles/colors';
import { TextInput, useColorScheme } from 'react-native';
import styles from './search-bar.styles';

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChangeText: (newValue: string) => void;
}

export function SearchBar({
  placeholder = 'Search',
  value,
  onChangeText,
}: SearchBarProps) {
  const isDark = useColorScheme() === 'dark';

  return (
    <TextInput
      style={[styles.search, isDark && styles.searchDark]}
      placeholder={placeholder}
      value={value}
      onChangeText={(newvalue) => onChangeText(newvalue)}
      autoCorrect={false} // Can add props for this later if needed
      placeholderTextColor={placeholderText}
      clearButtonMode="while-editing"
    />
  );
}
