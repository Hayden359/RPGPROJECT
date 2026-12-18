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
  {
    id: 3,
    card1: {
      characters: ["Sonic", "Knuckles"],
      dialogue: [
        "Sonic: Looks like Eggman's been busy building more robots.",
        "Knuckles: Figures. Can't that guy ever leave us alone?",
        "Sonic: Come on! Let's scrap these things and keep moving!",
      ],
      images: [
        "SonicIdle.png",
        "KnucklesIdle.png",
      ],
    },
    card2: {
      characters: ["Sonic", "Knuckles"],
      dialogue: [
        "Knuckles: That's the last of them!",
        "Sonic: Nice work! Let's get out of here.",
        "Knuckles: Hold on. Someone's over there!",
      ],
      images: [
        "SonicVictory.png",
        "KnucklesVictory.png",
      ],
    },
  },
  {
    id: 4,
    card1: {
      characters: ["Sally Acorn", "Sonic", "Knuckles"],
      dialogue: [
        "Sally Acorn: Hey! You two! Over here!",
        "Sonic: Sally? What are you doing here?",
        "Sally Acorn: I've been tracking Eggman's machines. There's something much worse going on.",
        "Knuckles: Worse than a whole army of robots?",
      ],
      images: [
        "SallyIdle.png",
        "SonicIdle.png",
        "KnucklesIdle.png",
      ],
    },
    card2: {
      characters: ["Sally Acorn", "Sonic", "Knuckles"],
      dialogue: [
        "Sally Acorn: Whatever it is, we're going to need to work together.",
        "Sonic: Sounds good to me! Welcome to the team!",
        "Knuckles: Just try to keep up!",
        "Sally Acorn: Don't worry. I can handle myself!",
      ],
      images: [
        "SallyVictory.png",
        "SonicVictory.png",
        "KnucklesVictory.png",
      ],
    },
  },
  {
    id: 5,
    card1: {
      characters: ["Sonic", "Knuckles", "Sally Acorn", "Chaos"],
      dialogue: [
        "Sally Acorn: I've seen this creature before. Its power is connected to the Chaos Emeralds.",
        "Sonic: Chaos? So that's what Eggman was really after!",
        "Knuckles: Whatever it is, it doesn't look friendly.",
        "Chaos: ...",
      ],
      images: [
        "SallyIdle.png",
        "SonicIdle.png",
        "KnucklesIdle.png",
        "ChaosIdle.png",
      ],
    },
    card2: {
      characters: ["Sonic", "Knuckles", "Sally Acorn", "Chaos"],
      dialogue: [
        "Sonic: We're not letting you hurt anyone!",
        "Knuckles: Get ready! This thing's going down!",
        "Sally Acorn: Stay focused, everyone!",
        "Chaos: GRAAAH!",
      ],
      images: [
        "SonicBattle.png",
        "KnucklesBattle.png",
        "SallyBattle.png",
        "ChaosBattle.png",
      ],
    },
  },
  {
    id: 6,
    card1: {
      characters: ["Sonic", "Knuckles", "Sally Acorn"],
      dialogue: [
        "Sally Acorn: Something's wrong. I'm detecting multiple energy signatures.",
        "Knuckles: Great. More trouble.",
        "Sonic: Wait... those things look just like Infinite!",
        "Infinite: Did you really think there was only one of me?",
      ],
      images: [
        "SallyIdle.png",
        "KnucklesIdle.png",
        "SonicShock.png",
        "InfiniteIdle.png",
      ],
    },
    card2: {
      characters: ["Sonic", "Knuckles", "Sally Acorn", "Infinite"],
      dialogue: [
        "Infinite: My illusions will overwhelm you!",
        "Sonic: We've beaten tougher odds than this!",
        "Knuckles: Then let's knock these copies out!",
        "Sally Acorn: Stay together! Don't let them surround us!",
      ],
      images: [
        "InfiniteBattle.png",
        "SonicBattle.png",
        "KnucklesBattle.png",
        "SallyBattle.png",
      ],
    },
  },
];

export default Cutscenes;