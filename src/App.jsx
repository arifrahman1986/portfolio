
import { BrowserRouter,NavLink,Routes,Route } from 'react-router-dom'
import './App.css'
import React from 'react'
import HOME from './Components/HOME'
import TESTIMONIALS from './Components/TESTIMONIALS'
import CONTACT from './Components/CONTACT'
import PROJECTS from './Components/PROJECTS'
import AWWARDS from './Components/AWWARDS'
import BLOG from './Components/BLOG'
import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import Banner from './Components/Banner'

const App = () => {
  return (
    <>
    
    
    <BrowserRouter>
     <nav className='container mx-auto flex justify-between mt-7'>
<div>
    <div className='text-3xl'>P</div>
    </div>
    <div className='flex gap-4'>
    <FaFacebookSquare />
    <FaTwitterSquare />
    <FaLinkedinIn />
    </div>

   
    
      
      <div className='flex gap-5 mr-20'>
        <NavLink to="/">HOME<span className='absolute left-0 bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span></NavLink>
        <NavLink to="/testimonials">TESTIMONIALS</NavLink>
        <NavLink to="/contact">CONTACT</NavLink>
        <NavLink to="/projects">PROJECTS</NavLink>
         <NavLink to="/awwards">AWWARDS</NavLink>
          
           <NavLink to="/blog">BLOG</NavLink>
          
        </div>
        <div>
          <h3>+2(315) 590 83 68</h3>
        </div>
      </nav>


      {/* Routes */}
      <Routes>
        <Route path="/" element={<HOME />} />
        <Route path="/testimonials" element={<TESTIMONIALS />} />
        <Route path="/contact" element={<CONTACT />} />
        <Route path="/projects" element={<PROJECTS/>} />
        <Route path="/awwards" element={<AWWARDS/>} />
        <Route path="/blog" element={<BLOG/>} />
      </Routes>
    
    
    
    
    
    </BrowserRouter>
    
    
     <Banner/>
    {/* <HOME/> */}
    <PROJECTS/>
    <AWWARDS/>
    <TESTIMONIALS/>
    <BLOG/>
    <CONTACT/>
    
    

    
    
    
    </>
  )
}

export default App
