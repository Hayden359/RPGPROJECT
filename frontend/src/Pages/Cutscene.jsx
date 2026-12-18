import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Cutscenes from "../Data/Cutscenes";

const spriteModules = import.meta.glob(
  "../Assets/Sprites/*.png",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function getSpritePath(fileName) {
  const entry = Object.entries(spriteModules).find(
    ([path]) =>
      path.toLowerCase().endsWith(
        `/${fileName.toLowerCase()}`
      )
  );

  return entry?.[1];
}

function Cutscene() {
  const location = useLocation();
  const navigate = useNavigate();
  const storyCard = location.state?.storyCard;
  const cutsceneId =
    storyCard?.subData?.cutsceneId;
  const cutscene = Cutscenes.find(
    ({ id }) => id === cutsceneId
  );
  const [cardIndex, setCardIndex] = useState(0);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  if (!cutscene) {
    return (
      <main className="page-panel">
        <h1>Cutscene unavailable</h1>
      </main>
    );
  }

  const cards = [cutscene.card1, cutscene.card2];
  const currentCard = cards[cardIndex];
  const dialogue =
    currentCard.dialogue || currentCard.Dialogue;
  const imageNames =
    currentCard.images || currentCard.Images || [];

  function continueCutscene() {
    if (dialogueIndex < dialogue.length - 1) {
      setDialogueIndex((current) => current + 1);
      return;
    }

    if (cardIndex < cards.length - 1) {
      setCardIndex((current) => current + 1);
      setDialogueIndex(0);
      return;
    }

    navigate("/battle", {
      state: { storyCard },
    });
  }

  return (
    <main className="page-panel cutscene-panel">
      <h1>{storyCard?.title || "Story Cutscene"}</h1>

      <div className="cutscene-characters">
        {imageNames.map((fileName) => {
          const spritePath = getSpritePath(fileName);

          return spritePath ? (
            <img
              key={fileName}
              src={spritePath}
              alt={fileName.replace(/Idle\.png$/, "")}
            />
          ) : null;
        })}
      </div>

      <p className="cutscene-dialogue">
        {dialogue[dialogueIndex]}
      </p>

      <button type="button" onClick={continueCutscene}>
        {cardIndex === cards.length - 1 &&
        dialogueIndex === dialogue.length - 1
          ? "Continue to Battle"
          : "Continue"}
      </button>
    </main>
  );

}

export default Cutscene;
