import { ActionButton } from '@/common/action-button/action-button';
import { BaseModal } from '@/common/base-modal/base-modal';
import { EmptyMessage } from '@/common/empty-message/empty-message';
import { InfoCard } from '@/common/info-card/info-card';
import { ContactAvatar } from '@/components/contacts/contact-avatar/contact-avatar';
import { ContactForm } from '@/components/contacts/contact-form/contact-form';
import { callContact } from '@/services/phone';
import { useContactStore } from '@/stores/use-contactor-store';
import type { Contact } from '@/types/contact';
import { router, Stack } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

type ContactDetailViewProps = {
  uuid: string;
};

// Displays and manages the contact identified by the uuid prop.
export function ContactDetailView({ uuid }: ContactDetailViewProps) {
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
          onPress: async () => {
            try {
              await deleteContact(uuid);
              router.back();
            } catch (error) {
              Alert.alert(
                'Could not delete contact',
                error instanceof Error ? error.message : 'Please try again.',
              );
            }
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

      <ScrollView
        contentContainerStyle={styles.content}
        // stops the content from sliding under the see-through iOS header
        contentInsetAdjustmentBehavior="automatic"
      >
        {/* the same avatar component as the list, just bigger */}
        <ContactAvatar name={contact.name} photo={contact.photo} size={120} />

        <Text style={[styles.name, { color: textColor }]}>{contact.name}</Text>
        <InfoCard label="phone" value={contact.phoneNumber} />
        {/* main action: call, full width */}
        <ActionButton
          label="Call"
          variant="create"
          onPress={handleCall}
          style={styles.fullWidth}
        />

        {/* secondary actions side by side, like the wireframe */}
        <View style={styles.actions}>
          <ActionButton
            variant="edit"
            onPress={() => setIsEditing(true)}
            style={styles.actionButton}
          />
          <ActionButton
            variant="delete"
            onPress={handleDelete}
            style={styles.actionButton}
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
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    alignSelf: 'stretch', // full width, like the phone card
  },
  actions: {
    flexDirection: 'row', // edit and delete side by side
    alignSelf: 'stretch',
    gap: 12,
  },
  actionButton: {
    flex: 1, // both buttons share the row equally
  },
});
