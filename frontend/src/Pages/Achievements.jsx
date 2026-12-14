import { useEffect, useState } from "react";
import { fetchAchievements } from "../api";
import AchievementCard from "../Components/AchievementCard";

function Achievements({ playerData }) {
  const [achievements, setAchievements] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    fetchAchievements()
      .then((achievementData) => {
        if (isActive) {
          setAchievements(achievementData);
        }
      })
      .catch((requestError) => {
        if (isActive) {
          setError(requestError.message);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const unlockedIds = new Set(
    playerData?.unlockedAchievements ?? []
  );
  const achievementAmounts =
    playerData?.achievementAmounts ?? {};

  return (
    <main className="page-panel">
      <h1>Achievements</h1>

      {error && <p role="alert">{error}</p>}

      <div className="achievement-list">
        {achievements.map((achievement) => (
          <AchievementCard
            key={achievement.id}
            achievement={achievement}
            unlocked={unlockedIds.has(achievement.id)}
            progress={
              achievementAmounts[
                achievement.achievementType
              ] ?? 0
            }
          />
        ))}
      </div>
    </main>
  );
}

export default Achievements;
