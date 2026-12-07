import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import characters from "../data/characters.json";


function viewCharacterDetails(characterId) {
  return (
    characters.find((character) => character.id === characterId)
  )

function CharacterCard() {
  const [characters, setCharacters] = useState([]);
  return (
    <div className="character-collection">
      <h1>Character Collection</h1>
      <div className="character-list">
        {characters.map((character) => (
          <div key={character.id} className="character-card">
            <Link to={`/characters/${character.id}`}>
              <img src={character.image} alt={character.name} />
              <h2>{character.name}</h2>
              <h2>{character.quote}</h2>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
};




export default CharacterCard;