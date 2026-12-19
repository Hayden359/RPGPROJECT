import { useState } from "react";
import { createPlayer, signInPlayer } from "../api";

function GameSignIn({
    onSignIn,
    offlineMode,
    storedOfflinePlayer,
    onContinueOffline,
}) {
    const [isCreatingAccount, setIsCreatingAccount] =
        useState(offlineMode);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setIsSubmitting(true);

        try {
            const player = isCreatingAccount
                ? await createPlayer(username, password)
                : await signInPlayer(username, password);

            onSignIn(player);
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div>
            <h1>{isCreatingAccount ? "Create Account" : "Game Sign In"}</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting
                        ? "Please wait..."
                        : isCreatingAccount
                          ? "Create Account"
                          : "Sign In"}
                </button>
            </form>

            {error && <p role="alert">{error}</p>}

            {offlineMode && storedOfflinePlayer && (
                <button
                    type="button"
                    onClick={onContinueOffline}
                >
                    Continue Offline as {storedOfflinePlayer.username}
                </button>
            )}

            <button
                type="button"
                onClick={() => {
                    setIsCreatingAccount((current) => !current);
                    setError("");
                }}
            >
                {isCreatingAccount
                    ? "Already have an account? Sign in"
                    : "New player? Create an account"}
            </button>
        </div>
    );
}

export default GameSignIn;
