import type { Contact } from '@/types/contact';

type ContactErrors = {
  name?: { message: string };
  phoneNumber?: { message: string };
};

const hasInvalidChars = (input: string): boolean => {
  const invalidRegex = /[^0-9+#* -]/; // allowed: digits + # * space and dash (dash last so it is literal)
  return invalidRegex.test(input);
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
  } else if (hasInvalidChars(contact.phoneNumber)) {
    errors.phoneNumber = {
      message:
        'Invalid characters. Phone number can only contain digits + # * space and dash',
    };
  }
  return errors;
}
