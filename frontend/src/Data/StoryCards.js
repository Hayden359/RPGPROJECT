const StoryCards = [
    // each set of story cards is seperated by chapter, and each chapter has a set of story cards that are unlocked as the player progresses through the story. Each story card has a title, description, sub data that contains cutscene, game, and character availability data, and a reward that is given to the player upon unlocking the story card. The reward can be a character, powerup, and/or rings. The story cards are unlocked based on the player's progress through the story, and the player can view the story cards they have unlocked in the story card page.
    {
        chapter: 1,
        storyCards: [
            {
                id: 1,
                title: "The Beginning",
                description: "Sonic and his friends are on a mission to stop Dr. Eggman from taking over the world.",
                subData: {
                    cutscene: true,
                    game: true,
                    cutsceneId: 1,
                    gameId: 1,
                    characterAvailability: ["Sonic", "Tails"],
                    gameType: "Battle",
                    GameDifficulty: "Easy",
                    GameObjective: "Defeat Dr. Eggman's EggPawns.",
                    GameEnemyTypes: ["Robot", "Robot", "Robot"],
                    MovesTeamMode: 5,
                    SpecialCards: [],
                    EnemySpecialCards: []
                },
                reward: {
                    type: "Rings",
                    RewardId: 100 // Tails
                }
            },
            {
                id: 2,
                title: "The Chase",
                description: "Sonic and his friends are in hot pursuit of Dr. Eggman, who has stolen a powerful Chaos Emerald.",
                subData: {
                    cutscene: true,
                    game: true,
                    cutsceneId: 2,
                    gameId: 2,
                    characterAvailability: ["Sonic", "Tails", "Knuckles"],
                    gameType: "Battle",
                    GameDifficulty: "Normal",
                    GameObjective: "Defeat Dr. Eggman's EggRobos.",
                    GameEnemyTypes: ["Eggman", "Robot"],
                    MovesTeamMode: 5,
                    SpecialCards: [],
                    EnemySpecialCards: []
                },
                reward: {
                    type: "character",
                    RewardId: 1 // Shadow
                }
            }
        ]
    }
];

export default StoryCards;