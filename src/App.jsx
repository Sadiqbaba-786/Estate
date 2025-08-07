import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// import Navbar from './components/Navbar'
import Header from './components/Header'
import About from './pages/About'
import Home  from './pages/Home'
import Projects from './pages/Projects'
import Testimonial from './pages/Testimonial'
const App = () => {
  return (
    <div>
      <BrowserRouter>
        
        {/* <Navbar /> */}
        <Header/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Projects" element={<Projects />} />
          <Route path="/Testimonial" element={<Testimonial/> }></Route>
        </Routes>
      </BrowserRouter>
      {/* <About />
      <Home/> */}
    </div>
  )
}

export default App
