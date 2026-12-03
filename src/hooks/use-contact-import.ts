import { getImportContacts } from '@/services/import-contacts';
import { useContactStore } from '@/stores/use-contactor-store';
import { filterNewContacts } from '@/utils/contacts';
import { useState } from 'react';
import { Alert } from 'react-native';

export function useContactImport() {
  const addContact = useContactStore((state) => state.addContact);

  const [isImporting, setIsImporting] = useState(false);

  const importContacts = async () => {
    const contacts = useContactStore.getState().contacts;
    setIsImporting(true);

    try {
      const results = await getImportContacts();
      if (!results) {
        // permission to access contacts denied
        return;
      }

      const importableContacts = results.contacts;
      const skipped = results.skipped;

      // contacts that do not already exist
      const newContacts = filterNewContacts(contacts, importableContacts);

      let failed = 0;
      for (const c of newContacts) {
        try {
          await addContact(c);
        } catch (error) {
          console.error('contact save failed', error);
          failed += 1;
        }
      }

      const importedTotal = newContacts.length - failed;
      const skippedTotal =
        skipped + (importableContacts.length - newContacts.length);

      Alert.alert(
        'Import complete',
        `Imported ${importedTotal} contact${importedTotal === 1 ? '' : 's'}.\n` +
          `Skipped ${skippedTotal} (already imported or missing name/phone number).` +
          (failed > 0 ? `\n${failed} could not be saved.` : ''),
      );
    } catch (error) {
      console.error('Failed to get contacts from OS', error);
      Alert.alert(
        'Unexpected error',
        'Unexpected error in reading contacts from phone',
      );
    } finally {
      setIsImporting(false);
    }
  };
  return { importContactsFrom: importContacts, isImporting };
}
