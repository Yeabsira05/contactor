import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  row: {
    flexDirection: 'row', // place children side by side
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  pressed: {
    backgroundColor: '#E5E5EA',
  },
  pressedDark: {
    backgroundColor: '#2C2C2E',
  },
  text: {
    flex: 1, // take up the remaining width
  },
  name: {
    fontSize: 17,
    fontWeight: '500',
  },
});
