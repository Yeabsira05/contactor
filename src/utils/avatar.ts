// A small palette so each person gets their own background colour
const AVATAR_COLORS = [
  '#F28B82',
  '#FBBC04',
  '#34A853',
  '#4285F4',
  '#A142F4',
  '#24C1E0',
];

// We pick a colour based on the name, so the same person always gets the same colour
// TODO: Change hash Anna and Nana get different colors?
export function getColor(name: string) {
  let total = 0;
  for (const letter of name) total += letter.charCodeAt(0);
  return AVATAR_COLORS[total % AVATAR_COLORS.length];
}

export function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? '?';
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
}
