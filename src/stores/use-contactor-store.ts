import {
  deleteContactFile,
  loadContacts,
  saveContact,
  updateContactFile,
} from '@/services/contact-storage';
import { deleteContactPhoto } from '@/services/photo-storage';
import type { Contact, SavedContact } from '@/types/contact';
import { create } from 'zustand';

// Define the shape of the store's data
type ContactStore = {
  contacts: SavedContact[];

  loadContacts: () => Promise<void>;
  addContact: (contact: Contact) => Promise<void>;
  addContacts: (
    contacts: Contact[],
  ) => Promise<{ added: number; failed: number }>;
  updateContact: (uuid: string, updatedContact: Contact) => Promise<void>;
  deleteContact: (uuid: string) => Promise<void>;
};

// Create the shared store
export const useContactStore = create<ContactStore>((set, get) => ({
  contacts: [], // store starts wih no contacts in memory

  loadContacts: async () => {
    const contacts = await loadContacts();
    set({ contacts });
  },

  addContact: async (contact) => {
    // Save the file before adding the entry to state.
    // it creates our json file
    const savedContact = await saveContact(contact);

    set((state) => ({
      // ...state.contacts copies the existing entries into a new array,
      // and savedContact is appended.
      contacts: [...state.contacts, savedContact],
    }));
  },

  addContacts: async (contacts) => {
    const savedContacts: SavedContact[] = [];
    let failed = 0;
    for (const contact of contacts) {
      try {
        const savedContact = await saveContact(contact);
        savedContacts.push(savedContact);
      } catch (error) {
        console.error('Contact import save failed', error);
        failed += 1;
      }
    }
    set((state) => ({
      contacts: [...state.contacts, ...savedContacts],
    }));
    return { added: savedContacts.length, failed };
  },

  updateContact: async (uuid, UpdatedContact) => {
    // we find the first matching entry with the requested UUID
    const existingContact = get().contacts.find(
      (savedContact) => savedContact.uuid === uuid,
    );

    if (!existingContact) {
      throw new Error('Contact not found.');
    }

    // Update the file before updating state.
    const updatedContact = await updateContactFile(
      existingContact.fileName,
      existingContact.uuid,
      { ...UpdatedContact, externalId: existingContact.contact.externalId },
    );

    set((state) => ({
      // Does this contact’s UUID match the one we’re editing
      // if it matches it puts the updatedcontact in new array or else the saved contact in new array
      contacts: state.contacts.map((savedContact) =>
        savedContact.uuid === uuid ? updatedContact : savedContact,
      ),
    }));

    if (existingContact.contact.photo !== updatedContact.contact.photo) {
      deleteContactPhoto(existingContact.contact.photo);
    }
  },

  deleteContact: async (uuid) => {
    // Find the contact so we can get its filename.
    const existingContact = get().contacts.find(
      (savedContact) => savedContact.uuid === uuid,
    );

    if (!existingContact) {
      throw new Error('Contact not found.');
    }

    // Remove its file first.
    deleteContactFile(existingContact.fileName);

    // Keep only the contacts with a different UUID.
    set((state) => ({
      contacts: state.contacts.filter(
        (savedContact) => savedContact.uuid !== uuid,
      ),
    }));
    deleteContactPhoto(existingContact.contact.photo);
  },
}));
