//lists required achievements and their rewards

const achievementRewards = [
    {
        id: 1,
        achievementType: "login",
        name: "Login",
        description: "Log in to the game",
        amountToUnlock: 1,
        rewardType: "character",
        //characterId: 1, Replace with the actual character ID for the reward
        reward: 3
    },
    {
        id: 2,
        achievementType: "defend",
        name: "Defender",
        description: "Successfully defend against an attack",
        amountToUnlock: 1,
        rewardType: "powerup",
        //powerupId: 1, Replace with the actual power-up ID for the reward
        reward: 1
    },
    {
        id: 3,
        achievementType: "attack",
        name: "Attacker",
        description: "Successfully attack an enemy",
        amountToUnlock: 1,
        rewardType: "Rings",
        reward: 150
    },
    {
        id: 4,
        achievementType: "special",
        name: "Specialist",
        description: "Successfully use a special move",
        amountToUnlock: 1,
        rewardType: "Rings",
        reward: 150
    },
    {
        id: 5,
        achievementType: "defeat",
        name: "Defeater",
        description: "Successfully defeat an enemy",
        amountToUnlock: 1,
        rewardType: "Rings",
        reward: 150
    },
    {
        id: 6,
        achievementType: "timeAttack",
        name: "Time Attack",
        description: "Complete a Time Attack challenge",
        //amount to unlock is based off of time attack best times, which will be implemented in the future. The basic "play time attack" achievement will be unlocked after you have a score for each difficulty level, which will be implemented in the future.
        amountToUnlock: 1,
        rewardType: "Rings",
        reward: 150
    },
    {
        id: 7,
        achievementType: "storyProgress",
        name: "Story Progress",
        description: "Reach a certain point in the story",
        amountToUnlock: 3,
        rewardType: "Rings",
        reward: 150
    },
    {
        id: 8,
        achievementType: "unlockCharacter",
        name: "Character Collector",
        description: "Unlock a new character",
        amountToUnlock: 1,
        rewardType: "Rings",
        reward: 150
    },
    {
        id: 9,
        achievementType: "teamBuilder",
        name: "Team Builder",
        description: "Create a team of characters",
        amountToUnlock: 1,
        rewardType: "Rings",
        reward: 150
    }
];

export default achievementRewards;