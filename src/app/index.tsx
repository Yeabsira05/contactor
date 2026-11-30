import { ContactRow } from '@/components/contact-row';
import { useContactStore } from '@/stores/use-contactor-store';
import type { SavedContact } from '@/types/contact';
import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from 'react-native';

// random people, only used by the "Add sample contacts" button while developing
const SAMPLE_CONTACTS = [
  { name: 'Ada Lovelace', phoneNumber: '555-0101', photo: '' },
  { name: 'Scrooge McDuck', phoneNumber: '123-4578', photo: '' },
  { name: 'Katniss Everdeen', phoneNumber: '192-2818', photo: '' },
  { name: 'Ryan Gosling', phoneNumber: '172-1923', photo: '' },
  { name: 'Carl', phoneNumber: '010-6769', photo: '' },
];

// we sort contacts A–Z and group them under their first letter:
// [{ title: "A", data: [Ada] }, { title: "C", data: [Carl] }, ...]
function groupByLetter(contacts: SavedContact[]) {
  const sorted = [...contacts].sort((a, b) =>
    a.contact.name.localeCompare(b.contact.name),
  );

  const sections: { title: string; data: SavedContact[] }[] = [];
  for (const saved of sorted) {
    const firstChar = saved.contact.name.trim()[0]?.toUpperCase() ?? '#';
    // names starting with a number or symbol go under '#'
    const letter = /\p{L}/u.test(firstChar) ? firstChar : '#';

    const lastSection = sections[sections.length - 1];
    if (lastSection && lastSection.title === letter) {
      lastSection.data.push(saved);
    } else {
      sections.push({ title: letter, data: [saved] });
    }
  }
  return sections;
}

export default function ContactsScreen() {
  // we read from the shared store. The screen re-renders whenever these change
  const contacts = useContactStore((state) => state.contacts);
  const loadContacts = useContactStore((state) => state.loadContacts);
  const addContact = useContactStore((state) => state.addContact);

  // the local state: things only this screen cares about
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isDark = useColorScheme() === 'dark';
  const textColor = isDark ? 'white' : 'black';

  // we load the saved contacts from the phone once, when the screen first appears
  useEffect(() => {
    loadContacts()
      .catch((e: unknown) =>
        setError(e instanceof Error ? e.message : String(e)),
      )
      .finally(() => setIsLoading(false));
  }, [loadContacts]);

  // we keep only contacts whose name or phone number contains the search text
  const query = search.trim().toLowerCase();
  const filtered = contacts.filter(
    ({ contact }) =>
      contact.name.toLowerCase().includes(query) ||
      contact.phoneNumber.includes(query),
  );
  const sections = groupByLetter(filtered);

  async function addSampleContacts() {
    for (const sample of SAMPLE_CONTACTS) {
      await addContact(sample);
    }
  }

  // what we show when the list is empty
  function renderEmpty() {
    if (isLoading) {
      return <ActivityIndicator style={styles.empty} />;
    }
    if (error) {
      return (
        <Text
          style={[styles.empty, styles.mutedText]}
        >{`Couldn't load contacts: ${error}`}</Text>
      );
    }
    if (contacts.length > 0) {
      // there are contacts, but none match the search :c
      return (
        <Text
          style={[styles.empty, styles.mutedText]}
        >{`No results for "${search}"`}</Text>
      );
    }
    return (
      <View style={styles.empty}>
        <Text style={[styles.emptyTitle, { color: textColor }]}>
          No contacts yet
        </Text>
        <Text style={styles.mutedText}>
          Contacts you add will show up here.
        </Text>
        {/* __DEV__ is true only while developing, so real users never see this button, what a win */}
        {__DEV__ ? (
          <Pressable style={styles.devButton} onPress={addSampleContacts}>
            <Text style={styles.devButtonText}>Add sample contacts</Text>
          </Pressable>
        ) : null}
      </View>
    );
  }

  return (
    <>
      {/* this sets the big "Contacts" title in the header bar */}
      <Stack.Title large>Contacts</Stack.Title>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.uuid}
        renderItem={({ item }) => <ContactRow contact={item.contact} />}
        renderSectionHeader={({ section }) => (
          <Text
            style={[styles.sectionHeader, isDark && styles.sectionHeaderDark]}
          >
            {section.title}
          </Text>
        )}
        ListHeaderComponent={
          <TextInput
            style={[styles.search, isDark && styles.searchDark]}
            placeholder="Search"
            placeholderTextColor="#8E8E93"
            value={search}
            onChangeText={setSearch}
            autoCorrect={false}
            clearButtonMode="while-editing"
          />
        }
        ListEmptyComponent={renderEmpty}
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
    </>
  );
}

const styles = StyleSheet.create({
  search: {
    marginHorizontal: 16,
    marginVertical: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    fontSize: 17,
    backgroundColor: '#EFEFF0',
    color: 'black',
  },
  searchDark: {
    backgroundColor: '#1C1C1E',
    color: 'white',
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 4,
    fontSize: 13,
    fontWeight: '600',
    color: '#8E8E93',
    backgroundColor: '#F2F2F7',
  },
  sectionHeaderDark: {
    backgroundColor: '#1C1C1E',
  },
  empty: {
    marginTop: 80,
    alignItems: 'center',
    textAlign: 'center',
    gap: 8,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  mutedText: {
    color: '#8E8E93',
    fontSize: 15,
  },
  devButton: {
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#208AEF',
  },
  devButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  footer: {
    textAlign: 'center',
    paddingVertical: 24,
  },
});
