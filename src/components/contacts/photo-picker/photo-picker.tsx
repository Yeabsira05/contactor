import { ActionButton } from '@/common/action-button/action-button';
import { fromCamera, fromLibrary } from '@/services/image-picker';
import { Alert, Image, Pressable, Text, View } from 'react-native';
import styles from './photo-picker.styles';

type PhotoPickerProps = {
  photo: string;
  onChangePhoto: (uri: string) => void;
  disabled?: boolean;
};

export function PhotoPicker({
  photo,
  onChangePhoto,
  disabled = false,
}: PhotoPickerProps) {
  async function selectPhoto(source: 'camera' | 'library') {
    try {
      const uri =
        source === 'camera' ? await fromCamera() : await fromLibrary();

      // Cancelling keeps the current photo.
      if (uri !== null) {
        onChangePhoto(uri);
      }
    } catch {
      Alert.alert('Could not select photo', 'Please try again.');
    }
  }

  function showPhotoOptions() {
    Alert.alert('Contact photo', 'Choose a photo source', [
      {
        text: 'Take photo',
        onPress: () => {
          void selectPhoto('camera');
        },
      },
      {
        text: 'Choose from library',
        onPress: () => {
          void selectPhoto('library');
        },
      },
      {
        text: 'Cancel',
        style: 'cancel',
      },
    ]);
  }

  return (
    <>
      <Pressable
        onPress={showPhotoOptions}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel="Choose contact photo"
        style={styles.photoButton}
      >
        <View style={styles.avatar}>
          {photo ? (
            <Image
              source={{ uri: photo }}
              style={styles.photo}
              resizeMode="cover"
            />
          ) : (
            <Text style={styles.avatarPlaceholder}>📷</Text>
          )}
        </View>

        <Text style={styles.photoLabel}>
          {photo ? 'Change photo' : 'Add photo'}
        </Text>
      </Pressable>

      {photo !== '' && (
        <ActionButton
          label="Remove photo"
          variant="delete"
          disabled={disabled}
          onPress={() => onChangePhoto('')}
        />
      )}
    </>
  );
}
