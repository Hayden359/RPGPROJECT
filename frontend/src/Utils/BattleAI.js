import {
  getEligiblePowerUps,
} from "./BattlePowerUps.js";

const moves = ["Attack", "Defend", "Special"];

function randomMove() {
  return moves[Math.floor(Math.random() * moves.length)];
}

function chooseEnemyPowerUp(enemy, powerUps) {
  return getEligiblePowerUps(
    powerUps,
    enemy
  )[0]?.id ?? null;
}

function easyBattleAI(
  playerTeam,
  enemyTeam,
  powerUps = []
) {
  void playerTeam;

  return {
    enemyMove: randomMove(),
    powerUpId: chooseEnemyPowerUp(
      enemyTeam[0],
      powerUps
    ),
  };
}

function normalBattleAI(
  playerTeam,
  enemyTeam,
  powerUps = []
) {
  // More advanced AI logic for normal difficulty
  const playerCharacter = playerTeam[0];

  return {
    enemyMove:
      playerCharacter.health < 20 ? "Attack" : randomMove(),
    powerUpId: chooseEnemyPowerUp(
      enemyTeam[0],
      powerUps
    ),
  };
}

function hardBattleAI(
  playerTeam,
  enemyTeam,
  powerUps = []
) {
  // Advanced AI logic for hard difficulty
  const playerCharacter = playerTeam[0];
  const enemyCharacter = enemyTeam[0];

  let enemyMove = randomMove();

  if (playerCharacter.health < 20) {
    enemyMove = "Attack";
  } else if (
    playerCharacter.defense < 10 &&
    enemyCharacter.defense > 10
  ) {
    enemyMove = "Special";
  }

  return {
    enemyMove,
    powerUpId: chooseEnemyPowerUp(
      enemyCharacter,
      powerUps
    ),
  };
}

function extremeBattleAI(
  playerTeam,
  enemyTeam,
  powerUps = []
) {
  void playerTeam;

  return {
    enemyMove: randomMove(),
    powerUpId: chooseEnemyPowerUp(
      enemyTeam[0],
      powerUps
    ),
  };
}

function teamupBattleAI(
  playerTeam,
  enemyTeam,
  enemyActor,
  powerUps = []
) {
  const availableEnemies = enemyTeam.filter(
    ({ id, health }) =>
      id !== enemyActor.id && health > 0
  );
  const actorType =
    enemyActor.specialtype || enemyActor.specialType;
  const matchingPartner = availableEnemies.find(
    (character) =>
      !character.specialUsed &&
      (character.specialtype ||
        character.specialType) === actorType
  );

  const powerUpId = chooseEnemyPowerUp(
    enemyActor,
    powerUps
  );

  if (matchingPartner && !enemyActor.specialUsed) {
    return {
      enemyMove: "Special",
      teammateId:
        matchingPartner.instanceId ||
        matchingPartner.id,
      powerUpId,
    };
  }

  const attackPartner = [...availableEnemies].sort(
    (first, second) =>
      second.attack - first.attack
  )[0];

  return {
    enemyMove: "Attack",
    teammateId:
      attackPartner?.instanceId ||
      attackPartner?.id ||
      null,
    powerUpId,
  };
}

export {
  easyBattleAI,
  normalBattleAI,
  hardBattleAI,
  extremeBattleAI,
  teamupBattleAI,
};