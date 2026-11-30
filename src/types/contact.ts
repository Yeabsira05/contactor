export type Contact = {
  name: string;
  phoneNumber: string;
  photo: string;
};

export type SavedContact = {
  uuid: string;
  fileName: string;
  contact: Contact;
};
