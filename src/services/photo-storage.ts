import { Directory, File, Paths } from 'expo-file-system';
import * as Crypto from 'expo-crypto';

const photosDirectory = new Directory(Paths.document, 'photos');

export async function saveContactPhoto(photoUri: string): Promise<string> {
  // A contact is allowed to have no photo
  if (photoUri === '') return '';

  const sourceFile = new File(photoUri);

  if (!sourceFile.exists) {
    throw new Error(
      'The selected photo no longer exists. Please select it again.',
    );
  }

  // Keep photos already saved in our photos folder
  if (sourceFile.parentDirectory.uri === photosDirectory.uri) {
    return sourceFile.uri;
  }

  photosDirectory.create({ idempotent: true });

  // Preserve the original extension, such as .jpg or .png
  const fileName = `${Crypto.randomUUID()}${sourceFile.extension}`;
  const savedFile = new File(photosDirectory, fileName);

  // copy the actual image, then return the permanent copy's URI.
  await sourceFile.copy(savedFile);

  return savedFile.uri;
}

export function deleteContactPhoto(photoUri: string): void {
  if (photoUri === '') return;

  try {
    const photoFile = new File(photoUri);

    // only delete files inside our app's photofolder
    if (photoFile.parentDirectory.uri !== photosDirectory.uri) {
      return;
    }

    if (photoFile.exists) {
      photoFile.delete();
    }
  } catch (error) {
    // A cleanup failure must not make a completed save appear to fail
    console.warn('Could not delte old contact photo', error);
  }
}
