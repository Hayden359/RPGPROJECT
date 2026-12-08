import { useState } from "react";
import characters from "../Data/Characters";

function CharacterCard() {
  const [flippedCards, setFlippedCards] = useState({});

  function flipCard(id) {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <div className="character-collection">
      <h1>Character Collection</h1>

      <div className="character-list">
        {characters.map((character) => (
          <div
            key={character.id}
            className={`character-card ${
              !character.unlocked ? "locked" : ""
            }`}
          >
            {!character.unlocked && (
              <div className="lock-icon">
                🔒
              </div>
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
                <div
                  className={`character-avatar ${
                    !character.unlocked ? "blurred" : ""
                  }`}
                  role="img"
                  aria-label={character.name}
                >
                  {character.name.charAt(0)}
                </div>

                <h2
                  className={
                    !character.unlocked
                      ? "blurred"
                      : ""
                  }
                >
                  {character.name}
                </h2>

                <p
                  className={
                    !character.unlocked
                      ? "blurred"
                      : ""
                  }
                >
                  "{character.quote}"
                </p>

                {character.unlocked ? (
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
        ))}
      </div>
    </div>
  );
}

export default CharacterCard;