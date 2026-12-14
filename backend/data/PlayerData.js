import achievementRewards from "./AchievementRewards.js";

const PlayerData = [];

export function createAchievementAmounts() {
    return Object.fromEntries(
        achievementRewards.map(({ achievementType }) => [
            achievementType,
            0,
        ])
    );
}

export function createPlayerData({
    id,
    username,
    password,
}) {
    return {
        id,
        username,
        password,
        unlockedCharacters: [4, 5],
        readyToCollectCharacters: [],
        unlockedAchievements: [],
        achievementAmounts: createAchievementAmounts(),
        rings: 0,
        powerups: [],
        storyProgress: 0,
        TimeAttackBestTimes: {
            Easy: null,
            Normal: null,
            Hard: null,
        },
    };
}

export default PlayerData;