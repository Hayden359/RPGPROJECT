import localVersionData from "./Data/Version.json";

const CACHE_KEY = "rpgproject.offline-data";
const STATUS_KEY = "rpgproject.connection-status";
const PENDING_ACCOUNT_KEY =
  "rpgproject.pending-account";
const PENDING_OPERATIONS_KEY =
  "rpgproject.pending-operations";
const PLAYER_KEY = "rpgproject.user-sign-in";

let syncPromise = null;

function readStorage(key) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function readOfflineData() {
  return readStorage(CACHE_KEY) ?? {};
}

function saveOfflineData(values) {
  writeStorage(CACHE_KEY, {
    ...readOfflineData(),
    ...values,
  });
}

function readPendingAccount() {
  return readStorage(PENDING_ACCOUNT_KEY);
}

function readPendingOperations() {
  return readStorage(PENDING_OPERATIONS_KEY) ?? [];
}

function savePendingOperations(operations) {
  writeStorage(PENDING_OPERATIONS_KEY, operations);
}

function readStoredPlayer() {
  return readStorage(PLAYER_KEY);
}

function saveStoredPlayer(player) {
  writeStorage(PLAYER_KEY, player);
}

function setConnectionStatus(status) {
  localStorage.setItem(STATUS_KEY, status);
}

function isNetworkError(error) {
  return (
    error instanceof TypeError ||
    error.message === "Failed to fetch" ||
    error.message === "NetworkError"
  );
}

async function requestJson(url, options) {
  const response = await fetch(url, options);
  let body;

  try {
    body = await response.json();
  } catch (error) {
    if (!response.ok) {
      throw new TypeError("Failed to fetch", {
        cause: error,
      });
    }

    throw error;
  }

  if (!response.ok) {
    throw new Error(
      body.error || `Request failed (${response.status})`
    );
  }

  return body;
}

function createOfflinePlayer(username) {
  return {
    id: "offline",
    username,
    unlockedCharacters: [4, 5],
    readyToCollectCharacters: [],
    unlockedAchievements: [],
    achievementAmounts: {},
    rings: 0,
    powerups: [],
    storyProgress: 0,
    TimeAttackBestTimes: {
      Easy: null,
      Normal: null,
      Hard: null,
    },
    offline: true,
  };
}

function applyReward(player, reward) {
  if (!reward) {
    return;
  }

  const rewardType = String(reward.type || "").toLowerCase();

  if (rewardType === "character") {
    if (
      !player.unlockedCharacters.includes(reward.RewardId) &&
      !player.readyToCollectCharacters.includes(
        reward.RewardId
      )
    ) {
      player.readyToCollectCharacters.push(reward.RewardId);
    }
  } else if (rewardType === "rings") {
    player.rings += reward.RewardId;
  } else if (
    rewardType === "powerup" ||
    rewardType === "powerupcard"
  ) {
    if (!player.powerups.includes(reward.RewardId)) {
      player.powerups.push(reward.RewardId);
    }
  }
}

function applyOfflineAchievement(
  player,
  achievementType,
  amount = 1
) {
  const achievements =
    readOfflineData().achievements ?? [];
  const reward = achievements.find(
    ({ achievementType: type }) =>
      type === achievementType
  );

  player.achievementAmounts[achievementType] =
    (player.achievementAmounts[achievementType] ?? 0) +
    amount;

  if (
    reward &&
    player.achievementAmounts[achievementType] >=
      reward.amountToUnlock &&
    !player.unlockedAchievements.includes(reward.id)
  ) {
    player.unlockedAchievements.push(reward.id);
    applyReward(player, {
      type: reward.rewardType,
      RewardId: reward.reward,
    });
  }
}

function applyOfflineOperation(player, operation) {
  if (operation.type === "collect") {
    const characterId = operation.characterId;

    if (
      !player.readyToCollectCharacters.includes(characterId)
    ) {
      throw new Error(
        "Character is not ready to collect"
      );
    }

    player.readyToCollectCharacters =
      player.readyToCollectCharacters.filter(
        (id) => id !== characterId
      );
    player.unlockedCharacters.push(characterId);
    applyOfflineAchievement(
      player,
      "unlockCharacter",
      1
    );
  } else if (operation.type === "achievement") {
    applyOfflineAchievement(
      player,
      operation.achievementType,
      operation.amount
    );
  } else if (operation.type === "story") {
    const progressAdded =
      operation.storyProgress - player.storyProgress;

    if (
      !Number.isInteger(progressAdded) ||
      progressAdded < 0
    ) {
      throw new Error("Invalid story progress");
    }

    player.storyProgress = operation.storyProgress;
    applyOfflineAchievement(
      player,
      "storyProgress",
      progressAdded
    );
    applyReward(player, operation.reward);
  }

  return player;
}

function queueOperation(operation) {
  const pendingAccount = readPendingAccount();

  if (pendingAccount) {
    pendingAccount.operations.push(operation);
    writeStorage(PENDING_ACCOUNT_KEY, pendingAccount);
    return;
  }

  const operations = readPendingOperations();
  operations.push(operation);
  savePendingOperations(operations);
}

function applyServerOperation(player, operation) {
  if (operation.type === "collect") {
    return requestJson(
      `/api/players/${player.id}/collect`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          characterId: operation.characterId,
        }),
      }
    );
  }

  if (operation.type === "achievement") {
    return requestJson(
      `/api/players/${player.id}/achievements`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          achievementType:
            operation.achievementType,
          amount: operation.amount,
        }),
      }
    );
  }

  return requestJson(
    `/api/players/${player.id}/story-progress`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        storyProgress: operation.storyProgress,
        reward: operation.reward,
      }),
    }
  );
}

async function syncPendingAccount() {
  const pendingAccount = readPendingAccount();

  if (!pendingAccount) {
    return null;
  }

  let player;

  try {
    player = await requestJson("/api/players", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: pendingAccount.username,
        password: pendingAccount.password,
      }),
    });
  } catch (error) {
    if (
      error.message !==
      "That username already exists"
    ) {
      throw error;
    }

    player = await requestJson(
      "/api/players/sign-in",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: pendingAccount.username,
          password: pendingAccount.password,
        }),
      }
    );
  }

  for (const operation of pendingAccount.operations) {
    player = await applyServerOperation(
      player,
      operation
    );
  }

  localStorage.removeItem(PENDING_ACCOUNT_KEY);
  saveStoredPlayer(player);
  return player;
}

async function syncPendingOperations() {
  const operations = readPendingOperations();

  if (operations.length === 0) {
    return null;
  }

  let player = readStoredPlayer();

  for (const operation of operations) {
    player = await applyServerOperation(
      player,
      operation
    );
  }

  localStorage.removeItem(PENDING_OPERATIONS_KEY);
  saveStoredPlayer(player);
  return player;
}

async function syncGameData() {
  if (syncPromise) {
    return syncPromise;
  }

  syncPromise = (async () => {
    try {
      const versionData = await requestJson("/api/version");
      const cache = readOfflineData();
      const currentVersion =
        cache.version ?? localVersionData.Version;
      let characters = cache.characters;
      let achievements = cache.achievements;

      if (
        versionData.Version > currentVersion ||
        !characters ||
        !achievements
      ) {
        [characters, achievements] = await Promise.all([
          requestJson("/api/characters"),
          requestJson("/api/achievements"),
        ]);

        saveOfflineData({
          version: versionData.Version,
          characters,
          achievements,
        });
      }

      setConnectionStatus("online");

      const pendingPlayer =
        (await syncPendingAccount()) ??
        (await syncPendingOperations());

      return {
        status: "online",
        player: pendingPlayer,
      };
    } catch {
      setConnectionStatus("offline");
      return {
        status: "offline",
        player: readStoredPlayer(),
      };
    } finally {
      syncPromise = null;
    }
  })();

  return syncPromise;
}

export function getConnectionStatus() {
  return localStorage.getItem(STATUS_KEY) ?? "checking";
}

export { syncGameData };

export async function fetchCharacters() {
  try {
    const characters = await requestJson("/api/characters");
    saveOfflineData({ characters });
    return characters;
  } catch (error) {
    const characters = readOfflineData().characters;

    if (characters) {
      return characters;
    }

    throw error;
  }
}

export async function fetchAchievements() {
  try {
    const achievements =
      await requestJson("/api/achievements");
    saveOfflineData({ achievements });
    return achievements;
  } catch (error) {
    const achievements =
      readOfflineData().achievements;

    if (achievements) {
      return achievements;
    }

    throw error;
  }
}

export function fetchPlayer(playerId) {
  return requestJson(`/api/players/${playerId}`);
}

export async function signInPlayer(username, password) {
  try {
    return await requestJson("/api/players/sign-in", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });
  } catch (error) {
    const pendingAccount = readPendingAccount();
    const player = readStoredPlayer();

    if (
      isNetworkError(error) &&
      pendingAccount &&
      pendingAccount.username === username &&
      pendingAccount.password === password &&
      player
    ) {
      return player;
    }

    throw error;
  }
}

export async function createPlayer(username, password) {
  try {
    return await requestJson("/api/players", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });
  } catch (error) {
    if (!isNetworkError(error)) {
      throw error;
    }

    const player = createOfflinePlayer(username);
    writeStorage(PENDING_ACCOUNT_KEY, {
      username,
      password,
      operations: [],
    });
    saveStoredPlayer(player);
    setConnectionStatus("offline");
    return player;
  }
}

export async function collectCharacter(
  playerId,
  characterId
) {
  if (playerId === "offline") {
    const player = readStoredPlayer();
    applyOfflineOperation(player, {
      type: "collect",
      characterId,
    });
    saveStoredPlayer(player);
    queueOperation({
      type: "collect",
      characterId,
    });
    return player;
  }

  try {
    return await requestJson(
      `/api/players/${playerId}/collect`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ characterId }),
      }
    );
  } catch (error) {
    if (!isNetworkError(error)) {
      throw error;
    }

    const player = readStoredPlayer();
    applyOfflineOperation(player, {
      type: "collect",
      characterId,
    });
    saveStoredPlayer(player);
    queueOperation({
      type: "collect",
      characterId,
    });
    return player;
  }
}

export async function updateAchievement(
  playerId,
  achievementType,
  amount = 1
) {
  try {
    return await requestJson(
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
  } catch (error) {
    if (!isNetworkError(error)) {
      throw error;
    }

    const player = readStoredPlayer();
    applyOfflineOperation(player, {
      type: "achievement",
      achievementType,
      amount,
    });
    saveStoredPlayer(player);
    queueOperation({
      type: "achievement",
      achievementType,
      amount,
    });
    return player;
  }
}

export async function updateStoryProgress(
  playerId,
  storyProgress,
  reward
) {
  try {
    return await requestJson(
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
  } catch (error) {
    if (!isNetworkError(error)) {
      throw error;
    }

    const player = readStoredPlayer();
    applyOfflineOperation(player, {
      type: "story",
      storyProgress,
      reward,
    });
    saveStoredPlayer(player);
    queueOperation({
      type: "story",
      storyProgress,
      reward,
    });
    return player;
  }
}
