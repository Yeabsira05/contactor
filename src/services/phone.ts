import { isValidPhoneNumber, normalizePhoneNumber } from '@/utils/phone-number';
import { Linking } from 'react-native';

export async function callContact(phoneNumber: string): Promise<void> {
  if (!isValidPhoneNumber(phoneNumber)) {
    throw new Error('This contact does not have a valid phone number.');
  }

  // "#" has a special meaning in links, so it is encoded ("%23") for the dialer
  const number = normalizePhoneNumber(phoneNumber).replace(/#/g, '%23');

  await Linking.openURL(`tel:${number}`);
}
