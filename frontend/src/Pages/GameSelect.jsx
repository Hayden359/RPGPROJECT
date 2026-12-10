function GameSelect({ gameMode, setGameMode, difficulty, setDifficulty }) {
  const modes = ["Story", "Battle", "Time Attack"];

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
  class="px-8 py-2 text-white font-bold text-lg rounded-full shadow-lg transition-transform transform bg-transparent border-2 border-white hover:scale-105 hover:border-green-600 hover:shadow-green-500/50 hover:shadow-2xl focus:outline-none"
  id="startButton"
  // the button will send the player to the team builder page with the selected game mode and difficulty
  onClick={() => {
    if (gameMode && difficulty) {
      window.location.href = `/team-builder?mode=${gameMode}&difficulty=${difficulty}`;
    } else {
      alert("Please select a game mode and difficulty before starting.");
    }
  }}
>
  Start Game
</button>
      {gameMode && (
        <p className="selection-summary">
          {gameMode} mode — {difficulty} difficulty
        </p>
      )
      }
    </main>
  );
}

export default GameSelect