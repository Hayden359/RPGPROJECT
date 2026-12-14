function applyMove(actor, target, move) {
  const result = {
    actorHealth: actor.health,
    actorDefense: actor.defense,
    targetHealth: target.health,
    targetDefense: target.defense,
    message: "",
  };

  if (move === "Attack") {
    const damage = Math.max(0, actor.attack - target.defense);

    result.targetHealth -= damage;
    result.message =
      damage > 0
        ? `${actor.name} attacked ${target.name} for ${damage} damage.`
        : `${actor.name}'s attack on ${target.name} was blocked.`;
  } else if (move === "Defend") {
    result.actorDefense += 5;
    result.targetDefense = result.actorDefense;
    result.message = `${actor.name} defended and gained 5 defense.`;
  } else if (move === "Special") {
    const specialType = actor.specialtype || actor.specialType;

    if (specialType === "DamageEffect") {
      result.targetHealth -= actor.specialEffect;
      result.message = `${actor.name} used ${actor.specialAbility} on ${target.name} for ${actor.specialEffect} damage.`;
    } else if (specialType === "Blitz") {
      const damage = actor.attack * actor.specialEffect;
      result.targetHealth -= damage;
      result.message = `${actor.name} used ${actor.specialAbility} on ${target.name} for ${damage} damage.`;
    } else if (
      specialType === "Massheal" ||
      specialType === "MassHeal"
    ) {
      result.targetHealth += 20;
      result.message = `${actor.name} used ${actor.specialAbility} to heal ${target.name} for 20 health.`;
    } else if (specialType === "Shield") {
      result.targetDefense += actor.specialEffect;
      result.message = `${actor.name} used ${actor.specialAbility} to give ${target.name} ${actor.specialEffect} defense.`;
    } else if (specialType === "TimeStop") {
      result.message = `${actor.name} used ${actor.specialAbility}, but Time Stop is not implemented yet.`;
    } else {
      result.message = `${actor.name} used ${actor.specialAbility}.`;
    }

  } else {
    result.message = `${actor.name} had no valid move.`;
  }

  return result;
}

function applyTeamupMove(actor, partner, target, move) {
  const result = {
    actorHealth: actor.health,
    actorDefense: actor.defense,
    targetHealth: target.health,
    targetDefense: target.defense,
    message: "",
  };

  if (move === "Attack") {
    const damage = Math.max(
      0,
      actor.attack + partner.attack - target.defense
    );

    result.targetHealth -= damage;
    result.message =
      damage > 0
        ? `${actor.name} and ${partner.name} teamed up for ${damage} damage.`
        : `${actor.name} and ${partner.name}'s teamup was blocked.`;
  } else if (move === "Special") {
    const actorType =
      actor.specialtype || actor.specialType;
    const partnerType =
      partner.specialtype || partner.specialType;

    if (actorType !== partnerType) {
      result.message =
        `${actor.name} and ${partner.name}'s special types do not match.`;
      return result;
    }

    const power =
      actor.specialEffect + partner.specialEffect;

    if (actorType === "DamageEffect") {
      result.targetHealth -= power;
      result.message =
        `${actor.name} and ${partner.name} combined ${actor.specialAbility} for ${power} damage.`;
    } else if (actorType === "Blitz") {
      const damage =
        actor.attack * actor.specialEffect +
        partner.attack * partner.specialEffect;
      result.targetHealth -= damage;
      result.message =
        `${actor.name} and ${partner.name} combined their Blitz for ${damage} damage.`;
    } else if (
      actorType === "Massheal" ||
      actorType === "MassHeal"
    ) {
      result.targetHealth += power;
      result.message =
        `${actor.name} and ${partner.name} combined their healing for ${power} health.`;
    } else if (actorType === "Shield") {
      result.targetDefense += power;
      result.message =
        `${actor.name} and ${partner.name} combined their shields for ${power} defense.`;
    } else {
      result.message =
        `${actor.name} and ${partner.name} combined their special, but it has no effect.`;
    }
  } else {
    result.message =
      `${actor.name} and ${partner.name} had no valid teamup move.`;
  }

  return result;
}

function gameBattleEngine(
  turn,
  playerActor,
  playerMove,
  playerTarget,
  enemyActor,
  enemyMove,
  enemyTarget,
  teamupActive = false,
  playerTeammate = null,
  enemyTeammate = null,
  playerOpponentTeam = null,
  enemyOpponentTeam = null
) {
  const playerResult =
    teamupActive &&
    playerTeammate &&
    (playerMove === "Attack" ||
      playerMove === "Special")
      ? applyTeamupMove(
          playerActor,
          playerTeammate,
          playerTarget,
          playerMove
        )
      : applyMove(
          playerActor,
          playerTarget,
          playerMove
        );
  const enemyActorAfterMove = {
    id: enemyActor.id,
    instanceId: enemyActor.instanceId,
    health:
      (playerTarget.instanceId ||
        playerTarget.id) ===
        (enemyActor.instanceId ||
          enemyActor.id)
        ? playerResult.targetHealth
        : enemyActor.health,
    defense:
      playerTarget.id === enemyActor.id
        ? playerResult.targetDefense
        : enemyActor.defense,
  };
  const enemyTargetAfterPlayerMove = {
    id: enemyTarget.id,
    instanceId: enemyTarget.instanceId,
    health:
      (playerTarget.instanceId ||
        playerTarget.id) ===
        (enemyTarget.instanceId ||
          enemyTarget.id)
        ? playerResult.targetHealth
        : enemyTarget.health,
    defense:
      playerTarget.id === enemyTarget.id
        ? playerResult.targetDefense
        : enemyTarget.defense,
  };
  const playerTargetTeam =
    playerOpponentTeam
      ? playerOpponentTeam.map((character) =>
          (character.instanceId ||
            character.id) ===
            (playerTarget.instanceId ||
              playerTarget.id)
            ? {
                id: character.id,
                instanceId:
                  character.instanceId,
                health: playerResult.targetHealth,
                defense: playerResult.targetDefense,
              }
            : {
                id: character.id,
                instanceId:
                  character.instanceId,
                health: character.health,
                defense: character.defense,
              }
        )
      : null;
  const enemyTargetTeam =
    enemyOpponentTeam
      ? enemyOpponentTeam.map((character) =>
          (character.instanceId ||
            character.id) ===
            (enemyTarget.instanceId ||
              enemyTarget.id)
            ? {
                id: character.id,
                instanceId:
                  character.instanceId,
                health:
                  enemyTargetAfterPlayerMove.health,
                defense:
                  enemyTargetAfterPlayerMove.defense,
              }
            : {
                id: character.id,
                instanceId:
                  character.instanceId,
                health: character.health,
                defense: character.defense,
              }
        )
      : null;

  const enemyResult =
    teamupActive &&
    enemyTeammate &&
    (enemyMove === "Attack" ||
      enemyMove === "Special")
      ? applyTeamupMove(
          {
            ...enemyActor,
            ...enemyActorAfterMove,
          },
          enemyTeammate,
          {
            ...enemyTarget,
            ...enemyTargetAfterPlayerMove,
          },
          enemyMove
        )
      : applyMove(
    {
      ...enemyActor,
      ...enemyActorAfterMove,
    },
    {
      ...enemyTarget,
      ...enemyTargetAfterPlayerMove,
    },
    enemyMove
        );

  const playerActorResult = {
    id: playerActor.id,
    instanceId: playerActor.instanceId,
    health: playerResult.actorHealth,
    defense: playerResult.actorDefense,
  };
  const playerTargetResult = {
    id: playerTarget.id,
    instanceId: playerTarget.instanceId,
    health: playerResult.targetHealth,
    defense: playerResult.targetDefense,
  };
  const enemyActorResult = {
    id: enemyActor.id,
    instanceId: enemyActor.instanceId,
    health: enemyResult.actorHealth,
    defense: enemyResult.actorDefense,
  };
  const enemyTargetResult = {
    id: enemyTarget.id,
    instanceId: enemyTarget.instanceId,
    health: enemyResult.targetHealth,
    defense: enemyResult.targetDefense,
  };

  if (
    (playerActor.instanceId ||
      playerActor.id) ===
    (playerTarget.instanceId ||
      playerTarget.id)
  ) {
    playerActorResult.health =
      playerTargetResult.health;
    playerActorResult.defense =
      playerTargetResult.defense;
  }

  if (
    (enemyActor.instanceId ||
      enemyActor.id) ===
    (enemyTarget.instanceId ||
      enemyTarget.id)
  ) {
    enemyActorResult.health =
      enemyTargetResult.health;
    enemyActorResult.defense =
      enemyTargetResult.defense;
  }

  const playerSpecialType =
    playerActor.specialtype ||
    playerActor.specialType;
  const enemySpecialType =
    enemyActor.specialtype ||
    enemyActor.specialType;
  const playerDamage =
    playerTarget.health -
    playerResult.targetHealth;
  const enemyDamage =
    enemyTargetAfterPlayerMove.health -
    enemyResult.targetHealth;

  if (
    playerMove === "Special" &&
    playerSpecialType === "DamageEffect" &&
    playerTargetTeam
  ) {
    for (const target of playerTargetTeam) {
      target.health -= playerDamage;
    }

    playerResult.message =
      `${playerActor.name} used ${playerActor.specialAbility} on every opponent for ${playerDamage} damage.`;
  }

  if (
    enemyMove === "Special" &&
    enemySpecialType === "DamageEffect" &&
    enemyTargetTeam
  ) {
    for (const target of enemyTargetTeam) {
      target.health -= enemyDamage;
    }

    enemyResult.message =
      `${enemyActor.name} used ${enemyActor.specialAbility} on every opponent for ${enemyDamage} damage.`;
  }

  return {
    turn,
    playerActor: playerActorResult,
    playerTarget: playerTargetResult,
    enemyActor: enemyActorResult,
    enemyTarget: enemyTargetResult,
    playerTargetTeam,
    enemyTargetTeam,
    playerTeammate:
      playerTeammate
        ? {
            id: playerTeammate.id,
            instanceId:
              playerTeammate.instanceId,
            health: playerTeammate.health,
            defense: playerTeammate.defense,
          }
        : null,
    enemyTeammate:
      enemyTeammate
        ? {
            id: enemyTeammate.id,
            instanceId:
              enemyTeammate.instanceId,
            health: enemyTeammate.health,
            defense: enemyTeammate.defense,
          }
        : null,
    playerLog: playerResult.message,
    enemyLog: enemyResult.message,
  };
}

export default gameBattleEngine;
