import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  content: {
    alignItems: 'center', // centre everything horizontally
    padding: 24,
    gap: 16,
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    alignSelf: 'stretch', // full width, like the phone card
  },
  actions: {
    flexDirection: 'row', // edit and delete side by side
    alignSelf: 'stretch',
    gap: 12,
  },
  actionButton: {
    flex: 1, // both buttons share the row equally
  },
});
