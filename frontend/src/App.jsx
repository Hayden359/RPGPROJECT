import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

import GameSelect from "./Pages/GameSelect";
import CharacterCard from "./Pages/CharacterCard";
import TeamBuilder from "./Pages/TeamBuilder";
import Battle from "./Pages/Battle";
import StoryModeMap from "./Pages/StoryModeMap";
import Home from "./Pages/Home";
import GameSignIn from "./Pages/GameSignIn";
import {
  clearUserSignIn,
  loadUserSignIn,
  saveUserSignIn,
} from "./Data/UserSignIn";
import { collectCharacter } from "./api";

function App() {
  // Global Game State
  const [gameState, setGameState] = useState("menu");

  // Current Mode
  const [gameMode, setGameMode] = useState(null);

  // Teams
  const [selectedTeam, setSelectedTeam] = useState([]);
  const [enemyTeam] = useState([]);

  // Battle Settings
  const [difficulty, setDifficulty] = useState("normal");

  const [playerData, setPlayerData] = useState(
    () => loadUserSignIn()[0] ?? null
  );

  function handleSignIn(player) {
    saveUserSignIn(player);
    setPlayerData(player);
  }

  function handleSwitchAccount() {
    clearUserSignIn();
    setPlayerData(null);
  }

  async function handleCollectCharacter(characterId) {
    const updatedPlayer = await collectCharacter(
      playerData.id,
      characterId
    );

    saveUserSignIn(updatedPlayer);
    setPlayerData(updatedPlayer);
  }

  if (!playerData) {
    return <GameSignIn onSignIn={handleSignIn} />;
  }

  return (
    <div className="App">
      <h1>Sonic RPG</h1>
      <h3>Welcome back, {playerData.username}!</h3>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/game-select">Game Select</Link> |{" "}
        <Link to="/characters">Characters</Link> |{" "}
        <Link to="/team-builder">Team Builder</Link> |{" "}
        <Link to="/battle">Battle</Link> |{" "}
        <Link to="/story">Story Mode</Link>
        {" | "}
        <button type="button" onClick={handleSwitchAccount}>
          Switch Account
        </button>
      </nav>

      <hr />

      {/* Development Debug Area */}
      <div>
        <p>Game State: {gameState}</p>
        <p>Game Mode: {gameMode || "None"}</p>
        <p>Difficulty: {difficulty}</p>
        <p>Selected Team Size: {selectedTeam.length}</p>
        <p>Enemy Team Size: {enemyTeam.length}</p>
      </div>

      <hr />

      <Routes>
        <Route
          path="/"
          element={
            <Home />
          }
        />

        <Route
          path="/home"
          element={
            <Home />
          }
        />

        <Route
          path="/game-select"
          element={
            <GameSelect
              gameMode={gameMode}
              setGameMode={setGameMode}
              difficulty={difficulty}
              setDifficulty={setDifficulty}
            />
          }
        />

        <Route
          path="/characters"
          element={
            <CharacterCard
              selectedTeam={selectedTeam}
              setSelectedTeam={setSelectedTeam}
              playerData={playerData}
              onCollectCharacter={handleCollectCharacter}
            />
          }
        />

        <Route
          path="/team-builder"
          element={
            <TeamBuilder
              selectedTeam={selectedTeam}
              setSelectedTeam={setSelectedTeam}
            />
          }
        />

        <Route
          path="/battle"
          element={
            <Battle
              selectedTeam={selectedTeam}
              enemyTeam={enemyTeam}
              difficulty={difficulty}
              gameMode={gameMode}
              gameState={gameState}
              setGameState={setGameState}
            />
          }
        />

        <Route
          path="/story"
          element={
            <StoryModeMap
              selectedTeam={selectedTeam}
              gameMode={gameMode}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;