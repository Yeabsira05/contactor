import { ContactAvatar } from '@/components/contacts/contact-avatar/contact-avatar';
import type { Contact } from '@/types/contact';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';

type ContactRowProps = {
  contact: Contact;
};

// just one line in the contacts list: avatar on the left, name on the right
// NOT tappable yet, once the contact detail screen exists, we can wrap this in a <Link>
export function ContactRow({ contact }: ContactRowProps) {
  const isDark = useColorScheme() === 'dark';

  return (
    <View style={styles.row}>
      <ContactAvatar name={contact.name} photo={contact.photo} />
      <View style={styles.text}>
        <Text
          style={[styles.name, { color: isDark ? 'white' : 'black' }]}
          numberOfLines={1}
        >
          {contact.name}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', // place children side by side
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  text: {
    flex: 1, // take up the remaining width
  },
  name: {
    fontSize: 17,
    fontWeight: '500',
  },
});
