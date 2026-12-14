import { useEffect, useState } from "react";
import { fetchCharacters } from "../api";

function CharacterCard({
  playerData,
  onCollectCharacter,
}) {
  const [flippedCards, setFlippedCards] = useState({});
  const [characters, setCharacters] = useState([]);
  const [charactersLoading, setCharactersLoading] = useState(true);
  const [charactersError, setCharactersError] = useState(null);
  const [collectingId, setCollectingId] = useState(null);
  const [collectError, setCollectError] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadCharacters() {
      try {
        const characterData = await fetchCharacters();

        if (isActive) {
          setCharacters(characterData);
        }
      } catch (error) {
        if (isActive) {
          setCharactersError(error.message);
        }
      } finally {
        if (isActive) {
          setCharactersLoading(false);
        }
      }
    }

    loadCharacters();

    return () => {
      isActive = false;
    };
  }, []);

  function flipCard(id) {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  const unlockedCharacterIds = new Set(
    playerData?.unlockedCharacters ?? []
  );
  const readyCharacterIds = new Set(
    playerData?.readyToCollectCharacters ?? []
  );

  const unlockedCharacters = characters.filter((character) =>
    unlockedCharacterIds.has(character.id)
  );

  const lockedCharacters = characters.filter(
    (character) =>
      !unlockedCharacterIds.has(character.id) &&
      !readyCharacterIds.has(character.id)
  );

  const readyCharacters = characters.filter((character) =>
    readyCharacterIds.has(character.id)
  );

  async function collectCharacter(characterId) {
    setCollectError("");
    setCollectingId(characterId);

    try {
      await onCollectCharacter(characterId);
    } catch (error) {
      setCollectError(error.message);
    } finally {
      setCollectingId(null);
    }
  }

  function renderCharacterImage(
    character,
    className,
    hideIdentity = false
  ) {
    return (
      <CharacterImage
        character={character}
        className={className}
        hideIdentity={hideIdentity}
      />
    );
  }

  function renderReadyCharacter(character) {
    const isCollecting = collectingId === character.id;

    return (
      <div key={character.id} className="rpg-card-item">
        <button
          type="button"
          className="rpg-card-button ready"
          onClick={() => collectCharacter(character.id)}
          disabled={isCollecting}
          aria-label="Collect character"
        >
          <div className="rpg-card-container">
            <div className="rpg-card">
              <div className="rpg-card-front">
                {renderCharacterImage(
                  character,
                  "rpg-card-image",
                  true
                )}
                <div className="rpg-card-front-shade" />
              </div>
            </div>
          </div>
        </button>
        <p className="rpg-card-prompt">
          {isCollecting ? "Collecting..." : "Click to collect"}
        </p>
      </div>
    );
  }

  function renderCharacterCard(character) {
    const isUnlocked = unlockedCharacterIds.has(character.id);
    const isFlipped = flippedCards[character.id];

    const card = (
      <div className="rpg-card-container">
        <div
          className={`rpg-card ${
            isFlipped ? "is-flipped" : ""
          }`}
        >
          <div className="rpg-card-front">
            {renderCharacterImage(
              character,
              "rpg-card-image",
              !isUnlocked
            )}
            <div className="rpg-card-front-shade" />
            <div className="rpg-card-front-text">
              <h2>{isUnlocked ? character.name : "???"}</h2>
              <p>
                {isUnlocked
                  ? `"${character.quote}"`
                  : "Character Not Unlocked"}
              </p>
            </div>
          </div>

          <div className="rpg-card-back">
            {renderCharacterImage(
              character,
              "rpg-card-image rpg-card-back-image"
            )}
            <div className="rpg-card-back-shade" />
            <div className="rpg-card-back-text">
              <h2>{character.name}</h2>
              <p>
                <strong>Attack:</strong> {character.attack}
                {" · "}
                <strong>Defense:</strong> {character.defense}
                {" · "}
                <strong>Health:</strong> {character.health}
              </p>
              <p>
                <strong>Ability:</strong>{" "}
                {character.specialAbility}
              </p>
              <p>{character.description}</p>
            </div>
          </div>
        </div>
      </div>
    );

    return (
      <div key={character.id} className="rpg-card-item">
        {isUnlocked ? (
          <button
            type="button"
            className="rpg-card-button"
            onClick={() => flipCard(character.id)}
            aria-label={
              isFlipped
                ? `Show ${character.name} front`
                : `Show ${character.name} details`
            }
          >
            {card}
          </button>
        ) : (
          <div className="rpg-card-button locked">
            {card}
          </div>
        )}

        <p className="rpg-card-prompt">
          {isUnlocked
            ? isFlipped
              ? "Click to return to front"
              : "Click to see details"
            : "Locked"}
        </p>
      </div>
    );
  }

  return (
    <div className="character-collection">
      <h1>Character Collection</h1>

      {charactersLoading ? (
        <p>Loading character collection...</p>
      ) : charactersError ? (
        <p role="alert">
          {charactersError}
        </p>
      ) : (
        <>

      {readyCharacters.length > 0 && (
        <section>
          <h2>Ready to Collect</h2>
          {collectError && (
            <p role="alert">{collectError}</p>
          )}
          <div className="character-list">
            {readyCharacters.map(renderReadyCharacter)}
          </div>
        </section>
      )}

      <h2>Unlocked Characters</h2>

      <div className="character-list">
        {unlockedCharacters.map(
          renderCharacterCard
        )}
      </div>

      <h2>Locked Characters</h2>

      <div className="character-list">
        {lockedCharacters.map(
          renderCharacterCard
        )}
      </div>
        </>
      )}
    </div>
  );
}

export default CharacterCard;

function CharacterImage({
  character,
  className,
  hideIdentity = false,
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

  if (imageFailed) {
    return (
      <div
        className={`rpg-card-image rpg-card-letter-fallback ${className}`}
        role="img"
        aria-label={
          hideIdentity ? "Unknown character" : character.name
        }
      >
        {hideIdentity ? "?" : character.name.charAt(0)}
      </div>
    );
  }

  const separator = character.image.includes("?") ? "&" : "?";

  return (
    <img
      className={`character-image ${className}`}
      src={`${character.image}${separator}retry=${retryAttempt}`}
      alt={hideIdentity ? "Unknown character" : character.name}
      onError={() => setImageFailed(true)}
    />
  );
}