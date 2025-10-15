import { useEffect, useState } from 'react'
import {Link} from 'react-router-dom';

import CharacterCard from '../../components/CharacterCard/CharacterCard';

import './HomePage.css'

const HomePage = () => {

  const [personaje, setPersonaje] = useState([])

useEffect(() => {
  fetch('https://thesimpsonsapi.com/api/characters')
    .then(res => res.json())
    .then(data => {
      console.log('Respuesta de la API:', data); 
      if (Array.isArray(data)) {
        setPersonaje(data);
      }
      else if (data.results && Array.isArray(data.results)) {
        setPersonaje(data.results);
      } else {
        setPersonaje([]);
      }
    })
    .catch(error => console.error('Error fetching data:', error));
}, []);


    return (
    <main>
  {Array.isArray(personaje) && personaje.length > 0 ? (
    personaje.map((item) => (
      <Link to={`/details/${item.id}`} key={item.id}>
        <CharacterCard
          key={item.id}
          img={item.portrait_path}
          name={item.name}
          occupation={item.occupation}
          gender={item.gender}
        />
      </Link>
    ))
  ) : (
    <p style={{ textAlign: "center" }}>Cargando personajes... </p>
  )}
</main>

)
}

export default HomePage
