import {
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { fetchCharacters } from "../api";
import {
  easyBattleAI,
  normalBattleAI,
  hardBattleAI,
  extremeBattleAI,
  teamupBattleAI,
} from "../Utils/BattleAI";
import gameBattleEngine from "../Utils/GameBattleEngine";
import {
  selectRandomEnemyTeam,
  selectStoryEnemyTeam,
} from "../Utils/BattleEnemySelection";
import { getBattleSettings } from "../Utils/BattleSettings";
import {
  getActivePowerUps,
} from "../Utils/BattlePowerUps";
import BattleSprite from "../Components/BattleSprite";

function isSupportSpecial(character) {
  const specialType =
    character.specialtype || character.specialType;

  return specialType === "Shield" ||
    specialType === "Massheal" ||
    specialType === "MassHeal";
}

function randomCharacter(characters) {
  const available = characters.filter(
    ({ health }) => health > 0
  );

  return available[
    Math.floor(Math.random() * available.length)
  ];
}

function Battle({
  selectedTeam,
  difficulty,
  onAchievementUpdate,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const storyCard = location.state?.storyCard;
  const battleSettings = useMemo(
    () =>
      getBattleSettings(storyCard, difficulty),
    [storyCard, difficulty]
  );
  const activeEnemyPowerUps = useMemo(
    () =>
      getActivePowerUps(
        battleSettings.enemyPowerUps,
        battleSettings.maxPowerUps
      ),
    [
      battleSettings.enemyPowerUps,
      battleSettings.maxPowerUps,
    ]
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [battle, setBattle] = useState(null);
  const [battleLog, setBattleLog] = useState([]);
  const [latestMove, setLatestMove] = useState(
    "Choose a character and move."
  );
  const [selectedPlayerId, setSelectedPlayerId] =
    useState(null);
  const [selectedMove, setSelectedMove] = useState(null);
  const [selectedTargetId, setSelectedTargetId] =
    useState(null);
  const [selectedTeammateId, setSelectedTeammateId] =
    useState(null);
  const [teamupActive, setTeamupActive] = useState(false);
  const [moveEffects, setMoveEffects] = useState({});

  useEffect(() => {
    let isActive = true;

    fetchCharacters()
      .then((characterData) => {
        if (!isActive) {
          return;
        }

        const playerTeam = selectedTeam
          .map((id) =>
            characterData.find(
              (character) => character.id === id
            )
          )
          .filter(Boolean)
          .map((character, index) => ({
            ...character,
            instanceId: `player-${character.id}-${index}`,
            baseDefense: character.defense,
            specialUsed: false,
          }));
        const enemyTeam = (
          storyCard
            ? selectStoryEnemyTeam(
                characterData,
                selectedTeam,
                battleSettings.enemyTypes
              )
            : selectRandomEnemyTeam(
                characterData,
                selectedTeam
              )
        ).map((character, index) => ({
          ...character,
          instanceId: `enemy-${character.id}-${index}`,
          baseDefense: character.defense,
          specialUsed: false,
        }));

        const requiredEnemyCount = storyCard
          ? battleSettings.enemyTypes.length
          : 4;

        if (
          playerTeam.length < 1 ||
          playerTeam.length > 4 ||
          enemyTeam.length !== requiredEnemyCount
        ) {
          setError(
            "Choose 1 to 4 player characters and a valid enemy team."
          );
          return;
        }

        setBattle({
          playerTeam,
          enemyTeam,
          turn: 1,
        });
        setSelectedPlayerId(playerTeam[0].instanceId);
      })
      .catch((requestError) => {
        if (isActive) {
          setError(requestError.message);
        }
      })
      .finally(() => {
        if (isActive) {
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [
    selectedTeam,
    storyCard,
    battleSettings.enemyTypes,
  ]);

  function chooseEnemyMove(enemy) {
    const player = randomCharacter(battle.playerTeam);
    const teams = [[player], [enemy]];
    let move;
    let powerUpId;

    if (teamupActive) {
      const choice = teamupBattleAI(
        battle.playerTeam,
        battle.enemyTeam,
        enemy,
        activeEnemyPowerUps
      );

      return choice;
    }

    if (battleSettings.difficulty === "easy") {
      const choice =
        easyBattleAI(...teams, activeEnemyPowerUps);
      move = choice.enemyMove;
      powerUpId = choice.powerUpId;
    } else if (battleSettings.difficulty === "hard") {
      const choice =
        hardBattleAI(...teams, activeEnemyPowerUps);
      move = choice.enemyMove;
      powerUpId = choice.powerUpId;
    } else if (
      battleSettings.difficulty === "extreme"
    ) {
      const choice =
        extremeBattleAI(...teams, activeEnemyPowerUps);
      move = choice.enemyMove;
      powerUpId = choice.powerUpId;
    } else {
      const choice =
        normalBattleAI(...teams, activeEnemyPowerUps);
      move = choice.enemyMove;
      powerUpId = choice.powerUpId;
    }

    if (move === "Special" && enemy.specialUsed) {
      return {
        enemyMove:
          Math.random() > 0.5
            ? "Attack"
            : "Defend",
        teammateId: null,
        powerUpId,
      };
    }

    return {
      enemyMove: move,
      teammateId: null,
      powerUpId,
    };
  }

  function getTargetCandidates(actor, move) {
    if (move === "Defend") {
      return [actor];
    }

    if (
      move === "Special" &&
      isSupportSpecial(actor)
    ) {
      return battle.playerTeam.filter(
        ({ health }) => health > 0
      );
    }

    return battle.enemyTeam.filter(
      ({ health }) => health > 0
    );
  }

  function selectPlayer(characterId) {
    const playerActor = battle.playerTeam.find(
      (character) =>
        (character.instanceId ||
          character.id) === selectedPlayerId
    );

    if (
      teamupActive &&
      selectedPlayerId &&
      selectedTeammateId === null &&
      characterId !== selectedPlayerId
    ) {
      setSelectedTeammateId(characterId);
      setSelectedMove(null);
      setSelectedTargetId(null);
      return;
    }

    if (
      selectedMove === "Special" &&
      playerActor &&
      isSupportSpecial(playerActor)
    ) {
      setSelectedTargetId(characterId);
      return;
    }

    setSelectedPlayerId(characterId);
    setSelectedTeammateId(null);
    setSelectedMove(null);
    setSelectedTargetId(null);
  }

  function selectMove(move) {
    setSelectedMove(move);
    setSelectedTargetId(
      move === "Defend" ? selectedPlayerId : null
    );
  }

  function updateTeam(team, update) {
    return team.map((character) => {
      if (
        (update.instanceId &&
          character.instanceId ===
            update.instanceId) ||
        (!update.instanceId &&
          (character.instanceId ||
            character.id) ===
            (update.instanceId ||
              update.id))
      ) {
        return {
          ...character,
          health: Math.max(0, update.health),
          defense: update.defense,
        };
      }

      return character;
    });
  }

  function resetTemporaryDefense(team) {
    return team.map((character) => ({
      ...character,
      defense: character.baseDefense,
    }));
  }

  function getCharacterKey(character) {
    return character.instanceId || character.id;
  }

  function markMoveEffects(
    effects,
    characters,
    effect
  ) {
    const updatedEffects = { ...effects };

    characters.forEach((character) => {
      updatedEffects[getCharacterKey(character)] =
        effect;
    });

    return updatedEffects;
  }

  function getMoveEffect(actor, move) {
    if (move === "Defend") {
      return "shielded";
    }

    if (move === "Attack") {
      return "attacked";
    }

    const specialType =
      actor.specialtype || actor.specialType;

    if (
      specialType === "Massheal" ||
      specialType === "MassHeal"
    ) {
      return "healed";
    }

    if (specialType === "Shield") {
      return "shielded";
    }

    return "attacked";
  }

  function handleMove() {
    if (
      !battle ||
      !selectedPlayerId ||
      !selectedMove ||
      !selectedTargetId
    ) {
      return;
    }

    const playerActor = battle.playerTeam.find(
      (character) =>
        (character.instanceId ||
          character.id) === selectedPlayerId
    );
    const playerTeammate =
      teamupActive && selectedTeammateId
        ? battle.playerTeam.find(
            (character) =>
              (character.instanceId ||
                character.id) ===
              selectedTeammateId
          )
        : null;
    const playerTarget =
      selectedMove === "Defend" ||
      (
        selectedMove === "Special" &&
        isSupportSpecial(playerActor)
      )
        ? battle.playerTeam.find(
            (character) =>
              (character.instanceId ||
                character.id) ===
              selectedTargetId
          )
        : battle.enemyTeam.find(
            (character) =>
              (character.instanceId ||
                character.id) ===
              selectedTargetId
          );
    const enemyActor = randomCharacter(
      battle.enemyTeam
    );
    const enemyChoice =
      chooseEnemyMove(enemyActor);
    const enemyMove = enemyChoice.enemyMove;
    const enemyTeammate =
      teamupActive && enemyChoice.teammateId
        ? battle.enemyTeam.find(
            (character) =>
              (character.instanceId ||
                character.id) ===
              enemyChoice.teammateId
          )
        : null;
    const enemyTarget =
      enemyMove === "Defend"
        ? enemyActor
        : enemyMove === "Special" &&
            isSupportSpecial(enemyActor)
          ? randomCharacter(battle.enemyTeam)
          : randomCharacter(battle.playerTeam);

    if (!playerTarget || !enemyTarget) {
      return;
    }

    const result = gameBattleEngine(
      battle.turn,
      playerActor,
      selectedMove,
      playerTarget,
      enemyActor,
      enemyMove,
      enemyTarget,
      teamupActive,
      playerTeammate,
      enemyTeammate,
      battle.enemyTeam,
      battle.playerTeam
    );

    let nextPlayerTeam = updateTeam(
      battle.playerTeam,
      result.playerActor
    );
    nextPlayerTeam = updateTeam(
      nextPlayerTeam,
      result.playerTarget
    );
    nextPlayerTeam = updateTeam(
      nextPlayerTeam,
      result.enemyTarget
    );
    if (result.playerTeammate) {
      nextPlayerTeam = updateTeam(
        nextPlayerTeam,
        result.playerTeammate
      );
    }

    let nextEnemyTeam = updateTeam(
      battle.enemyTeam,
      result.playerTarget
    );
    nextEnemyTeam = updateTeam(
      nextEnemyTeam,
      result.enemyActor
    );
    if (result.playerTargetTeam) {
      nextEnemyTeam = nextEnemyTeam.map(
        (character) => {
          const update =
            result.playerTargetTeam.find(
              (target) =>
                (target.instanceId ||
                  target.id) ===
                (character.instanceId ||
                  character.id)
            );

          return update
            ? {
                ...character,
                health: Math.max(0, update.health),
                defense: update.defense,
              }
            : character;
        }
      );
    }
    if (result.enemyTeammate) {
      nextEnemyTeam = updateTeam(
        nextEnemyTeam,
        result.enemyTeammate
      );
    }
    if (result.enemyTargetTeam) {
      nextPlayerTeam = nextPlayerTeam.map(
        (character) => {
          const update =
            result.enemyTargetTeam.find(
              (target) =>
                (target.instanceId ||
                  target.id) ===
                (character.instanceId ||
                  character.id)
            );

          return update
            ? {
                ...character,
                health: Math.max(0, update.health),
                defense: update.defense,
              }
            : character;
        }
      );
    }

    if (selectedMove === "Special") {
      nextPlayerTeam = nextPlayerTeam.map(
        (character) =>
          getCharacterKey(character) ===
          getCharacterKey(playerActor)
            ? { ...character, specialUsed: true }
            : character
      );

      if (playerTeammate) {
        nextPlayerTeam = nextPlayerTeam.map(
          (character) =>
            getCharacterKey(character) ===
            getCharacterKey(playerTeammate)
              ? { ...character, specialUsed: true }
              : character
        );
      }
    }

    if (enemyMove === "Special") {
      nextEnemyTeam = nextEnemyTeam.map(
        (character) =>
          getCharacterKey(character) ===
          getCharacterKey(enemyActor)
            ? { ...character, specialUsed: true }
            : character
      );

      if (enemyTeammate) {
        nextEnemyTeam = nextEnemyTeam.map(
          (character) =>
            getCharacterKey(character) ===
            getCharacterKey(enemyTeammate)
              ? { ...character, specialUsed: true }
              : character
        );
      }
    }

    const playerLost = nextPlayerTeam.every(
      ({ health }) => health <= 0
    );
    const enemyLost = nextEnemyTeam.every(
      ({ health }) => health <= 0
    );

    const activateTeamup =
      !teamupActive &&
      battle.turn >=
        battleSettings.teamupTurnThreshold;
    const teamupMessage =
      "YOU ARE EVENLY MATCHED! TEAMMATE MODE ACTIVATED";

    setBattleLog((currentLog) => [
      ...currentLog,
      `Turn ${battle.turn}: ${result.playerLog}`,
      `Turn ${battle.turn}: ${result.enemyLog}`,
      ...(activateTeamup
        ? [teamupMessage]
        : []),
    ]);
    setLatestMove(
      `${result.playerLog} ${result.enemyLog}`
    );

    let nextMoveEffects = {};
    const playerEffect =
      getMoveEffect(playerActor, selectedMove);
    const enemyEffect =
      getMoveEffect(enemyActor, enemyMove);

    if (
      selectedMove === "Special" &&
      (playerActor.specialtype ||
        playerActor.specialType) ===
        "DamageEffect"
    ) {
      nextMoveEffects = markMoveEffects(
        nextMoveEffects,
        battle.enemyTeam,
        "attacked"
      );
    } else {
      nextMoveEffects = markMoveEffects(
        nextMoveEffects,
        [playerTarget],
        playerEffect
      );
    }

    if (
      enemyMove === "Special" &&
      (enemyActor.specialtype ||
        enemyActor.specialType) ===
        "DamageEffect"
    ) {
      nextMoveEffects = markMoveEffects(
        nextMoveEffects,
        battle.playerTeam,
        "attacked"
      );
    } else {
      nextMoveEffects = markMoveEffects(
        nextMoveEffects,
        [enemyTarget],
        enemyEffect
      );
    }

    setMoveEffects(nextMoveEffects);

    if (selectedMove === "Attack") {
      void onAchievementUpdate("attack", 1).catch(
        (requestError) => setError(requestError.message)
      );
    } else if (selectedMove === "Defend") {
      void onAchievementUpdate("defend", 1).catch(
        (requestError) => setError(requestError.message)
      );
    } else if (selectedMove === "Special") {
      void onAchievementUpdate("special", 1).catch(
        (requestError) => setError(requestError.message)
      );
    }

    if (activateTeamup) {
      setTeamupActive(true);
      window.alert(teamupMessage);
    }

    if (playerLost || enemyLost) {
      if (enemyLost) {
        void onAchievementUpdate("defeat", 1).catch(
          (requestError) =>
            setError(requestError.message)
        );
      }

      navigate("/battle-results", {
        state: {
          winner: enemyLost ? "player" : "enemy",
          playerName: playerActor.name,
          enemyName: enemyActor.name,
          storyCard:
            enemyLost ? storyCard : null,
        },
      });
      return;
    }

    setBattle({
      playerTeam: resetTemporaryDefense(nextPlayerTeam),
      enemyTeam: resetTemporaryDefense(nextEnemyTeam),
      turn: battle.turn + 1,
    });
    setSelectedPlayerId(
      nextPlayerTeam.find(
        ({ health }) => health > 0
      )?.instanceId ?? null
    );
    setSelectedMove(null);
    setSelectedTargetId(null);
    setSelectedTeammateId(null);
  }

  if (loading) {
    return <main className="page-panel">Loading battle...</main>;
  }

  if (error) {
    return <main className="page-panel" role="alert">{error}</main>;
  }

  if (
    selectedTeam.length < 1 ||
    selectedTeam.length > 4
  ) {
    return (
      <main className="page-panel">
        <h1>Battle</h1>
        <p>Select 1 to 4 characters first.</p>
        <Link to="/team-builder">Team Builder</Link>
      </main>
    );
  }

  if (!battle) {
    return <main className="page-panel">Preparing battle...</main>;
  }

  const playerActor = battle.playerTeam.find(
    (character) =>
      (character.instanceId ||
        character.id) === selectedPlayerId
  );
  const playerTeammate =
    teamupActive && selectedTeammateId
      ? battle.playerTeam.find(
          (character) =>
            (character.instanceId ||
              character.id) ===
            selectedTeammateId
        )
      : null;
  const specialTypesMatch =
    selectedMove === "Special" &&
    playerTeammate &&
    (playerActor.specialtype ||
      playerActor.specialType) ===
      (playerTeammate.specialtype ||
        playerTeammate.specialType);
  const targetCandidates =
    playerActor && selectedMove
      ? getTargetCandidates(playerActor, selectedMove)
      : [];

  return (
    <main className="page-panel">
      <h1>Battle — Turn {battle.turn}</h1>

      <div
        className="battle-latest-move"
        aria-live="polite"
      >
        {latestMove}
      </div>

      {teamupActive && (
        <p role="alert">
          TEAMUP MODE — select an acting character
          and a teammate.
        </p>
      )}

      <section>
        <h2>Your Characters</h2>
        <div className="character-list">
          {battle.playerTeam.map((character) => (
            <BattleSprite
              key={character.instanceId ||
                character.id}
              character={character}
              selected={
                selectedPlayerId ===
                  (character.instanceId ||
                    character.id) ||
                selectedTeammateId ===
                  (character.instanceId ||
                    character.id) ||
                selectedTargetId ===
                (character.instanceId ||
                  character.id)
              }
              disabled={character.health <= 0}
              defeated={character.health <= 0}
              ariaLabel={`Use ${character.name}`}
              effect={
                moveEffects[
                  character.instanceId ||
                    character.id
                ]
              }
              onClick={() =>
                selectPlayer(
                  character.instanceId ||
                    character.id
                )
              }
            />
          ))}
        </div>
      </section>

      <section>
        <h2>Enemies</h2>
        <div className="character-list">
          {battle.enemyTeam.map((character) => (
            <BattleSprite
              key={character.instanceId ||
                character.id}
              character={character}
              selected={
                selectedTargetId ===
                (character.instanceId ||
                  character.id)
              }
              disabled={
                character.health <= 0 ||
                !targetCandidates.some(
                  (target) =>
                    (target.instanceId ||
                      target.id) ===
                    (character.instanceId ||
                      character.id)
                )
              }
              defeated={character.health <= 0}
              effect={
                moveEffects[
                  character.instanceId ||
                    character.id
                ]
              }
              ariaLabel={`Target ${character.name}`}
              onClick={() =>
                setSelectedTargetId(
                  character.instanceId ||
                    character.id
                )
              }
            />
          ))}
        </div>
      </section>

      {playerActor && (
        <section>
          <h2>Move</h2>
          <div className="mode-grid">
            {["Attack", "Defend", "Special"].map((move) => (
              <button
                key={move}
                type="button"
                className={
                  selectedMove === move ? "selected" : ""
                }
                disabled={
                  move === "Special" &&
                  playerActor.specialUsed
                }
                onClick={() => selectMove(move)}
              >
                {move === "Special" &&
                playerActor.specialUsed
                  ? "Special Used"
                  : move === "Special"
                    ? `Use Special (Power: ${playerActor.specialEffect})`
                    : move}
              </button>
            ))}
          </div>
        </section>
      )}

      {teamupActive &&
        selectedMove === "Special" &&
        playerTeammate &&
        !specialTypesMatch && (
          <p role="alert">
            Special types must match for TEAMUP.
          </p>
        )}

      <button
        type="button"
        disabled={
          !selectedPlayerId ||
          !selectedMove ||
          (
            teamupActive &&
            selectedMove === "Special" &&
            selectedTeammateId &&
            !specialTypesMatch
          ) ||
          (selectedMove !== "Defend" &&
            !selectedTargetId)
        }
        onClick={handleMove}
      >
        Use Move
      </button>

      <details className="battle-history">
        <summary>Battle History</summary>
        <div aria-live="polite">
          {battleLog.map((entry, index) => (
            <p key={`${entry}-${index}`}>{entry}</p>
          ))}
        </div>
      </details>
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

export default Battle;
