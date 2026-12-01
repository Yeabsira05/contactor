import { createGreen, deleteRed, editBlue, neutralGray } from '@/styles/colors';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  base: {
    paddingHorizontal: 16,
    minHeight: 44,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 1,
  },
  create: {
    backgroundColor: createGreen,
  },
  edit: {
    backgroundColor: editBlue,
  },
  delete: {
    backgroundColor: deleteRed,
  },
  // Outlined, neutral look: for Cancel / secondary actions
  default: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: neutralGray,
  },
  pressed: {
    opacity: 0.7,
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
  },
  // Text color for the outlined default variant (others use white text)
  defaultText: {
    color: neutralGray,
  },
  compact: {
    paddingHorizontal: 10,
    minHeight: 38,
    fontSize: 13,
  },
});
