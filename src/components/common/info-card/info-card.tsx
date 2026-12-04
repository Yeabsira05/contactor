import { Text, useColorScheme, View } from 'react-native';
import styles from './info-card.styles';

type InfoCardProps = {
  label: string;
  value: string;
};

export function InfoCard({ label, value }: InfoCardProps) {
  const isDark = useColorScheme() === 'dark';

  return (
    <View style={[styles.card, isDark && styles.cardDark]}>
      <Text style={styles.label}>{label}</Text>
      <Text
        style={[styles.value, { color: isDark ? 'white' : 'black' }]}
        selectable
      >
        {value}
      </Text>
    </View>
  );
}
