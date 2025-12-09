import React, { useRef } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import Stairs from './components/common/Stairs'
import FullScreenNav from './components/Navigation/FullScreenNav'
import Navbar from './components/Navigation/Navbar'

const App = () => {

  return (
    <>
      <div className="overflow-x-hidden">
        <Navbar />
        <FullScreenNav />
        <Routes >
          <Route path='/' element={<Home />} />
          <Route path='/agence' element={<Agence />} />
          <Route path='/projects' element={<Projects />} />
        </Routes>
      </div>
    </>
  )
}

export default App
