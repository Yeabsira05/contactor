import type { Contact } from '@/types/contact';
import { isValidPhoneNumber } from '@/utils/phone-number';

type ContactErrors = {
  name?: { message: string };
  phoneNumber?: { message: string };
};

export function validateContact(contact: Contact): ContactErrors {
  const errors: ContactErrors = {};

  if (contact.name.trim().length === 0) {
    errors.name = {
      message: 'Name must not be empty',
    };
  }

  if (contact.phoneNumber.trim().length === 0) {
    errors.phoneNumber = {
      message: 'Phone number must not be empty',
    };
  } else if (!isValidPhoneNumber(contact.phoneNumber)) {
    errors.phoneNumber = {
      message:
        'Phone number can only contain digits, spaces, dashes, brackets, * and #, with an optional + at the start',
    };
  }
  return errors;
}
