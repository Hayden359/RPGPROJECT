import forestBackdrop from "../Assets/Backgrounds/forestBackdrop.webp";
import forestBackground from "../Assets/Backgrounds/forestBackground.png";
import forestForeground from "../Assets/Backgrounds/forestForeground.png";
import forestMidground from "../Assets/Backgrounds/forestMidground.png";
import forestTerrain from "../Assets/Backgrounds/forestTerrain.png";
import "./BattleScene.css";

const ARENAS = {
  forest: {
    backdrop: forestBackdrop,
    background: forestBackground,
    midground: forestMidground,
    foreground: forestForeground,
    terrain: forestTerrain,
  },
};

function BattleScene({
  setting,
  focus,
  playerTeam,
  enemyTeam,
  renderPlayer,
  renderEnemy,
}) {
  const arena = ARENAS[setting] ?? ARENAS.forest;

  return (
    <div className={`battle-scene ${focus}`}>
      <img
        className="world-backdrop"
        src={arena.backdrop}
        alt=""
      />
      <div className="backdrop-overlay" />

      <div className="battle-stage">
        <div className="arena-side enemy-side">
          <img
            className="arena-layer background-layer"
            src={arena.background}
            alt=""
          />
          <img
            className="arena-layer midground-layer"
            src={arena.midground}
            alt=""
          />
          <div className="character-layer enemy-characters">
            {enemyTeam.map(renderEnemy)}
          </div>
          <img
            className="arena-layer foreground-layer"
            src={arena.foreground}
            alt=""
          />
        </div>

        <div
          className="battle-floor"
          style={{
            backgroundImage: `url("${arena.terrain}")`,
          }}
        />

        <div className="arena-side player-side">
          <img
            className="arena-layer background-layer"
            src={arena.background}
            alt=""
          />
          <img
            className="arena-layer midground-layer"
            src={arena.midground}
            alt=""
          />
          <div className="character-layer player-characters">
            {playerTeam.map(renderPlayer)}
          </div>
          <img
            className="arena-layer foreground-layer"
            src={arena.foreground}
            alt=""
          />
        </div>
      </div>

      <div className="battle-shadow" />
    </div>
  );
}

export default BattleScene;
