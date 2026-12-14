import BattleCharacterCard from "./BattleCharacterCard";

const spriteModules = import.meta.glob(
  "../Assets/Sprites/*.png",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function normalize(value) {
  return value
    .replace(/[^a-z0-9]/gi, "")
    .toLowerCase();
}

function getSpritePath(character, status) {
  const characterName = normalize(character.name);
  const statusName = normalize(status);
  const idleName = `${characterName}idle`;
  const statusCandidates = [
    `${characterName}${statusName}`,
    idleName,
  ];

  for (const candidate of statusCandidates) {
    const entry = Object.entries(spriteModules).find(
      ([path]) => {
        const fileName = path
          .split("/")
          .pop()
          .replace(/\.png$/i, "");

        return normalize(fileName) === candidate;
      }
    );

    if (entry) {
      return entry[1];
    }
  }

  return null;
}

function BattleSprite({
  character,
  selected = false,
  defeated = false,
  disabled = false,
  onClick,
  ariaLabel,
  effect,
}) {
  const status = defeated
    ? "Sad"
    : selected
      ? "Think"
      : "Idle";
  const spritePath = getSpritePath(character, status);

  if (!spritePath) {
    return (
      <BattleCharacterCard
        character={character}
        selected={selected}
        disabled={disabled}
        detail={`${character.health} HP`}
        ariaLabel={ariaLabel}
        onClick={onClick}
        effect={effect}
      />
    );
  }

  return (
    <button
      type="button"
      className={`battle-sprite ${
        selected ? "selected" : ""
      } ${effect ? `battle-sprite--${effect}` : ""}`}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel || character.name}
      data-status={status.toLowerCase()}
    >
      <img
        src={spritePath}
        alt={`${character.name} ${status}`}
      />
      <div className="battle-sprite-stats">
        <strong>{character.name}</strong>
        <span>{character.health} HP</span>
        <span>Attack Damage: {character.attack}</span>
        <span>Defense: {character.defense}</span>
        <span>
          Special:{" "}
          {character.specialtype ||
            character.specialType}
          {" · "}Power: {character.specialEffect}
        </span>
      </div>
    </button>
  );
}

export default BattleSprite;
