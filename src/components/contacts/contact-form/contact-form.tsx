import { ActionButton } from '@/components/common/action-button/action-button';
import type { Contact } from '@/types/contact';
import { useState } from 'react';
import { Alert, Image, Pressable, Text, TextInput, View } from 'react-native';
import styles from './contact-form.styles';

type ContactFormProps = {
  initialValues?: Contact;
  onSave: (values: Contact) => Promise<void>;
  onCancel: () => void;
};

export function ContactForm({
  initialValues = { name: '', phoneNumber: '', photo: '' },
  onSave,
  onCancel,
}: ContactFormProps) {
  const [name, setName] = useState(initialValues.name);
  const [phoneNumber, setPhoneNumber] = useState(initialValues.phoneNumber);
  const [photo, setPhoto] = useState(initialValues.photo);
  const [isSaving, setIsSaving] = useState(false);
  const [nameError, setNameError] = useState('');
  const [phoneNumberError, setPhonenumberError] = useState('');
  const [saveError, setSaveError] = useState('');

  function showPhotoOptions() {
    Alert.alert('Contact photo', 'Choose a photo source', [
      {
        text: 'Take photo',
        onPress: () => {
          // TODO: connect korris camera hook here
          Alert.alert('Camera', 'Camera selection is not connced yet.');
        },
      },
      {
        text: 'Choose from library',
        onPress: () => {
          // TODO: need dat hook
          Alert.alert(
            'Photo library',
            'Library selection is not connected yet.',
          );
        },
      },
      {
        text: 'Cancel',
        style: 'cancel',
      },
    ]);
  }

  async function handleSave() {
    if (isSaving) return;
    setSaveError('');

    const cleanName = name.trim();
    const cleanPhoneNumber = phoneNumber.trim();

    setNameError(cleanName === '' ? 'Please enter a contact name' : '');
    setPhonenumberError(
      cleanPhoneNumber === '' ? 'Please enter a phone number' : '',
    );

    // Stop if either required field is empty.
    if (cleanName === '' || cleanPhoneNumber === '') return;

    setIsSaving(true);

    try {
      // wait for the parent to save successfully
      await onSave({
        name: cleanName,
        phoneNumber: cleanPhoneNumber,
        photo,
      });
    } catch {
      // Keep the entered values so the user can try again.
      setSaveError('Could not save the contact. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <View style={styles.container}>
      <Pressable
        onPress={showPhotoOptions}
        disabled={isSaving}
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
      <Text style={styles.label}>Name</Text>

      <TextInput
        value={name}
        onChangeText={(text) => {
          setName(text);

          if (text.trim() !== '') {
            setNameError('');
          }
        }}
        placeholder="Enter a contact name"
        placeholderTextColor="#777"
        accessibilityLabel="Contact name"
        style={styles.input}
        editable={!isSaving}
      />

      {nameError !== '' && <Text style={styles.error}>{nameError}</Text>}

      <Text style={styles.label}>Phone number</Text>

      <TextInput
        value={phoneNumber}
        onChangeText={(text) => {
          setPhoneNumber(text);

          if (text.trim() !== '') {
            setPhonenumberError('');
          }
        }}
        placeholder="Enter a phone number"
        placeholderTextColor="#777"
        accessibilityLabel="Contact phone number"
        keyboardType="phone-pad"
        style={styles.input}
        editable={!isSaving}
      />

      {phoneNumberError !== '' && (
        <Text style={styles.error}>{phoneNumberError}</Text>
      )}
      {saveError !== '' && (
        <Text accessibilityRole="alert" style={styles.error}>
          {saveError}
        </Text>
      )}

      <View style={styles.buttons}>
        <ActionButton label="Cancel" onPress={onCancel} disabled={isSaving} />

        <ActionButton
          label={isSaving ? 'Saving…' : 'Save'}
          variant="edit"
          onPress={handleSave}
          disabled={isSaving}
        />
      </View>
    </View>
  );
}
