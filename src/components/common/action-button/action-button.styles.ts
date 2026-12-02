import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  create: {
    backgroundColor: '#287D3C',
  },
  edit: {
    backgroundColor: '#2563EB',
  },
  delete: {
    backgroundColor: '#C62828',
  },
  default: {
    backgroundColor: '#E5E7EB',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  defaultText: {
    color: '#222222',
  },
  pressed: {
    opacity: 0.7,
  },
  compact: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  disabled: {
    opacity: 0.5,
  },
});

export default styles;
