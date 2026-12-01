import { Contact } from "@/types/contact";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import styles from "./contact-form-styles";

type ContactFormValues = {
  name: string;
  phoneNumber: string;
  photo: string;
};

type ContactFormProps = {
  initialValues?: ContactFormValues;
  onSave: (values: ContactFormValues) => void;
  onCancel: () => void;
};

export function ContactForm({
  initialValues = { name: "", phoneNumber: "", photo: "" },
  onSave,
  onCancel,
}: ContactFormProps) {
  const [name, setName] = useState(initialValues.name);
  const [phoneNumber, setPhoneNumber] = useState(initialValues.phoneNumber);
  const [photo, setPhoto] = useState(initialValues.photo);
  const [nameError, setNameError] = useState("");
  const [phoneNumberError, setPhonenumberError] = useState("");

  function handleSave() {
    const cleanName = name.trim();
    const cleanPhoneNumber = phoneNumber.trim();

    setNameError(cleanName === '' ? )

    setNameError(cleanName === '' ? 'Please enter a contact name' : '');
    setPhonenumberError(cleanPhoneNumber === '' ? 'Please enter a phone number' : '');

    // Stop if either required field is empty.
    if (cleanName === '' || cleanPhoneNumber === '') return;

    onSave({
        name: cleanName,
        phoneNumber: cleanPhoneNumber,
        photo,
    });
  }

  return (
    <View style={styles.container}>
        <Text style={styles.label}>Name</Text>

        <TextInput
            value={name}
            onChangeText={(text) => {
                setName(text);

                if (text.trim() !== '') {
                setNameError('');
                }
            }}
            placeholder="Enter a contact name"
            placeholderTextColor="#777"
            accessibilityLabel="Contact name"
            style={styles.input}
        />

        {nameError !== '' && (
            <Text style={styles.error}>{nameError}</Text>
        )}

        <Text style={styles.label}>Phone number</Text>

        <TextInput
            value={phoneNumber}
            onChangeText={(text) => {
                setPhoneNumber(text);

                if (text.trim() !== '') {
                    setPhonenumberError('');
                }
            }}
            placeholder="Enter a phone number"
            placeholderTextColor="#777"
            accessibilityLabel="Contact phone number"
            keyboardType="phone-pad"
            style={styles.input}
        />

        {phoneNumberError !== '' && (
            <Text style={styles.error}>{phoneNumberError}</Text>
        )}

        <View style={styles.buttons}>
            <ActionButton label="Cancel" onPress={onCancel} />

            <ActionButton
                label="Save"
                variant="edit"
                onPress={handleSave}
            />
        </View>
    </View>
);
}
