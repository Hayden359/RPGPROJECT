import { useNavigate } from "react-router-dom";

function GameSelect({ gameMode, setGameMode, difficulty, setDifficulty }) {
  const modes = ["Story", "Battle", "Time Attack"];
  const navigate = useNavigate();

  function startGame() {
    if (!gameMode || !difficulty) {
      alert("Please select a game mode and difficulty before starting.");
      return;
    }

    if (gameMode === "Battle") {
      navigate("/team-builder");
      return;
    }
    if (gameMode === "Story") {
      navigate("/Story")
      return;
    }
    navigate(
      `/team-builder?mode=${gameMode}&difficulty=${difficulty}`
    );
  }

  return (
    <main className="page-panel">
      <h1>Choose a Game Mode</h1>
      <p>Select a mode and difficulty to begin.</p>

      <div className="mode-grid">
        {modes.map((mode) => (
          <button
            key={mode}
            className={gameMode === mode ? "selected" : ""}
            onClick={() => setGameMode(mode)}
            type="button"
          >
            {mode}
          </button>
        ))}
      </div>

      <label className="setting-row">
        Difficulty
        <select
          value={difficulty}
          onChange={(event) => setDifficulty(event.target.value)}
        >
          <option value="easy">Easy</option>
          <option value="normal">Normal</option>
          <option value="hard">Hard</option>
        </select>
      </label>

      <button
        aria-label="Start Game"
        id="startButton"
        onClick={startGame}
      >
        Start Game
      </button>
      {gameMode && (
        <p className="selection-summary">
          {gameMode} mode — {difficulty} difficulty
        </p>
      )
      
      }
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

export default GameSelect