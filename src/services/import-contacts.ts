import type { Contact } from '@/types/contact';
import { handlePermissionDenied } from '@/utils/handle-permission-denied';
import { validateContact } from '@/utils/validate';
import * as ContactImport from 'expo-contacts';

/**
 * Gets the user's contacts from OS.
 *
 * @returns Contacts that can be imported and number of skipped, or null if contact permission has not been granted.
 */
export async function getImportContacts(): Promise<{
  contacts: Contact[];
  skipped: number;
} | null> {
  const permissionResult = await ContactImport.requestPermissionsAsync();

  if (!permissionResult.granted) {
    handlePermissionDenied('contacts', permissionResult.canAskAgain);
    return null;
  }

  // At this point we have contacts permission
  const contactsData = await ContactImport.Contact.getAllDetails([
    ContactImport.ContactField.FULL_NAME,
    ContactImport.ContactField.PHONES,
    // ContactImport.ContactField.IMAGE // TODO, include photos
  ]);

  const allImportContacts: Contact[] = contactsData.map((c) => ({
    name: c.fullName ?? '',
    phoneNumber: c.phones?.[0]?.number ?? '',
    photo: '', // TODO, include photos
    externalId: c.id,
  }));

  // Filter out all invalid contacts not able to be imported
  const validContacts = allImportContacts.filter((c) => {
    const errors = validateContact(c);
    return Object.keys(errors).length === 0;
  });

  const skipped = allImportContacts.length - validContacts.length;

  return { contacts: validContacts, skipped };
}
