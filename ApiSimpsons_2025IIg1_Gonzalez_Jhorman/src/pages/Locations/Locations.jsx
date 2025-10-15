import { useEffect, useState } from 'react'

import CharacterCard from '../../components/LocationsCard/LocactionsCard';

import './Locations.css'

const HomePage = () => {

  const [lugares, setLugares] = useState([])

useEffect(() => {
  fetch('https://thesimpsonsapi.com/api/locations')
    .then(res => res.json())
    .then(data => {
      console.log('Respuesta de la API:', data); 
      if (Array.isArray(data)) {
        setLugares(data);
      }
      else if (data.results && Array.isArray(data.results)) {
        setLugares(data.results);
      } else {
        setLugares([]);
      }
    })
    .catch(error => console.error('Error fetching data:', error));
}, []);


    return (
    <main>

  {Array.isArray(lugares) && lugares.length > 0 ? (
    lugares.map((item) => (
        <CharacterCard
          key={item.id}
          img={item.image_path}
          name={item.name}
          town={item.town}
          use={item.use}
          
        />
    ))
  ) : (
    <p style={{ textAlign: "center" }}>Cargando personajes... </p>
  )}
</main>

)
}

export default HomePage