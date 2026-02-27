import React from 'react'


// BODY OF HOMPAGE
import HeroSection from './herosection/HeroSection'
import Footer from './components/footer/Footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home/Home'
import Portal from './components/portal/Portal'
import Navbar from './components/Navbar/Navbar'


const App = () => {
  return (
     <>
    <BrowserRouter>
     <Navbar />
      <Routes>
        <Route path="/" element= {<Home/>}/>
        <Route path='/portal' element={<Portal/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
