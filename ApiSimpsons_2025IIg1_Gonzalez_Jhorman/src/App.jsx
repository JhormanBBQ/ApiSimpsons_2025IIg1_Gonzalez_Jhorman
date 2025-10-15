import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/Header/Header'
import NavBar from './components/NavBar/NavBar'

import HomePage from './pages/HomePage/HomePage'
import Locations from './pages/Locations/Locations'
import DetailsPage from './pages/DetailsPage/DetailsPage'
import ErrorPage from './pages/ErrorPage/ErrorPage'
import AcercaDePage from './pages/AcercaDePage/AcercaDePage'

const App = () => {

  return (
    <>
       <BrowserRouter>
      <Header></Header>
      <NavBar></NavBar>
      <Routes>
        <Route path='/' element={<HomePage></HomePage>}/>
        <Route path='/details/:id' element={<DetailsPage></DetailsPage>}/>
        <Route path='/locations' element={<Locations></Locations>}/>
        <Route path='/acercade' element={<AcercaDePage></AcercaDePage>}/>
        <Route path='*' element={<ErrorPage />} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
