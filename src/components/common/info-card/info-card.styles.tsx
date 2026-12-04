import {
  backgroundDark,
  backgroundLight,
  placeholderText,
} from '@/styles/colors';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  card: {
    alignSelf: 'stretch',
    padding: 16,
    borderRadius: 12,
    gap: 4,
    backgroundColor: backgroundLight,
  },
  cardDark: {
    backgroundColor: backgroundDark,
  },
  label: {
    fontSize: 13,
    color: placeholderText,
  },
  value: {
    fontSize: 17,
  },
});
