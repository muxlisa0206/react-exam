import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LayoutPage from './components/layout/Layout'
import Countries from './pages/countries/Countries'
import TourAndCities from './pages/tours_and_cities/TourAndCities'
import TourPaketlar from './pages/tour_paketlar/TourPaketlar'
import Destination from './pages/destination/Destination'
import Hotel from './pages/hotels/Hotel'
import LoginPage from './pages/login/LoginPage'

const App = () => {
  const token = localStorage.getItem("token")
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<LoginPage/>}/>
      <Route element={token ? <LayoutPage/> : <Navigate to={"/"}/>}>
        <Route path='countries' element={<Countries/>}/>
        <Route path='tourandcities' element={<TourAndCities/>}/>
        <Route path='tourpaketlar' element={<TourPaketlar/>}/>
        <Route path='destination' element={<Destination/>}/>
        <Route path='hotel' element={<Hotel/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
    
    )
}

export default App