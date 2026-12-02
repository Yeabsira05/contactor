import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  content: {
    width: '100%',
    maxWidth: 440,
    maxHeight: '90%',
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#fff',
  },
});
