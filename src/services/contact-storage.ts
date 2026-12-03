import { saveContactPhoto } from '@/services/photo-storage';
import type { Contact, SavedContact } from '@/types/contact';
import * as Crypto from 'expo-crypto';
import { Directory, File, Paths } from 'expo-file-system';

// Reference a "contacts" folder inside the app's existing documents directory.
const contactsDirectory = new Directory(Paths.document, 'contacts');

// Create the folder when this function is called
export function ensureContactsDirectory() {
  // Create if its missing if it already exist do nothing
  contactsDirectory.create({ idempotent: true });
}

// Save a new contact as a JSON file
export async function saveContact(contact: Contact) {
  ensureContactsDirectory();

  const contactToSave: Contact = {
    ...contact,
    photo: await saveContactPhoto(contact.photo),
  };

  // Generate a unique identifier for this new contact
  const uuid = Crypto.randomUUID();

  // Replace characters that should not appera in a filename
  const safeName = contact.name
    .trim()
    .toLowerCase()
    // Turn "John Smith" into "john-smith".
    .replace(/[^\p{L}\p{N}-]+/gu, '-');

  const fileName = `${safeName}-${uuid}.json`;

  // refernce the new file inside our contacts folder
  const file = new File(contactsDirectory, fileName);

  // Create the file, then write the contact as JSON text
  file.create();
  await file.write(JSON.stringify(contactToSave));

  // Return informaiton we can use later to find this contact info
  return { uuid, fileName, contact: contactToSave };
}

// Update a saved contact
export async function updateContactFile(
  oldFileName: string,
  uuid: string,
  updatedContact: Contact,
) {
  const oldFile = new File(contactsDirectory, oldFileName);
  if (!oldFile.exists) {
    throw new Error('Cannot update: contact file does not exist.');
  }

  const contactToSave: Contact = {
    ...updatedContact,
    photo: await saveContactPhoto(updatedContact.photo),
  };

  // Build the filename for the updatedname
  const safeName = updatedContact.name
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}-]+/gu, '-');

  // Keep the Same UUID
  const fileName = `${safeName}-${uuid}.json`;
  // new creates a JavaScript object representing the file, not a new file on the phone.
  const file = new File(contactsDirectory, fileName);

  // If the filename changed, create the new file.
  if (oldFileName !== fileName) {
    file.create();
  }

  await file.write(JSON.stringify(contactToSave));

  // Remove the old file only if the filename changed
  if (oldFileName !== fileName) {
    oldFile.delete();
  }

  return { uuid, fileName, contact: contactToSave };
}

// Delete a saved contact's JSON file using its filename.
export function deleteContactFile(fileName: string) {
  const file = new File(contactsDirectory, fileName);
  if (file.exists) {
    file.delete();
  }
}

export async function loadContacts(): Promise<SavedContact[]> {
  // on a first launch, there may be no contacts folder yet.
  if (!contactsDirectory.exists) return [];

  // Create an empty array that will hold SavedContact entries
  const contacts: SavedContact[] = [];

  // List everything inside the contacts folder
  const items = contactsDirectory.list();

  for (const item of items) {
    // only read JSON files, not folders.
    if (!(item instanceof File) || !item.name.endsWith('.json')) {
      continue;
    }

    // Extract the exisiting UUID from the end of the filename.
    const match = item.name.match(
      /-([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.json$/i,
    );

    if (!match) {
      throw new Error(`Invalid contact filename: ${item.name}`);
    }

    // Read the JSON text and turn it into a javascript value.
    const text = await item.text();
    const data: unknown = JSON.parse(text);

    // First check the data is an object
    if (typeof data !== 'object' || data === null) {
      throw new Error(`Invalid contact data: ${item.name}`);
    }

    // Check name exists and is a string.
    if (!('name' in data) || typeof data.name !== 'string') {
      throw new Error(`Invalid contact name: ${item.name}`);
    }

    // Check that a phone number exists and is a string.
    if (!('phoneNumber' in data) || typeof data.phoneNumber !== 'string') {
      throw new Error(`Invalid contact phone number: ${item.name}`);
    }

    // Check that a photo field exists and is a string.
    // An empty string is allowed.
    if (!('photo' in data) || typeof data.photo !== 'string') {
      throw new Error(`Invalid contact photo: ${item.name}`);
    }
    let externalId: string | undefined;

    if ('externalId' in data && typeof data.externalId === 'string') {
      externalId = data.externalId;
    }

    contacts.push({
      uuid: match[1],
      fileName: item.name,
      contact: {
        name: data.name,
        phoneNumber: data.phoneNumber,
        photo: data.photo,
        externalId,
      },
    });
  }

  return contacts;
}
