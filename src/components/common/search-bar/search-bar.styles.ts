import { backgroundDark, backgroundLight } from '@/styles/colors';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  search: {
    marginHorizontal: 16,
    marginVertical: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    fontSize: 17,
    backgroundColor: backgroundLight,
    color: 'black',
  },
  searchDark: {
    backgroundColor: backgroundDark,
    color: 'white',
  },
});
