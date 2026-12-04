import { handlePermissionDenied } from '@/utils/handle-permission-denied';
import * as ImagePicker from 'expo-image-picker';

export async function fromCamera(): Promise<string | null> {
  const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
  if (!permissionResult.granted) {
    handlePermissionDenied('the camera', permissionResult.canAskAgain);
    return null;
  }

  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    allowsMultipleSelection: false,
    aspect: [1, 1],
    quality: 0.5,
    shape: 'oval', //android only
  });

  if (!result.canceled) {
    // Success, return the image(uri is image location)
    return result.assets[0].uri;
  }
  return null;
}

export async function fromLibrary(): Promise<string | null> {
  const permissionResult =
    await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permissionResult.granted) {
    handlePermissionDenied('the gallery', permissionResult.canAskAgain);
    return null;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    allowsEditing: true,
    allowsMultipleSelection: false,
    aspect: [1, 1],
    quality: 0.5,
    shape: 'oval', //android only
  });

  if (!result.canceled) {
    // Success, return the image
    return result.assets[0].uri;
  }
  return null;
}
