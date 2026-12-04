# Contactor 📇

Repository: https://github.com/Yeabsira05/contactor

> The native Contacts app has been wiped clean and nobody can find the source code.
> Contactor is the replacement, at least for the time being.

A contacts app for Android and iOS, built with **Expo (SDK 58)**, **Expo Router** and **Zustand**. Contacts are stored as JSON files on the device, so they survive a restart.

## Group 10

| Name                     | GitHub                                         |
| ------------------------ | ---------------------------------------------- |
| Kormákur Örn Magnússon   | [@CoreMaker94](https://github.com/CoreMaker94) |
| Yeabsira Tesfaye         | [@Yeabsira05](https://github.com/Yeabsira05)   |
| Sara Elísabet Jónsdóttir | [@SaraBeta](https://github.com/SaraBeta)       |

## Running the app

```bash
npm ci            # install the exact versions from package-lock.json
npx expo start    # start the dev server
```

Scan the QR code with **Expo Go** (Android: from inside Expo Go, iOS: with the Camera app). The phone and computer need to be on the same network. If they can't reach each other, use `npx expo start --tunnel`.

> The web version is not supported: `expo-file-system` only works on Android and iOS.

Checks used during development:

```bash
npx expo lint      # ESLint, no errors
npx tsc --noEmit   # TypeScript type check
```

## Testing environment

The app was developed and tested with:

- **Device:** Samsung Galaxy A71, Android Version 13
- **Expo Go** 58.0.5 (SDK 58)
- Node 24, npm 12, on Windows

## Features

### Contacts

- List of all contacts with name and photo (or coloured initials when there is no photo)
- Grouped by first letter in a `SectionList`, sorted alphabetically
- Live search as you type: case-insensitive substring match, so "ann" finds "Jóhanna"
- Messages for "no contacts yet", "no results" and loading errors

### Create and edit

- One shared form (`ContactForm`) in a modal, used for both creating and editing
- Validation through one central function (`validateContact`): name and phone number are required, and errors are shown under each field
- Each contact is saved as `<name>-<uuid>.json` with `name`, `phoneNumber` and `photo`
- Editing keeps the uuid. If the name changes, the file is renamed and the old one removed

### Photos

- Take a photo with the camera or choose one from the library (`expo-image-picker`), square crop
- The photo is copied into the app's document directory, so it is kept after a restart
- Camera and library permissions are requested when needed. A denied permission shows a message, and if the system won't ask again, a shortcut to the app's settings

### Contact details

- Photo, name and phone number
- **Call**, **Edit** and **Delete** (with confirmation). Deleting removes both the contact file and its photo

### Extras

- **Import contacts from the phone** (`expo-contacts`): the ↓ button in the header. Contacts without a valid name or phone number are skipped, and importing again doesn't create duplicates
- **Call a contact** from the details screen

## Project structure

```
src/
├── app/          Routes (Expo Router). _layout sets up navigation and theme, the screen files only render a view
├── views/        Screens: state, data and event handling
├── components/
│   ├── common/   Reusable UI (ActionButton, BaseModal, FormField, InfoCard, ...)
│   └── contacts/ Contact-specific UI (ContactRow, ContactForm, PhotoPicker, ...)
├── hooks/        Custom hooks (contact import)
├── services/     Files, photos, image picker, OS contacts, calling
├── stores/       Zustand store: the shared contact list
├── styles/       Shared colours
├── types/        The Contact type
└── utils/        Pure helpers: validation, phone numbers, grouping, avatars
```

Every component lives in its own folder with its own `*.styles.ts`. Components get their data through props. Only views and hooks read from the store.

## Component graphs

### Contacts view

![Contacts view component graph](docs/component-diagrams/contact-view.png)

### Contact details view

![Contact details view component graph](docs/component-diagrams/contact-details-view.png)

## Notes

- **Photo library permission on Android 13+:** the system photo picker doesn't need a permission, so on newer Android the library permission is granted without a prompt and the "denied" path can't be triggered there. The camera permission works as normal.
- **Imported contacts don't include photos**, only name and phone number.
- **Extra field in the JSON files:** imported contacts also store an optional `externalId` (the phone's own contact id). It's how re-imports avoid duplicates. Contacts created in the app don't have it.
- **Phone numbers** are stored as typed. Spaces, dashes and brackets are allowed for readability and removed when calling. A `+` is only allowed at the start, and `*` and `#` are allowed for service codes.
- **Dark mode** follows the phone's system setting for the screens, lists and header. The create/edit modal and its input fields always use a light style.
