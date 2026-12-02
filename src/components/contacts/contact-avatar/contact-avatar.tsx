import { getColor, getInitials } from '@/utils/avatar';
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

type ContactAvatarProps = {
  name: string;
  photo: string; // a file path / URL, or "" when there is no photo
  size?: number; // optional: defaults to 44 if not given
};

// a small palette so each person gets their own background colour
const AVATAR_COLORS = [
  '#F28B82',
  '#FBBC04',
  '#34A853',
  '#4285F4',
  '#A142F4',
  '#24C1E0',
];

// turn "Ada Lovelace" into "AL".
function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? '?';
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
}

// we pick a colour based on the name, so the same person always gets the same colour
function getColor(name: string) {
  let total = 0;
  for (const letter of name) total += letter.charCodeAt(0);
  return AVATAR_COLORS[total % AVATAR_COLORS.length];
}

export function ContactAvatar({ name, photo, size = 44 }: ContactAvatarProps) {
  // shared shape: a circle of the requested size
  const circle = { width: size, height: size, borderRadius: size / 2 };

  // if the contact has a photo, show it
  if (photo) {
    return <Image source={photo} style={circle} contentFit="cover" />;
  }

  // otherwise we show their initials on a coloured circle
  return (
    <View
      style={[styles.fallback, circle, { backgroundColor: getColor(name) }]}
    >
      <Text style={[styles.initials, { fontSize: size * 0.4 }]}>
        {getInitials(name)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: 'white',
    fontWeight: '600',
  },
});
