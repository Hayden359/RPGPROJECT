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
                    GameSetting: "forest",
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
                    RewardId: 100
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
                    GameSetting: "forest",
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
                    RewardId: 1
                }
            },
            {
                id: 3,
                title: "Mechanical Mayhem",
                description: "Sonic and Knuckles encounter a squad of Eggman's robots. They'll need to work together to clear the machines out before they can continue their search.",
                subData: {
                    cutscene: true,
                    game: true,
                    cutsceneId: 3, 
                    gameId: 3,
                    GameSetting: "forest",
                    characterAvailability: ["Sonic", "Knuckles"],
                    gameType: "Battle",
                    GameDifficulty: "Normal",
                    GameObjective: "Defeat the attacking robots.",
                    GameEnemyTypes: ["Robot", "Robot", "Robot", "Robot", "Robot"],
                    MovesTeamMode: 5,
                    SpecialCards: [],
                    EnemySpecialCards: []
                },
                reward: {
                    type: "Rings",
                    RewardId: 150
                }
            },
            {
                id: 4,
                title: "A New Ally",
                description: "After defeating the robots, Sonic and Knuckles encounter Sally Acorn. With a new ally joining their team, they prepare to face the dangers ahead.",
                subData: {
                    cutscene: true,
                    game: true,
                    cutsceneId: 4,
                    gameId: 4,
                    GameSetting: "forest",
                    characterAvailability: ["Sonic", "Knuckles"],
                    gameType: "Battle",
                    GameDifficulty: "Normal",
                    GameObjective: "Defeat the remaining robots.",
                    GameEnemyTypes: ["Robot", "Robot", "Robot"],
                    MovesTeamMode: 5,
                    SpecialCards: [2],
                    EnemySpecialCards: []
                },
                reward: {
                    type: "character",
                    RewardId: 20 // Sally Acorn
                }
            },
            {
                id: 5,
                title: "The Chaos Threat",
                description: "Sally joins Sonic and Knuckles as they face Chaos, a powerful creature whose strength threatens everyone in their path.",
                subData: {
                    cutscene: true,
                    game: true,
                    cutsceneId: 5,
                    gameId: 5,
                    GameSetting: "forest",
                    characterAvailability: ["Sonic", "Knuckles", "Sally Acorn"],
                    gameType: "Battle",
                    GameDifficulty: "Hard",
                    GameObjective: "Defeat Chaos.",
                    GameEnemyTypes: ["Chaos"],
                    MovesTeamMode: 5,
                    SpecialCards: [],
                    EnemySpecialCards: []
                },
                reward: {
                    type: "Rings",
                    RewardId: 200
                }
            },
            {
                id: 6,
                title: "Phantom Army",
                description: "A mysterious army of Infinite clones appears. Sonic, Knuckles, and Sally must overcome the overwhelming numbers and put an end to the threat.",
                subData: {
                    cutscene: true,
                    game: true,
                    cutsceneId: 6,
                    gameId: 6,
                    GameSetting: "forest",
                    characterAvailability: ["Sonic", "Knuckles", "Sally Acorn"],
                    gameType: "Battle",
                    GameDifficulty: "Hard",
                    GameObjective: "Defeat the Infinite clones.",
                    GameEnemyTypes: ["Infinite", "Infinite", "Infinite", "Infinite"],
                    MovesTeamMode: 5,
                    SpecialCards: [],
                    EnemySpecialCards: [3]
                },
                reward: {
                    type: "Rings",
                    RewardId: 300
                }
            }
        ]
    }
];

export default StoryCards;