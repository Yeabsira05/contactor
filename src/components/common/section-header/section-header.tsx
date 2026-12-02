import { Text, useColorScheme } from 'react-native';
import styles from './section-header.styles';

interface SectionHeaderProps {
  title: string;
}
export function SectionHeader({ title }: SectionHeaderProps) {
  const isDark = useColorScheme() === 'dark';
  return (
    <Text style={[styles.header, isDark && styles.headerDark]}>{title}</Text>
  );
}
