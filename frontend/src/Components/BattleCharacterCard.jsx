import { useEffect, useState } from "react";

function BattleCharacterCard({
  character,
  selected = false,
  disabled = false,
  onClick,
  detail,
  ariaLabel,
  effect,
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const [retryAttempt, setRetryAttempt] = useState(0);

  useEffect(() => {
    if (!imageFailed) {
      return undefined;
    }

    const retryTimer = setTimeout(() => {
      setRetryAttempt((attempt) => attempt + 1);
      setImageFailed(false);
    }, 5000);

    return () => clearTimeout(retryTimer);
  }, [imageFailed]);

  const separator = character.image.includes("?")
    ? "&"
    : "?";

  return (
    <button
      type="button"
      className={`rpg-card-button battle-character-card ${
        selected ? "selected" : ""
      } ${effect ? `battle-sprite--${effect}` : ""}`}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel || character.name}
    >
      <div className="rpg-card-container">
        <div className="rpg-card">
          <div className="rpg-card-front">
            {imageFailed ? (
              <div
                className="rpg-card-image rpg-card-letter-fallback"
                role="img"
                aria-label={character.name}
              >
                {character.name.charAt(0)}
              </div>
            ) : (
              <img
                className="rpg-card-image"
                src={`${character.image}${separator}retry=${retryAttempt}`}
                alt={character.name}
                onError={() => setImageFailed(true)}
              />
            )}
            <div className="rpg-card-front-shade" />
            <div className="rpg-card-front-text">
              <h2>{character.name}</h2>
              <p>{detail}</p>
              <p>
                Attack Damage: {character.attack}
                {" · "}Defense: {character.defense}
              </p>
              <p>
                Special Type:{" "}
                {character.specialtype ||
                  character.specialType}
              </p>
              <p>
                Special Power: {character.specialEffect}
                {" · "}
                {character.specialAbility}
              </p>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}

export default BattleCharacterCard;
