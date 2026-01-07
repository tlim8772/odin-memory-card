import { useEffect, useState } from "react";
import { shuffle } from 'lodash';
import { Card } from "./Card";
import './Game.css';

export function Game() {
  const [loading, setLoading] = useState(false);
  const [pokemons, setPokemons] = useState([]);
  const [seen, setSeen] = useState([]);
  const [bestScore, setBestScore] = useState(0);

  const shuffled = shuffle(pokemons);
  

  useEffect(() => {
    async function getPokemon() {
      setLoading(true);
      
      const resp = await fetch('https://pokeapi.co/api/v2/pokemon?limit=36');
      const pokeUrls = await resp.json().then(r => r.results);
      let pokes = await Promise.all(pokeUrls.map(p => fetch(p.url)));
      pokes = await Promise.all(pokes.map(p => p.json()));
      pokes = pokes.map(p => { return {name: p.name, imageUrl: p.sprites.front_default} });
      setPokemons(pokes);
      
      setLoading(false);
    }
    getPokemon();
  }, []);

  function clickPokemon(name) {
    return () => {
      if (seen.includes(name)) {
        setBestScore(Math.max(bestScore, seen.length));
        setSeen([]);
      } else {
        setSeen([...seen, name]);
      }
    }
  }

  if (loading) {
    return (
      <div className='loading-screen'>
        <div>Loading...</div>
      </div>
    )
  }

  return (
    <>
      <div className='header'>
        <div>
          Current Score: {seen.length}, Best Score: {bestScore}
        </div>
      </div>
      <div className='board'>
        {shuffled.map(poke => <Card {...poke} click={clickPokemon(poke.name)} />)}
      </div>
    </>
  )


}