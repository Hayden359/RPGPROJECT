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
      <div
        key={character.id}
        className="ready-character-card"
      >
        <button
          type="button"
          className="ready-character-image"
          onClick={() => collectCharacter(character.id)}
          disabled={isCollecting}
          aria-label="Collect character"
        >
          {renderCharacterImage(
            character,
            "character-image",
            true
          )}
        </button>

        <button
          type="button"
          onClick={() => collectCharacter(character.id)}
          disabled={isCollecting}
        >
          {isCollecting ? "Collecting..." : "Collect"}
        </button>
      </div>
    );
  }

  function renderCharacterCard(character) {
    return (
      <div
        key={character.id}
        className={`character-card ${
          !unlockedCharacterIds.has(character.id) ? "locked" : ""
        }`}
      >
        {!unlockedCharacterIds.has(character.id) && (
          <div className="lock-icon">🔒</div>
        )}

        {flippedCards[character.id] ? (
          <div className="card-back">
            <h2>{character.name}</h2>

            <p>
              <strong>Attack:</strong> {character.attack}
            </p>

            <p>
              <strong>Defense:</strong> {character.defense}
            </p>

            <p>
              <strong>Health:</strong> {character.health}
            </p>

            <p>
              <strong>Ability:</strong>{" "}
              {character.specialAbility}
            </p>

            <p>
              <strong>Type:</strong>{" "}
              {character.specialtype}
            </p>

            <p>
              <strong>Power:</strong>{" "}
              {character.specialEffect}
            </p>

            <p>{character.description}</p>

            <button
              onClick={() =>
                flipCard(character.id)
              }
            >
              Back
            </button>
          </div>
        ) : (
          <div className="card-front">
            {renderCharacterImage(
              character,
              `character-avatar ${
                !unlockedCharacterIds.has(character.id)
                  ? "blurred"
                  : ""
              }`
            )}

            <h2
              className={
                !unlockedCharacterIds.has(character.id)
                  ? "blurred"
                  : ""
              }

            >
              {unlockedCharacterIds.has(character.id)
                ? character.name
                : "???"}
            </h2>

            <p
              className={
                !unlockedCharacterIds.has(character.id)
                  ? "blurred"
                  : ""
              }
            >
              {unlockedCharacterIds.has(character.id)
                ? `"${character.quote}"`
                : "Character Not Unlocked"}
            </p>

            {unlockedCharacterIds.has(character.id) ? (
              <button
                onClick={() =>
                  flipCard(character.id)
                }
              >
                View Details
              </button>
            ) : (
              <button disabled>
                Locked
              </button>
            )}
          </div>
        )}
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
        className="character-avatar"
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
      alt={character.name}
      onError={() => setImageFailed(true)}
    />
  );
}