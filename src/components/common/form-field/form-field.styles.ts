import { StyleSheet } from 'react-native';
import { borderGray } from '@/styles/colors';

export default StyleSheet.create({
  container: {
    gap: 4,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: borderGray,
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
    color: '#111',
  },
  error: {
    color: '#b00020',
  },
});
