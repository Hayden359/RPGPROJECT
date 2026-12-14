async function requestJson(url, options) {
  const response = await fetch(url, options);
  const body = await response.json();

  if (!response.ok) {
    throw new Error(body.error || `Request failed (${response.status})`);
  }

  return body;
}

export function fetchCharacters() {
  return requestJson("/api/characters");
}

export function fetchAchievements() {
  return requestJson("/api/achievements");
}

export function fetchPlayer(playerId) {
  return requestJson(`/api/players/${playerId}`);
}

export function signInPlayer(username, password) {
  return requestJson("/api/players/sign-in", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });
}

export function createPlayer(username, password) {
  return requestJson("/api/players", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });
}

export function collectCharacter(playerId, characterId) {
  return requestJson(`/api/players/${playerId}/collect`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ characterId }),
  });
}

export function updateAchievement(
  playerId,
  achievementType,
  amount = 1
) {
  return requestJson(
    `/api/players/${playerId}/achievements`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        achievementType,
        amount,
      }),
    }
  );
}

export function updateStoryProgress(
  playerId,
  storyProgress,
  reward
) {
  return requestJson(
    `/api/players/${playerId}/story-progress`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        storyProgress,
        reward,
      }),
    }
  );
}
