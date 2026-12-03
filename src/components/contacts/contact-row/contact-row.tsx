import { ContactAvatar } from '@/components/contacts/contact-avatar/contact-avatar';
import type { Contact } from '@/types/contact';
import { Link } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

type ContactRowProps = {
  uuid: string; // which contact to open when the row is tapped
  contact: Contact;
};

// just one line in the contacts list: avatar on the left, name on the right
// tapping it opens that contact's detail screen
export function ContactRow({ uuid, contact }: ContactRowProps) {
  const isDark = useColorScheme() === 'dark';

  return (
    // <Link> handles the navigation, asChild lets the Pressable below be the thing you tap
    <Link href={{ pathname: '/contact/[uuid]', params: { uuid } }} asChild>
      <Pressable
        // the row turns slightly grey while your finger is on it
        style={({ pressed }) => [
          styles.row,
          pressed && (isDark ? styles.pressedDark : styles.pressed),
        ]}
      >
        <ContactAvatar name={contact.name} photo={contact.photo} />
        <View style={styles.text}>
          <Text
            style={[styles.name, { color: isDark ? 'white' : 'black' }]}
            numberOfLines={1}
          >
            {contact.name}
          </Text>
        </View>
      </Pressable>
    </Link>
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
  pressed: {
    backgroundColor: '#E5E5EA',
  },
  pressedDark: {
    backgroundColor: '#2C2C2E',
  },
  text: {
    flex: 1, // take up the remaining width
  },
  name: {
    fontSize: 17,
    fontWeight: '500',
  },
});
