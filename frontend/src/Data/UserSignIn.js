const STORAGE_KEY = "rpgproject.user-sign-in";
const UserSignIn = [];

function readStoredPlayer() {
  try {
    const storedPlayer = localStorage.getItem(STORAGE_KEY);

    if (!storedPlayer) {
      return null;
    }

    const player = JSON.parse(storedPlayer);

    return player &&
      (typeof player.id === "number" ||
        player.id === "offline")
      ? player
      : null;
  } catch {
    return null;
  }
}

export function loadUserSignIn() {
  const storedPlayer = readStoredPlayer();

  UserSignIn.splice(0, UserSignIn.length);

  if (storedPlayer) {
    UserSignIn.push(storedPlayer);
  }

  return UserSignIn;
}

export function saveUserSignIn(player) {
  UserSignIn.splice(0, UserSignIn.length, player);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
}

export function clearUserSignIn() {
  UserSignIn.splice(0, UserSignIn.length);
  localStorage.removeItem(STORAGE_KEY);
}

export default UserSignIn;