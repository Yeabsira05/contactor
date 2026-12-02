import { EmptyMessage } from '@/common/empty-message/empty-message';
import { ActivityIndicator } from 'react-native';
import styles from './contact-list-empty.styles';

interface ContactListEmptyProps {
  isLoading: boolean;
  error: string | null;
  search: string;
  hasContacts: boolean;
}

export function ContactListEmpty({
  isLoading,
  error,
  search,
  hasContacts,
}: ContactListEmptyProps) {
  if (isLoading) return <ActivityIndicator style={styles.empty} />;
  if (error) {
    if (__DEV__)
      return (
        <EmptyMessage
          message={`Couldn't load contacts: ${error}`}
          viewStyle={styles.empty}
        />
      );
    return (
      <EmptyMessage
        message="An unexpected error has occurred"
        viewStyle={styles.empty}
      />
    );
  }
  if (hasContacts)
    return (
      <EmptyMessage
        message={`No results for "${search}"`}
        viewStyle={styles.empty}
      />
    );
  // No contacts exist
  return (
    <EmptyMessage
      message="No contacts exist, create a new contact!"
      viewStyle={styles.empty}
    />
  );
}
