import { ActionButton } from '@/common/action-button/action-button';
import { FormField } from '@/common/form-field/form-field';
import type { Contact } from '@/types/contact';
import { validateContact } from '@/utils/validate';
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import styles from './contact-form.styles';
import { PhotoPicker } from '@/components/contacts/photo-picker/photo-picker';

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
      <PhotoPicker photo={photo} onChangePhoto={setPhoto} disabled={isSaving} />
      <FormField
        value={name}
        label="Name"
        onChangeText={(text) => {
          setName(text);

          if (text.trim() !== '') {
            setNameError('');
          }
        }}
        placeholderText="Enter a contact name"
        accessibilityLabel="Contact name"
        editable={!isSaving}
        errorText={nameError}
      />

      <FormField
        value={phoneNumber}
        label="Phone number"
        onChangeText={(text) => {
          setPhoneNumber(text);

          if (text.trim() !== '') {
            setPhoneNumberError('');
          }
        }}
        placeholderText="Enter a phone number"
        accessibilityLabel="Contact phone number"
        editable={!isSaving}
        errorText={phoneNumberError}
        keyboardType="phone-pad"
      />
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
