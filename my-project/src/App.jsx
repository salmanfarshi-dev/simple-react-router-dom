import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Component/Navbar'
import Home from './Component/Home'
import Services from './Component/Services'
import About from './Component/About'
import Blog from './Component/Blog'
import Contact from './Component/Contant'


function App() {
  return (

    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={ <Home/> } />
        <Route path="/Services" element={ <Services/> } />
        <Route path="/About" element={ <About/> } />
        <Route path="/Blog" element={ <Blog/> } />
        <Route path="/Contact" element={ <Contact/> } />

      </Routes>

    </BrowserRouter>
  )
}

export default App