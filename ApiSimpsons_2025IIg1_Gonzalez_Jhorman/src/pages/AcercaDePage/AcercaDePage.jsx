import { useState } from "react"
import './AcercaDePage.css'

const AcercaDePage = () => {
  return (
    <main id='main-acercaDe'>
      <div id="informacion">
      <p id='parrafo'>
          La API los simpson permite acceder a información sobre personajes,
          y más. Esta API proporciona datos detallados sobre los personajes del universo los simpson,
          como su ocupacion, género, etc.
        </p>
        <p className="informacion-integrantes">
          Elaborado Por:
        </p>
        <p className='informacion-integrantes'>
          Jhorman Gonzalez
        </p>
        <p className="informacion-integrantes">
          Estudiante De Ingenieria De Sistemas
          Universidad De La Amazonia
        </p>
      </div>

    </main>

  )
}

export default AcercaDePage
