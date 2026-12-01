import { EmptyMessage } from '@/common/empty-message/empty-message';
import { ActivityIndicator } from 'react-native';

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
  if (isLoading) return <ActivityIndicator />; // styles.empty
  if (error) {
    if (__DEV__)
      return <EmptyMessage message={`Couldn't load contacts: ${error}`} />;
    return <EmptyMessage message="An unexpected error has occurred" />;
  }
  if (hasContacts)
    return <EmptyMessage message={`No results for "${search}"`} />;
  // No contacts exist
  return <EmptyMessage message="No contacts exist, create a new contact!" />;
}
