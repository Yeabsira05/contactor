import { ActionButton } from '@/common/action-button/action-button';
import { BaseModal } from '@/common/base-modal/base-modal';
import { SearchBar } from '@/common/search-bar/search-bar';
import { SectionHeader } from '@/common/section-header/section-header';
import { ContactForm } from '@/components/contacts/contact-form/contact-form';
import { ContactListEmpty } from '@/components/contacts/contact-list-empty/contact-list-empty';
import { ContactRow } from '@/components/contacts/contact-row/contact-row';
import { useContactImport } from '@/hooks/use-contact-import';
import { useContactStore } from '@/stores/use-contactor-store';
import { placeholderText } from '@/styles/colors';
import { groupByLetter, searchByName } from '@/utils/contacts';
import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { SectionList, StyleSheet, Text, View } from 'react-native';

export default function ContactsScreen() {
  // we read from the shared store. The screen re-renders whenever these change
  const contacts = useContactStore((state) => state.contacts);
  const loadContacts = useContactStore((state) => state.loadContacts);
  const addContact = useContactStore((state) => state.addContact);

  const { importContacts, isImporting } = useContactImport();

  // the local state: things only this screen cares about
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // we load the saved contacts from the phone once, when the screen first appears
  useEffect(() => {
    loadContacts()
      .catch((e: unknown) =>
        setError(e instanceof Error ? e.message : String(e)),
      )
      .finally(() => setIsLoading(false));
  }, [loadContacts]);

  // we keep only contacts whose name contains the search text
  const filtered = searchByName(contacts, search);
  const sections = groupByLetter(filtered);

  return (
    <>
      {/* this sets the big "Contacts" title in the header bar */}
      <Stack.Title large>Contacts</Stack.Title>
      <Stack.Screen
        options={{
          headerRight: () => (
            <View style={{ flexDirection: 'row' }}>
              <ActionButton
                label="+"
                variant="create"
                onPress={() => setIsFormOpen(true)}
              />
              {/*TODO: hook this up to actual import, remove label and use image instead*/}
              <ActionButton
                variant="edit"
                label="↓"
                disabled={isImporting}
                onPress={() => {
                  importContacts();
                }}
              />
            </View>
          ),
        }}
      />

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.uuid}
        renderItem={({ item }) => <ContactRow contact={item.contact} />}
        renderSectionHeader={({ section }) => (
          <SectionHeader title={section.title} />
        )}
        ListHeaderComponent={
          <SearchBar value={search} onChangeText={setSearch} />
        }
        ListEmptyComponent={
          <ContactListEmpty
            isLoading={isLoading}
            error={error}
            search={search}
            hasContacts={contacts.length > 0}
          />
        }
        ListFooterComponent={
          contacts.length > 0 ? (
            <Text style={[styles.footer, styles.mutedText]}>
              {contacts.length} {contacts.length === 1 ? 'contact' : 'contacts'}
            </Text>
          ) : undefined
        }
        // just stops the list from sliding under the see-through iOS header
        contentInsetAdjustmentBehavior="automatic"
        // lets you tap a row straight away while the keyboard is open
        keyboardShouldPersistTaps="handled"
        // hide the keyboard when you start scrolling, sick stuff
        keyboardDismissMode="on-drag"
        stickySectionHeadersEnabled
      />

      <BaseModal visible={isFormOpen} onClose={() => setIsFormOpen(false)}>
        {isFormOpen && (
          <ContactForm
            onSave={async (contact) => {
              await addContact(contact);
              setIsFormOpen(false);
            }}
            onCancel={() => setIsFormOpen(false)}
          />
        )}
      </BaseModal>
    </>
  );
}

const styles = StyleSheet.create({
  mutedText: {
    color: placeholderText,
    fontSize: 15,
  },
  footer: {
    textAlign: 'center',
    paddingVertical: 24,
  },
});
