import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchCharacters } from "../api";
import BattleCharacterCard from "../Components/BattleCharacterCard";

function TeamBuilder({
  selectedTeam,
  setSelectedTeam,
  playerData,
  onAchievementUpdate,
  setGameState,
}) {
  const [characters, setCharacters] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let isActive = true;

    fetchCharacters()
      .then((characterData) => {
        if (isActive) {
          setCharacters(characterData);
        }
      })
      .catch((requestError) => {
        if (isActive) {
          setError(requestError.message);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const unlockedIds = new Set(
    playerData?.unlockedCharacters ?? []
  );

  function toggleCharacter(characterId) {
    setSelectedTeam((currentTeam) =>
      currentTeam.includes(characterId)
        ? currentTeam.filter((id) => id !== characterId)
        : currentTeam.length < 4
          ? [...currentTeam, characterId]
          : currentTeam
    );
  }

  async function startBattle() {
    if (
      selectedTeam.length === 0 ||
      selectedTeam.length > 4
    ) {
      return;
    }

    try {
      await onAchievementUpdate("teamBuilder", 1);
      setGameState("battle");
      navigate("/battle");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <main className="page-panel">
      <h1>Team Builder</h1>
      <p>Select 1 to 4 unlocked characters.</p>

      {error && <p role="alert">{error}</p>}

      <div className="character-list">
        {characters
          .filter(({ id }) => unlockedIds.has(id))
          .map((character) => (
            <BattleCharacterCard
              key={character.id}
              character={character}
              selected={selectedTeam.includes(character.id)}
              detail={
                selectedTeam.includes(character.id)
                  ? "Selected"
                  : "Click to select"
              }
              ariaLabel={
                selectedTeam.includes(character.id)
                  ? `Deselect ${character.name}`
                  : `Select ${character.name}`
              }
              onClick={() =>
                toggleCharacter(character.id)
              }
            />
          ))}
      </div>

      <button
        type="button"
        className="selection-summary"
        disabled={
          selectedTeam.length === 0 ||
          selectedTeam.length > 4
        }
        onClick={startBattle}
      >
        FIGHT
      </button>
    </main>
  );
}

export default TeamBuilder;