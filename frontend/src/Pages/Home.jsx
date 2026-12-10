function Home() {
  return (
    <div>
      <img src="/api/icons/SonicBlitzLogo.png" alt="Sonic Blitz Logo" />
      <h1>SONIC BLITZ</h1>
      <p>Explore our collection of unique characters, or start playing!</p>
      <button onClick={() => window.location.href = "/game-select"}>
        Game select
      </button>
      <button onClick={() => window.location.href = "/characters"}>
        Character Collection
      </button>
      <button onClick={() => window.location.href = "/team-builder"}>
        Team Builder
      </button>
      <button
        onClick={() => window.location.href = "/game-sign-in"}
      >
        Sign Out
      </button>
    </div>
  );
}

export default Home;