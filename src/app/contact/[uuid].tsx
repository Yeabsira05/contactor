import { ContactDetailView } from '@/views/contact-detail/contact-detail-view';
import { useLocalSearchParams } from 'expo-router';

export default function ContactDetailScreen() {
  const { uuid } = useLocalSearchParams<{ uuid: string }>();

  return <ContactDetailView uuid={uuid} />;
}
