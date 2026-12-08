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

      {gameMode && (
        <p className="selection-summary">
          {gameMode} mode — {difficulty} difficulty
        </p>
      )}
    </main>
  );
}

export default GameSelect