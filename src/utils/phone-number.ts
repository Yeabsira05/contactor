// The phone number rules in one place, shared by validation (saving/importing)
// and calling, so a number that can be saved can also be called.

// Formatting characters people type or that come from the phone's contacts:
// spaces, dashes and brackets. They are removed before checking or calling.
const FORMATTING = /[\s()-]/g;

// What is left must be an optional leading +, then digits, * or #.
const VALID_NUMBER = /^\+?[0-9*#]+$/;

// "+354 555-1234" becomes "+3545551234"
export function normalizePhoneNumber(phoneNumber: string): string {
  return phoneNumber.trim().replace(FORMATTING, '');
}

export function isValidPhoneNumber(phoneNumber: string): boolean {
  return VALID_NUMBER.test(normalizePhoneNumber(phoneNumber));
}
