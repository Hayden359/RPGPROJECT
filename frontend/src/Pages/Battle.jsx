function Battle(characters, playerData, enemies, difficulty) {
  if (!characters || !playerData || !enemies || !difficulty) {
    return (
      <main className="page-panel">
        <h1>Battle</h1>
        <p>Loading...</p>
      </main>
    );
  }
  return (
    <main className="page-panel">
      <h1>Battle</h1>
      <p>Choose a team before entering battle.</p>
    </main>
  );
}

export default Battle;