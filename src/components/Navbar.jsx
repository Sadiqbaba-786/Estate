import React from 'react'
import { Link , Element} from 'react-scroll'

const Navbar = () => {
  return (
  
    <div className="flex justify-between items-center px-10 py-5 bg-transparent absolute top-3  left- w-full z-10">      
      <img src="logo.svg" alt="" />
          <nav className="flex gap-12 mx-auto text-white font-medium">
              <Link to='/Home' className="hover:text-green-500">Home</Link> 
              <Link to='/About' className="hover:text-green-500">About</Link> 
              <Link to='/Projects' className="hover:text-green-500">Projects</Link>
              <Link to='/Testimonial' className="hover:text-green-500">Testimonial</Link>    
        </nav>
      <button className="bg-white hover:bg-blue-400 text-black p-2 rounded">
        Register/Login
        </button>
        
     
    </div>
    
  )
}

export default Navbar
