//powerup cards enhance the abilities of characters in the game. Each card has a unique effect that can be applied to a character during gameplay. Some are limited to character types, some to individual characters, and some to all characters. The following is a list of power-up cards available in the game:

const powerUpCards = [
    {
        id: 1,
        name: "Speed Boost",
        description: "Increases the power of a Blitz type character's attacks by 20% for the next 3 turns.",
        effect: {
            type: "Blitz",
            image: "Speed",
            attackEnhancement: 1.2,
            defenseEnhancement: 1.0,
            SpecialEnhancement: 1.0,
            duration: 3
        }
    },
    {
        id: 2,
        name: "Defense Shield",
        description: "Reduces the damage taken by a character by 30% for the next 2 turns.",
        effect: {
            type: "All",
            image: "Defense",
            attackEnhancement: 1.0,
            defenseEnhancement: 0.7,
            SpecialEnhancement: 1.0,
            duration: 2
        }
    },
    {
        id: 3,
        name: "Special Amplifier",
        description: "Increases the power of a character's special ability by 50% for the next turn.",
        effect: {
            type: "All",
            image: "Special",
            attackEnhancement: 1.0,
            defenseEnhancement: 1.0,
            SpecialEnhancement: 1.5,
            duration: 1
        }
    },
    {
        id: 4,
        name: "Flames of Disaster",
        description: "Inccreases the power of Knuckles' attacks by 50% for the next 3 turns.",
        effect: {
            type: "Knuckles",
            image: "Knuckles",
            attackEnhancement: 1.5,
            defenseEnhancement: 1.0,
            SpecialEnhancement: 1.0,
            duration: 3
        }
    },
    {
        id: 5,
        name: "AmyBoost Speed",
        description: "Increases the power of Amy's attacks by 50% for the next 3 turns.",
        effect: {
            type: "Amy",
            image: "Amy",
            attackEnhancement: 1.5,
            defenseEnhancement: 1.0,
            SpecialEnhancement: 1.0,
            duration: 3
        },
    },
    {
        id: 6,
        name: "Shield",
        description: "Increases the power of a character's defense by 50% for the next 3 turns.",
        effect: {
            type: "All",
            image: "Shield",
            attackEnhancement: 1.0,
            defenseEnhancement: 1.5,
            SpecialEnhancement: 1.0,
            duration: 3
        }
    }
];

module.exports = powerUpCards;