import { ActionButton } from '@/common/action-button/action-button';
import { fromCamera, fromLibrary } from '@/services/image-picker';
import type { Contact } from '@/types/contact';
import { validateContact } from '@/utils/validate';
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
  const [phoneNumberError, setPhoneNumberError] = useState('');
  const [saveError, setSaveError] = useState('');

  async function selectPhoto(source: 'camera' | 'library') {
    try {
      const uri =
        source === 'camera' ? await fromCamera() : await fromLibrary();

      // Keep the exisitng photo if the user cancels or denies permisson.
      if (uri !== null) {
        setPhoto(uri);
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

  async function handleSave() {
    if (isSaving) return;
    setSaveError('');

    const cleanName = name.trim();
    const cleanPhoneNumber = phoneNumber.trim();

    const contact: Contact = {
      name: cleanName,
      phoneNumber: cleanPhoneNumber,
      photo,
    };

    const errors = validateContact(contact);
    // Set or clear error messages
    setNameError(errors.name?.message ?? '');
    setPhoneNumberError(errors.phoneNumber?.message ?? '');

    // Stop if there are any errors
    if (Object.keys(errors).length > 0) return;

    setIsSaving(true);

    try {
      // wait for the parent to save successfully
      await onSave(contact);
    } catch (error) {
      console.error('Contact save failed:', error);
      setSaveError(
        error instanceof Error
          ? error.message
          : 'Could not save the contact. Please try again.',
      );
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
      {photo !== '' && (
        <ActionButton
          label="Remove photo"
          variant="delete"
          disabled={isSaving}
          onPress={() => setPhoto('')}
        />
      )}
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
            setPhoneNumberError('');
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
