export function sortCharactersByHealth(characters) {
  if (!Array.isArray(characters)) {
    throw new Error('Expected an array');
  }

  return [...characters].sort((a, b) => {
    return b.health - a.health;

  });
}