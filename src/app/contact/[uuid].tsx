import { ContactAvatar } from '@/components/contacts/contact-avatar/contact-avatar';
import { useContactStore } from '@/stores/use-contactor-store';
import {
  backgroundDark,
  backgroundLight,
  placeholderText,
} from '@/styles/colors';
import { Stack, useLocalSearchParams } from 'expo-router';
import {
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

  const isDark = useColorScheme() === 'dark';
  const textColor = isDark ? 'white' : 'black';

  // this can happen if the contact was deleted, or the uuid is wrong
  if (!saved) {
    return (
      <>
        <Stack.Title>Not found</Stack.Title>
        <View style={styles.notFound}>
          <Text style={styles.mutedText}>{`This contact doesn't exist.`}</Text>
        </View>
      </>
    );
  }

  const { contact } = saved;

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

        {/* a grey card holding the phone number, like the iOS Contacts app */}
        <View style={[styles.card, isDark && styles.cardDark]}>
          <Text style={styles.label}>phone</Text>
          <Text style={[styles.phone, { color: textColor }]} selectable>
            {contact.phoneNumber}
          </Text>
        </View>
      </ScrollView>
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
  mutedText: {
    color: placeholderText,
    fontSize: 15,
  },
});
