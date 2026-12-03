import { getImportContacts } from '@/services/import-contacts';
import { useContactStore } from '@/stores/use-contactor-store';
import { filterNewContacts } from '@/utils/contacts';
import { useState } from 'react';
import { Alert } from 'react-native';

export function useContactImport() {
  const addContacts = useContactStore((state) => state.addContacts);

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

      let saveResults = { added: 0, failed: 0 };
      if (newContacts.length !== 0) {
        // To skip rerendering when no new contacts are added
        saveResults = await addContacts(newContacts);
      }

      const skippedTotal =
        skipped + (importableContacts.length - newContacts.length);

      Alert.alert(
        'Import complete',
        `Imported ${saveResults.added} contact${saveResults.added === 1 ? '' : 's'}.\n` +
          `Skipped ${skippedTotal} (already imported or missing name/phone number).` +
          (saveResults.failed > 0
            ? `\n${saveResults.failed} could not be saved.`
            : ''),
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
  return { importContacts, isImporting };
}
