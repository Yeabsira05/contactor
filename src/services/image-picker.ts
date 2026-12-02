import * as ImagePicker from 'expo-image-picker';
import { Alert, Linking } from 'react-native';

export async function fromCamera(): Promise<string | null> {
  const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
  if (!permissionResult.granted) {
    if (!permissionResult.canAskAgain) {
      Alert.alert(
        'Permission required!', // title
        'Permission to access the camera is required if you want to use this feature',
        [
          { text: 'Open settings', onPress: () => Linking.openSettings() },
          { text: 'Cancel', style: 'cancel' },
        ],
      );
    } else {
      Alert.alert(
        'Permission required!', // title
        'Permission to access the camera is required.',
      );
    }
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
    if (!permissionResult.canAskAgain) {
      Alert.alert(
        'Permission required!',
        'Permission to access the media library is required.',
        [
          { text: 'Open settings', onPress: () => Linking.openSettings() },
          { text: 'Cancel', style: 'cancel' },
        ],
      );
    } else {
      Alert.alert(
        'Permission required!',
        'Permission to access the media library is required.',
      );
    }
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
