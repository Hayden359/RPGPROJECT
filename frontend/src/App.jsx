import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import GameSelect from "./Pages/GameSelect";
import CharacterCard from "./Pages/CharacterCard";
import TeamBuilder from "./Pages/TeamBuilder";
import Battle from "./Pages/Battle";
import BattleResults from "./Pages/BattleResults";
import Achievements from "./Pages/Achievements";
import Cutscene from "./Pages/Cutscene";
import StoryModeMap from "./Pages/StoryModeMap";
import Home from "./Pages/Home";
import GameSignIn from "./Pages/GameSignIn";
import {
  clearUserSignIn,
  loadUserSignIn,
  saveUserSignIn,
} from "./Data/UserSignIn";
import {
  collectCharacter,
  getConnectionStatus,
  syncGameData,
  updateAchievement,
  updateStoryProgress,
} from "./api";

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  // Global Game State
  const [gameState, setGameState] = useState("menu");

  // Current Mode
  const [gameMode, setGameMode] = useState(null);

  // Teams
  const [selectedTeam, setSelectedTeam] = useState([]);

  // Battle Settings
  const [difficulty, setDifficulty] = useState("normal");

  const [storedOfflinePlayer] = useState(
    () => loadUserSignIn()[0] ?? null
  );
  const [playerData, setPlayerData] = useState(null);
  const [connectionStatus, setConnectionStatus] =
    useState("checking");

  useEffect(() => {
    let isActive = true;

    syncGameData().then((result) => {
      if (!isActive) {
        return;
      }

      setConnectionStatus(result.status);

      if (result.player && result.status !== "offline") {
        saveUserSignIn(result.player);
        setPlayerData(result.player);
      }
    });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    if (getConnectionStatus() !== "offline") {
      return;
    }

    syncGameData().then((result) => {
      setConnectionStatus(result.status);

      if (result.player && result.status !== "offline") {
        saveUserSignIn(result.player);
        setPlayerData(result.player);
      }
    });
  }, [location.pathname]);

  function handleSignIn(player) {
    saveUserSignIn(player);
    setPlayerData(player);
    navigate("/");
  }

  function handleContinueOffline() {
    setPlayerData(storedOfflinePlayer);
    navigate("/");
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

  async function handleAchievementUpdate(
    achievementType,
    amount = 1
  ) {
    const updatedPlayer = await updateAchievement(
      playerData.id,
      achievementType,
      amount
    );

    saveUserSignIn(updatedPlayer);
    setPlayerData(updatedPlayer);
  }

  async function handleStoryProgress(
    storyProgress,
    reward
  ) {
    const updatedPlayer = await updateStoryProgress(
      playerData.id,
      storyProgress,
      reward
    );

    saveUserSignIn(updatedPlayer);
    setPlayerData(updatedPlayer);
    return updatedPlayer;
  }

  if (!playerData) {
    return (
      <GameSignIn
        key={connectionStatus}
        onSignIn={handleSignIn}
        offlineMode={connectionStatus === "offline"}
        storedOfflinePlayer={storedOfflinePlayer}
        onContinueOffline={handleContinueOffline}
      />
    );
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
          path="/achievements"
          element={
            <Achievements playerData={playerData} />
          }
        />

        <Route
          path="/team-builder"
          element={
            <TeamBuilder
              selectedTeam={selectedTeam}
              setSelectedTeam={setSelectedTeam}
              playerData={playerData}
              setGameState={setGameState}
              onAchievementUpdate={
                handleAchievementUpdate
              }
            />
          }
        />

        <Route
          path="/battle"
          element={
            <Battle
              selectedTeam={selectedTeam}
              difficulty={difficulty}
              gameMode={gameMode}
              gameState={gameState}
              setGameState={setGameState}
              playerData={playerData}
              onAchievementUpdate={
                handleAchievementUpdate
              }
            />
          }
        />

        <Route
          path="/battle-results"
          element={
            <BattleResults
              playerData={playerData}
              gameState={gameState}
              onStoryProgress={
                handleStoryProgress
              }
            />
          }
        />

        <Route
          path="/story"
          element={
            <StoryModeMap
              selectedTeam={selectedTeam}
              gameMode={gameMode}
              setSelectedTeam={setSelectedTeam}
              playerData={playerData}
              setGameState={setGameState}
            />
          }
        />

        <Route
          path="/cutscene"
          element={<Cutscene />}
        />
      </Routes>
    </div>
  );
}

export default App;
