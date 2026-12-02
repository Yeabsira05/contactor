import type { ReactNode } from 'react'; // typescript type decribing content React can render: componentd, elements ,text, list of elements or null
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  View,
} from 'react-native';
import styles from './base-modal.styles';

type BaseModalProps = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode; // components placed inisde the modal, such as contact form
};

export function BaseModal({ visible, onClose, children }: BaseModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
          <ScrollView keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
