import { getColor, getInitials } from '@/utils/avatar';
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

type ContactAvatarProps = {
  name: string;
  photo: string; // a file path / URL, or "" when there is no photo
  size?: number; // optional: defaults to 44 if not given
};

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
