import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function BattleResults({
  onStoryProgress,
  gameState,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state;
  const [error, setError] = useState("");
  const [rewardNotification, setRewardNotification] =
    useState("");
  const storyProgressUpdated = useRef(false);

  useEffect(() => {
    if (gameState === "story") {
      return undefined;
    }

    const timer = setTimeout(() => {
      navigate("/");
    }, 5000);

    return () => clearTimeout(timer);
  }, [gameState, navigate]);

  useEffect(() => {
    if (
      storyProgressUpdated.current ||
      result?.winner !== "player" ||
      !result?.storyCard
    ) {
      return;
    }

    storyProgressUpdated.current = true;
    void onStoryProgress(
      result.storyCard.id,
      result.storyCard.reward
    )
      .then((updatedPlayer) => {
        if (updatedPlayer.rewardGranted) {
          setRewardNotification(
            `Story reward: ${result.storyCard.reward.type} — ${result.storyCard.reward.RewardId}`
          );
        }
      })
      .catch((requestError) =>
        setError(requestError.message)
      );
  }, [onStoryProgress, result]);

  return (
    <main className="page-panel">
      <h1>Battle Results</h1>
      {result ? (
        <p>
          {result.winner === "player"
            ? `${result.playerName} wins!`
            : `${result.enemyName} wins!`}
        </p>
      ) : (
        <p>Battle complete.</p>
      )}
      {error && <p role="alert">{error}</p>}
      {rewardNotification && (
        <p role="status">{rewardNotification}</p>
      )}

      {gameState === "story" && result?.winner === "player" && (
        <button
          type="button"
          onClick={() => navigate("/story")}
        >
          Continue Story
        </button>
      )}
      <Link to="/">Back to Home</Link>
    </main>
  );
}

export default BattleResults;
