import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import StoryCards from "../Data/StoryCards";
import { fetchCharacters } from "../api";

function StoryModeMap({
  playerData,
  setSelectedTeam,
  setGameState,
}) {
  const navigate = useNavigate();
  const [characters, setCharacters] = useState([]);
  const [error, setError] = useState("");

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

  const storyProgress =
    playerData?.storyProgress ?? 0;
  const availableChapters = StoryCards.map(
    (chapter) => ({
      ...chapter,
      storyCards: chapter.storyCards.filter(
        ({ id }) => id <= storyProgress + 1
      ),
    })
  ).filter(
    ({ storyCards }) => storyCards.length > 0
  );

  function startStoryCard(storyCard) {
    const availableNames =
      storyCard.subData.characterAvailability;
    const teamIds = characters
      .filter(({ name }) =>
        availableNames.includes(name)
      )
      .map(({ id }) => id);

    setSelectedTeam(teamIds);
    setGameState("story");
    navigate("/cutscene", {
      state: { storyCard },
    });
  }

  return (
    <main className="page-panel">
      <h1>Story Mode</h1>
      <p>Story Progress: {storyProgress}</p>
      {error && <p role="alert">{error}</p>}

      {availableChapters.map((chapter) => (
        <section key={chapter.chapter}>
          <h2>Chapter {chapter.chapter}</h2>
          <div className="character-list">
            {chapter.storyCards.map((storyCard) => (
              <button
                key={storyCard.id}
                type="button"
                className="story-card"
                onClick={() =>
                  startStoryCard(storyCard)
                }
              >
                <strong>{storyCard.title}</strong>
                <span>{storyCard.description}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
         <button
              type="button"
              className="home-card-action"
              onClick={() =>
                window.location.href = "/Home"
              }
            >HOME</button>
    </main>
  );
}

export default StoryModeMap;
