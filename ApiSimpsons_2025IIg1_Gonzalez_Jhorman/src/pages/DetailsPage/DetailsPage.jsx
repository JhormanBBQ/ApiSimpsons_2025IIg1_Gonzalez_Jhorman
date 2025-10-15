import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import CustomCard from '../../components/CustomCard/CustomCard'
import TransformationsCard from "../../components/TransformationsCard/TransformationsCard";
import './DetailsPage.css'

const DetailsPage = () => {

    const [personaje, setPersonaje] = useState([]);

    let { id } = useParams();

    useEffect(() => {
        fetch('https://thesimpsonsapi.com/api/characters/' + id)
            .then(response => response.json())
            .then(json => setPersonaje(json))
            .catch(error => console.error('Error fetching data:', error));
    }, [id]);

    return (
        <>
        {console.log(personaje)}
            <main id="informacion-principal">
                <div className="card">
                    <CustomCard
                        key={personaje.id}
                        img={personaje.portrait_path}
                        name={personaje.name}
                        occupation={personaje.occupation}
                        gender={personaje.gender}
                        phrases={personaje.phrases ? personaje.phrases[0] : ""}
                        status={personaje.status}
                    />
                </div>
            </main>
        </>
    );
}

export default DetailsPage;
