const Cutscenes = [
  {
    id: 1,
    card1: {
      characters: ["Sonic", "Tails"],
      dialogue: [
        "Sonic: We have to stop Dr. Eggman from taking over the world!",
        "Tails: Let's go, Sonic! We can do this!",
      ],
      images: ["TailsIdle.png", "SonicIdle.png"],
    },
    card2: {
      characters: ["Dr. Eggman"],
      dialogue: [
        "Dr. Eggman: You'll never stop me, Sonic!",
        "Sonic: We'll see about that, Eggman!",
      ],
      images: ["SonicBattle.png", "TailsIdle.png", "EggmanIdle.png"],
    },
  },
  {
    id: 2,
    card1: {
      characters: ["Sonic", "Tails", "Knuckles"],
      dialogue: [
        "Sonic: We have to catch up to Dr. Eggman!",
        "Tails: I'm right behind you, Sonic!",
        "Knuckles: I'll help you guys out!",
      ],
      images: [
        "SonicIdle.png",
        "TailsIdle.png",
        "KnucklesIdle.png",
      ],
    },
    card2: {
      characters: ["Dr. Eggman"],
      dialogue: [
        "Dr. Eggman: You'll never catch me!",
        "Sonic: We'll see about that, Eggman!",
      ],
      images: ["SonicBattle.png", "EggmanIdle.png"],
    },
  },
];

export default Cutscenes;
