const PowerUpCards = [
  {
    id: 1,
    name: "Speed Boost",
    description:
      "Increases a Blitz character's attack by 20% for 3 turns.",
    effect: {
      type: "Blitz",
      attackEnhancement: 1.2,
      defenseEnhancement: 1,
      specialEnhancement: 1,
      duration: 3,
    },
  },
  {
    id: 2,
    name: "Defense Shield",
    description:
      "Reduces damage taken by 30% for 2 turns.",
    effect: {
      type: "All",
      attackEnhancement: 1,
      defenseEnhancement: 0.7,
      specialEnhancement: 1,
      duration: 2,
    },
  },
  {
    id: 3,
    name: "Special Amplifier",
    description:
      "Increases special power by 50% for 1 turn.",
    effect: {
      type: "All",
      attackEnhancement: 1,
      defenseEnhancement: 1,
      specialEnhancement: 1.5,
      duration: 1,
    },
  },
  {
    id: 4,
    name: "Flames of Disaster",
    description:
      "Increases Knuckles' attack by 50% for 3 turns.",
    effect: {
      type: "Knuckles",
      attackEnhancement: 1.5,
      defenseEnhancement: 1,
      specialEnhancement: 1,
      duration: 3,
    },
  },
  {
    id: 5,
    name: "AmyBoost Speed",
    description:
      "Increases Amy's attack by 50% for 3 turns.",
    effect: {
      type: "Amy",
      attackEnhancement: 1.5,
      defenseEnhancement: 1,
      specialEnhancement: 1,
      duration: 3,
    },
  },
  {
    id: 6,
    name: "Shield",
    description:
      "Increases defense by 50% for 3 turns.",
    effect: {
      type: "All",
      attackEnhancement: 1,
      defenseEnhancement: 1.5,
      specialEnhancement: 1,
      duration: 3,
    },
  },
];

export default PowerUpCards;
