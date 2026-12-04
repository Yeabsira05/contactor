import type { Contact, SavedContact } from '@/types/contact';

// we sort contacts A–Z and group them under their first letter:
// [{ title: "A", data: [Ada] }, { title: "C", data: [Carl] }, ...]
export function groupByLetter(contacts: SavedContact[]) {
  const sorted = [...contacts].sort((a, b) =>
    a.contact.name.localeCompare(b.contact.name),
  );

  const sections: { title: string; data: SavedContact[] }[] = [];
  for (const saved of sorted) {
    const firstChar = saved.contact.name.trim()[0]?.toUpperCase() ?? '#';
    // names starting with a number or symbol go under '#'
    const letter = /\p{L}/u.test(firstChar) ? firstChar : '#';

    const lastSection = sections[sections.length - 1];
    if (lastSection && lastSection.title === letter) {
      lastSection.data.push(saved);
    } else {
      sections.push({ title: letter, data: [saved] });
    }
  }
  return sections;
}

export function searchByName(contacts: SavedContact[], query: string) {
  query = query.trim().toLowerCase();
  return contacts.filter(({ contact }) =>
    contact.name.toLowerCase().includes(query),
  );
}

// Returns only the incoming contacts that haven't been imported before,
// matched on the OS contact id (externalId).
export function filterNewContacts(
  existing: SavedContact[],
  incoming: Contact[],
): Contact[] {
  const importedIds = new Set(
    existing.map((saved) => saved.contact.externalId),
  );
  return incoming.filter((contact) => !importedIds.has(contact.externalId));
}
