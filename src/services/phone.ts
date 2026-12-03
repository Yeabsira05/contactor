import { Linking, Alert, Platform } from 'react-native';

export async function callContact(phoneNumber: string): Promise<void> {
  // Remove formatting: "+354 765-4321" becomes "+3547654321."
  const number = phoneNumber.trim().replace(/[\s().-]/g, '');

  // Allow digits and an optional leading +.
  if (!/^\+?\d+$/.test(number)) {
    throw new Error('This contact does not have a valid phone number.');
  }

  await Linking.openURL(`tel:${number}`);
}
