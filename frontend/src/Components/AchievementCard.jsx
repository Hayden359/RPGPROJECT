import achievementCompletedIcon from "../Assets/Icons/AchievementCompletedIcon.webp";
import healthIcon from "../Assets/Icons/HealthIcon.webp";
import sonicBlitzCoverIcon from "../Assets/Icons/SonicBlitzCoverIcon.webp";

function getRewardIcon(rewardType) {
  if (rewardType === "Rings") {
    return sonicBlitzCoverIcon;
  }

  if (rewardType === "powerup") {
    return healthIcon;
  }

  return sonicBlitzCoverIcon;
}

function AchievementCard({
  achievement,
  unlocked,
  progress,
}) {
  const rewardIcon = getRewardIcon(
    achievement.rewardType
  );
  const progressText =
    `${progress}/${achievement.amountToUnlock}`;

  return (
    <article
      className={`achievement-card ${
        unlocked ? "unlocked" : ""
      }`}
    >
      <div className="achievement-card-img">
        <div className="achievement-card-save">
          <img
            src={
              unlocked
                ? achievementCompletedIcon
                : healthIcon
            }
            alt={
              unlocked
                ? "Achievement unlocked"
                : "Achievement locked"
            }
          />
        </div>
      </div>

      <div className="achievement-card-text">
        <h2>{achievement.name}</h2>
        <p>{achievement.description}</p>
        <p>
          Progress: {progressText}
          {" · "}
          {unlocked ? "Unlocked" : "Locked"}
        </p>

        <div className="achievement-card-icon-box">
          <img
            src={rewardIcon}
            alt=""
            aria-hidden="true"
          />
          <span>
            {achievement.rewardType}:{" "}
            {achievement.reward}
          </span>
        </div>
      </div>
    </article>
  );
}

export default AchievementCard;
