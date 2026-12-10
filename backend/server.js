import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import characters from "./data/Characters.js";
import achievementRewards from "./data/AchievementRewards.js";
import players, {
  createAchievementAmounts,
  createPlayerData,
} from "./data/PlayerData.js";

const port = Number(process.env.PORT) || 3001;

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";

    request.on("data", (chunk) => {
      body += chunk;

      if (body.length > 10_000) {
        reject(new Error("Request body is too large"));
        request.destroy();
      }
    });

    request.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });

    request.on("error", reject);
  });
}

function sendJson(response, statusCode, value) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json",
  });
  response.end(JSON.stringify(value));
}

function sendFile(response, statusCode, contentType, value) {
  response.writeHead(statusCode, {
    "Content-Type": contentType,
  });
  response.end(value);
}

function getPublicPlayer(player) {
  return {
    id: player.id,
    username: player.username,
    unlockedCharacters: player.unlockedCharacters,
    readyToCollectCharacters: player.readyToCollectCharacters,
    unlockedAchievements: player.unlockedAchievements,
    achievementAmounts: player.achievementAmounts,
    storyProgress: player.storyProgress,
    TimeAttackBestTimes: player.TimeAttackBestTimes,
  };
}

function ensurePlayerProgress(player) {
  if (!Array.isArray(player.unlockedCharacters)) {
    player.unlockedCharacters = [];
  }

  if (!Array.isArray(player.readyToCollectCharacters)) {
    player.readyToCollectCharacters = [];
  }

  if (!Array.isArray(player.unlockedAchievements)) {
    player.unlockedAchievements = [];
  }

  if (!player.achievementAmounts) {
    player.achievementAmounts = createAchievementAmounts();
  }

  for (const { achievementType } of achievementRewards) {
    if (typeof player.achievementAmounts[achievementType] !== "number") {
      player.achievementAmounts[achievementType] = 0;
    }
  }
}

function applyLoginAchievement(player) {
  ensurePlayerProgress(player);

  const loginReward = achievementRewards.find(
    ({ achievementType }) => achievementType === "login"
  );

  if (!loginReward) {
    return;
  }

  player.achievementAmounts.login += 1;

  if (
    player.achievementAmounts.login < loginReward.amountToUnlock ||
    player.unlockedAchievements.includes(loginReward.id)
  ) {
    return;
  }

  player.unlockedAchievements.push(loginReward.id);

  if (
    loginReward.rewardType === "character" &&
    !player.unlockedCharacters.includes(loginReward.reward) &&
    !player.readyToCollectCharacters.includes(loginReward.reward)
  ) {
    player.readyToCollectCharacters.push(loginReward.reward);
  }
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);

  if (request.method === "GET" && url.pathname === "/api/characters") {
    sendJson(response, 200, characters);
    return;
  }

  const imageMatch = url.pathname.match(/^\/api\/images\/([A-Za-z0-9._-]+)$/);

  if (request.method === "GET" && imageMatch) {
    const imagePath = join(
      process.cwd(),
      "frontend",
      "src",
      "Assets",
      "Images",
      imageMatch[1]
    );

    try {
      const image = await readFile(imagePath);
      const contentTypes = {
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".webp": "image/webp",
      };

      sendFile(
        response,
        200,
        contentTypes[extname(imagePath).toLowerCase()] ||
          "application/octet-stream",
        image
      );
    } catch {
      sendJson(response, 404, { error: "Image not found" });
    }
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/players") {
    sendJson(response, 200, players.map(getPublicPlayer));
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/players/sign-in") {
    try {
      const { username, password } = await readJson(request);
      const player = players.find(
        (candidate) =>
          candidate.username === username &&
          candidate.password === password
      );

      if (!player) {
        sendJson(response, 401, {
          error: "Invalid username or password",
        });
        return;
      }

      applyLoginAchievement(player);
      sendJson(response, 200, getPublicPlayer(player));
    } catch (error) {
      sendJson(response, 400, { error: error.message });
    }
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/players") {
    try {
      const { username, password } = await readJson(request);

      if (
        typeof username !== "string" ||
        username.trim().length === 0 ||
        typeof password !== "string" ||
        password.length === 0
      ) {
        sendJson(response, 400, {
          error: "Username and password are required",
        });
        return;
      }

      if (
        players.some(
          (player) =>
            player.username.toLowerCase() ===
            username.trim().toLowerCase()
        )
      ) {
        sendJson(response, 409, {
          error: "That username already exists",
        });
        return;
      }

      const nextId =
        players.reduce(
          (highestId, player) => Math.max(highestId, player.id),
          0
        ) + 1;
      const player = createPlayerData({
        id: nextId,
        username: username.trim(),
        password,
      });

      players.push(player);
      applyLoginAchievement(player);
      sendJson(response, 201, getPublicPlayer(player));
    } catch (error) {
      sendJson(response, 400, { error: error.message });
    }

    return;
  }

  const collectMatch = url.pathname.match(
    /^\/api\/players\/(\d+)\/collect$/
  );

  if (request.method === "POST" && collectMatch) {
    try {
      const player = players.find(
        ({ id }) => id === Number(collectMatch[1])
      );
      const { characterId } = await readJson(request);

      if (!player) {
        sendJson(response, 404, { error: "Player not found" });
        return;
      }

      ensurePlayerProgress(player);

      if (
        !characters.some(({ id }) => id === characterId) ||
        !player.readyToCollectCharacters.includes(characterId)
      ) {
        sendJson(response, 409, {
          error: "Character is not ready to collect",
        });
        return;
      }

      player.readyToCollectCharacters =
        player.readyToCollectCharacters.filter(
          (id) => id !== characterId
        );
      player.unlockedCharacters.push(characterId);
      sendJson(response, 200, getPublicPlayer(player));
    } catch (error) {
      sendJson(response, 400, { error: error.message });
    }
    return;
  }

  const playerMatch = url.pathname.match(/^\/api\/players\/(\d+)$/);

  if (request.method === "GET" && playerMatch) {
    const player = players.find(
      ({ id }) => id === Number(playerMatch[1])
    );

    if (player) {
      sendJson(response, 200, getPublicPlayer(player));
      return;
    }

    sendJson(response, 404, { error: "Player not found" });
    return;
  }

  sendJson(response, 404, { error: "Not found" });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Backend listening at http://127.0.0.1:${port}`);
});
