export function selectRandomEnemyTeam(
  characters,
  selectedTeam,
  teamSize = 4
) {
  const selectedIds = new Set(selectedTeam);
  const availableCharacters = characters.filter(
    ({ id }) => !selectedIds.has(id)
  );

  for (
    let index = availableCharacters.length - 1;
    index > 0;
    index -= 1
  ) {
    const randomIndex = Math.floor(
      Math.random() * (index + 1)
    );
    [
      availableCharacters[index],
      availableCharacters[randomIndex],
    ] = [
      availableCharacters[randomIndex],
      availableCharacters[index],
    ];
  }

  return availableCharacters.slice(0, teamSize);
}

export function selectStoryEnemyTeam(
  characters,
  selectedTeam,
  enemyTypes
) {
  const selectedIds = new Set(selectedTeam);
  const availableCharacters = characters.filter(
    ({ id }) => !selectedIds.has(id)
  );

  return enemyTypes.map((enemyType) => {
    const normalizedType =
      enemyType.toLowerCase();
    const matchingCharacters =
      availableCharacters.filter(
        ({ name }) =>
          name.toLowerCase() === normalizedType
      );
    const fallbackCharacters =
      availableCharacters.length > 0
        ? availableCharacters
        : characters;
    const candidates =
      matchingCharacters.length > 0
        ? matchingCharacters
        : fallbackCharacters;

    return candidates[
      Math.floor(
        Math.random() * candidates.length
      )
    ];
  });
}
