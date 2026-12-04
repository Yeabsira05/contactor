import {
  backgroundDark,
  cardBorderDark,
  cardBorderLight,
  placeholderText,
} from '@/styles/colors';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  card: {
    alignSelf: 'stretch',
    padding: 16,
    borderRadius: 12,
    gap: 4,
    // light mode: white card with a thin border, so it stands out from the
    // light grey screen background
    backgroundColor: 'white',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: cardBorderLight,
  },
  cardDark: {
    backgroundColor: backgroundDark,
    borderColor: cardBorderDark,
  },
  label: {
    fontSize: 13,
    color: placeholderText,
  },
  value: {
    fontSize: 17,
  },
});
