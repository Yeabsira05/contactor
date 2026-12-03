import { Alert, Linking } from 'react-native';

export function handlePermissionDenied(
  permissionName: string,
  canAskAgain: boolean,
) {
  if (!canAskAgain) {
    Alert.alert(
      'Permission required!', // title
      `Permission to access ${permissionName} is required if you want to use this feature`,
      [
        { text: 'Open settings', onPress: () => Linking.openSettings() },
        { text: 'Cancel', style: 'cancel' },
      ],
    );
  } else {
    Alert.alert(
      'Permission required!', // title
      `Permission to access ${permissionName} is required.`,
    );
  }
}
