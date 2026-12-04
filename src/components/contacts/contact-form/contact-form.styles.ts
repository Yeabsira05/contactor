import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    gap: 8,
  },
  error: {
    color: '#b00020',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 16,
  },
  photoButton: {
    alignItems: 'center',
    alignSelf: 'center',
    gap: 8,
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    overflow: 'hidden',
    backgroundColor: '#e8edf5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    fontSize: 36,
  },
  photoLabel: {
    color: '#1565c0',
    fontWeight: '600',
  },
});
