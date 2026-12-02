import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

export async function fromCamera(): Promise<string | null> {
  const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
  if (!permissionResult.granted) {
    // If we want message statuses it would go here goes here "permissionResult.status"
    Alert.alert(
      'Permission required!',
      'Permission to access the camera is required.',
    );
    return null;
  }

  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    allowsMultipleSelection: false,
    aspect: [1, 1], // for testing, set later to something that makes more sense
    quality: 1,
  });

  if (!result.canceled) {
    // Success, return the image
    return result.assets[0].uri;
  }
  return null;
}

export async function fromLibrary(): Promise<string | null> {
  const permissionResult =
    await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permissionResult.granted) {
    Alert.alert(
      'Permission required!',
      'Permission to access the media library is required.',
    );
    return null;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    allowsEditing: true,
    allowsMultipleSelection: false,
    aspect: [1, 1], // for testing, set later to something that makes more sense
    quality: 1,
  });

  if (!result.canceled) {
    // Success, return the image
    return result.assets[0].uri;
  }
  return null;
}
