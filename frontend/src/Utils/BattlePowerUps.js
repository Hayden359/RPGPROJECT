import PowerUpCards from "../Data/PowerUpCards.js";

export function getPowerUpById(powerUpId) {
  return PowerUpCards.find(
    ({ id }) => id === powerUpId
  );
}

export function isPowerUpEligible(
  powerUp,
  character
) {
  const targetType =
    powerUp.effect.type;

  return (
    targetType === "All" ||
    targetType === character.name ||
    targetType ===
      (character.specialtype ||
        character.specialType)
  );
}

export function getEligiblePowerUps(
  powerUps,
  character
) {
  return powerUps
    .map(getPowerUpById)
    .filter(
      (powerUp) =>
        powerUp &&
        isPowerUpEligible(powerUp, character)
    );
}

export function getActivePowerUps(
  powerUps,
  maxPowerUps = 4
) {
  return powerUps.slice(0, maxPowerUps);
}

export function getPowerUpModifiers(
  powerUp,
  character
) {
  if (
    !powerUp ||
    !isPowerUpEligible(powerUp, character)
  ) {
    return null;
  }

  return {
    attack:
      powerUp.effect.attackEnhancement,
    defense:
      powerUp.effect.defenseEnhancement,
    special:
      powerUp.effect.specialEnhancement,
    duration:
      powerUp.effect.duration,
  };
}
