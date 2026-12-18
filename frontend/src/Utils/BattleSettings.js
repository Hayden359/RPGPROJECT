export const DEFAULT_BATTLE_SETTINGS = {
  setting: "forest",
  teamupTurnThreshold: 10,
  maxPowerUps: 4,
  powerUps: [],
  enemyPowerUps: [],
};

export function getBattleSettings(
  storyCard,
  fallbackDifficulty = "normal"
) {
  const storySettings = storyCard?.subData ?? {};

  return {
    setting:
      (
        storySettings.GameSetting ||
        DEFAULT_BATTLE_SETTINGS.setting
      ).toLowerCase(),
    difficulty:
      (
        storySettings.GameDifficulty ||
        fallbackDifficulty
      ).toLowerCase(),
    teamupTurnThreshold:
      storySettings.MovesTeamMode ??
      DEFAULT_BATTLE_SETTINGS.teamupTurnThreshold,
    maxPowerUps:
      storySettings.maxPowerUps ??
      DEFAULT_BATTLE_SETTINGS.maxPowerUps,
    powerUps:
      storySettings.SpecialCards ??
      DEFAULT_BATTLE_SETTINGS.powerUps,
    enemyPowerUps:
      storySettings.EnemySpecialCards ??
      DEFAULT_BATTLE_SETTINGS.enemyPowerUps,
    enemyTypes:
      storySettings.GameEnemyTypes ?? [],
  };
}
