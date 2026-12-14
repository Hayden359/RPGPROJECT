import sonicBlitzLogo from "../Assets/Icons/SonicBlitzLogo.png";

function Home() {
  return (
    <div className="home-card-parent">
      <div className="home-card">
        <div className="home-card-glass" />

        <div className="home-card-logo">
          <span className="home-card-logo-circle home-card-logo-circle1" />
          <span className="home-card-logo-circle home-card-logo-circle2" />
          <span className="home-card-logo-circle home-card-logo-circle3" />
          <span className="home-card-logo-circle home-card-logo-circle4" />
          <span className="home-card-logo-circle home-card-logo-circle5">
          </span>
        </div>
 <img
              src={sonicBlitzLogo}
              alt="Sonic Blitz Logo"
              //resize the image to fit the container while maintaining aspect ratio
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
                    <div className="home-card-content"
        // center the content
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
        >
          <p>
            Explore our collection of unique characters,
            or start playing!
          </p>
          <p>
            Check out the requirements for unlocking
            achievements in the game.
          </p>
        </div>


        <div className="home-card-bottom">
          <div className="home-card-actions">
            <button
              type="button"
              className="home-card-action"
              onClick={() =>
                window.location.href = "/achievements"
              }
            >
              Achievements
            </button>
            <button
              type="button"
              className="home-card-action"
              onClick={() =>
                window.location.href = "/game-select"
              }
            >
              Game Select
            </button>
            <button
              type="button"
              className="home-card-action"
              onClick={() =>
                window.location.href = "/characters"
              }
            >
              Character Collection
            </button>
            <button
              type="button"
              className="home-card-action"
              onClick={() =>
                window.location.href = "/team-builder"
              }
            >
              Team Builder
            </button>
            <button
              type="button"
              className="home-card-action"
              onClick={() =>
                window.location.href = "/game-sign-in"
              }
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;