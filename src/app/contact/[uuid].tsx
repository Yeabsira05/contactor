import { ActionButton } from '@/common/action-button/action-button';
import { BaseModal } from '@/common/base-modal/base-modal';
import { EmptyMessage } from '@/common/empty-message/empty-message';
import { ContactAvatar } from '@/components/contacts/contact-avatar/contact-avatar';
import { ContactForm } from '@/components/contacts/contact-form/contact-form';
import { callContact } from '@/services/phone';
import { useContactStore } from '@/stores/use-contactor-store';
import {
  backgroundDark,
  backgroundLight,
  placeholderText,
} from '@/styles/colors';
import type { Contact } from '@/types/contact';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

// the details of one contact: big photo, name and phone number
// the file name [uuid].tsx means the part of the address after /contact/ is handed to us as "uuid"
// e.g. opening /contact/3f2b... gives us uuid = "3f2b..."
export default function ContactDetailScreen() {
  const { uuid } = useLocalSearchParams<{ uuid: string }>();

  // we look up the contact with that uuid in the shared store
  const saved = useContactStore((state) =>
    state.contacts.find((c) => c.uuid === uuid),
  );
  // the store function that rewrites the contact's file (same uuid, new info)
  const updateContact = useContactStore((state) => state.updateContact);

  const deleteContact = useContactStore((state) => state.deleteContact);

  // is the edit form open? starts closed
  const [isEditing, setIsEditing] = useState(false);

  const isDark = useColorScheme() === 'dark';
  const textColor = isDark ? 'white' : 'black';

  // this can happen if the contact was deleted, or the uuid is wrong
  if (!saved) {
    return (
      <>
        <Stack.Title>Contact not found</Stack.Title>
        <EmptyMessage
          message="This contact does not exist"
          viewStyle={styles.notFound}
        />
      </>
    );
  }

  const { contact } = saved;

  // runs when "Save" is pressed in the form, with the new values
  // if updateContact fails, it throws and we never reach setIsEditing, so the form stays open and shows the error (the form handles that part)
  async function handleSave(updated: Contact) {
    await updateContact(uuid, updated);
    setIsEditing(false);
  }

  function handleDelete() {
    Alert.alert(
      'Delete Contact',
      `Are you sure you want to delete ${contact.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            router.back();
            deleteContact(uuid);
          },
        },
      ],
    );
  }

  async function handleCall() {
    try {
      await callContact(contact.phoneNumber);
    } catch (error) {
      Alert.alert(
        'Could not open phone app',
        error instanceof Error
          ? error.message
          : 'Calling is not available on this device.',
      );
    }
  }

  return (
    <>
      {/* a small, empty title, the name is shown big on the page itself */}
      <Stack.Title>{''}</Stack.Title>

      {/* puts an "Edit" button in the top-right corner of the header */}
      <Stack.Screen
        options={{
          headerRight: () => (
            <ActionButton
              label="Edit"
              variant="edit"
              compact
              onPress={() => setIsEditing(true)}
            />
          ),
        }}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        // stops the content from sliding under the see-through iOS header
        contentInsetAdjustmentBehavior="automatic"
      >
        {/* the same avatar component as the list, just bigger */}
        <ContactAvatar name={contact.name} photo={contact.photo} size={120} />

        <Text style={[styles.name, { color: textColor }]}>{contact.name}</Text>

        {/* a grey card holding the phone number, like the iOS Contacts app */}
        <View style={[styles.card, isDark && styles.cardDark]}>
          <Text style={styles.label}>phone</Text>
          <Text style={[styles.phone, { color: textColor }]} selectable>
            {contact.phoneNumber}
          </Text>
        </View>
        <ActionButton label="📞" variant="create" onPress={handleCall} />

        {/* red delete button at the bottom, asks for confirmation first */}
        <View style={styles.deleteArea}>
          <ActionButton
            label="Delete contact"
            variant="delete"
            onPress={handleDelete}
          />
        </View>
      </ScrollView>

      {/* the pop-up edit form, the same form used to create contacts,
          but pre-filled with this contact's current info */}
      <BaseModal visible={isEditing} onClose={() => setIsEditing(false)}>
        {isEditing && (
          <ContactForm
            initialValues={contact}
            onSave={handleSave}
            onCancel={() => setIsEditing(false)}
          />
        )}
      </BaseModal>
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center', // centre everything horizontally
    padding: 24,
    gap: 16,
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  card: {
    alignSelf: 'stretch', // full width, unlike the centred items above
    padding: 16,
    borderRadius: 12,
    gap: 4,
    backgroundColor: backgroundLight,
  },
  cardDark: {
    backgroundColor: backgroundDark,
  },
  label: {
    fontSize: 13,
    color: placeholderText,
  },
  phone: {
    fontSize: 17,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteArea: {
    alignSelf: 'stretch', // full width, like the phone card
    marginTop: 16,
  },
});
