function gameBattleEngine(turn, playerCharacterChoice, playerMoveChoice, playerSelectedEnemy, enemyCharacterChoice, enemyMoveChoice, enemySelectedPlayer) {
    // Grabs inputted values from enemy and player and returns the result of battle moves
    // Player's turn
    if (playerMoveChoice === "Attack") {
        enemySelectedPlayer.health -= playerCharacterChoice.attack - playerSelectedEnemy.defense;
    } else if (playerMoveChoice === "Defend") {
        playerCharacterChoice.defense += 5; // Increase defense for the next turn
    } else if (playerMoveChoice === "Special") {
        enemySelectedPlayer.health -= playerCharacterChoice.specialEffect; // Apply special damage effect to the enemy character (will update code so it applies to all of the enemy's characters in the future)
    }

    // Enemy's turn
    if (enemyMoveChoice === "Attack") {
        playerCharacterChoice.health -= enemyCharacterChoice.attack - enemySelectedPlayer.defense;
    } else if (enemyMoveChoice === "Defend") {
        enemySelectedPlayer.defense += 5; // Increase defense for the next turn
    } else if (enemyMoveChoice === "Special") {
        if (enemyCharacterChoice.specialType === "DamageEffect") {
            playerCharacterChoice.health -= enemyCharacterChoice.specialEffect; // Apply special damage effect to the player character (will update code so it applies to all of the player's characters in the future)
        } else if (enemyCharacterChoice.specialType === "SpeedBlitz") {
            enemySelectedPlayer.health -= enemyCharacterChoice.attack * enemyCharacterChoice.specialEffect; // Increase defense for the next turn
        } else if (enemyCharacterChoice.specialType === "MassHeal") {
            enemySelectedPlayer.health += 20; // Heal the enemy character
        }
        else if (enemyCharacterChoice.specialType === "TimeStop") {
            // Implement time stop effect, which prevents the player from taking thier turn for a certain number of turns based on the Special Effect. This will be implemented in the future.
        }
        playerCharacterChoice.health -= enemyCharacterChoice.specialEffect;
    }

    // Check for end of battle conditions
    if (playerCharacterChoice.health <= 0) {
        return "Character Defeated!";
    } else if (enemySelectedPlayer.health <= 0) {
        return "A character has been defeated!";
    } else {
        return "Battle Continues";
    }
}