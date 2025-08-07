import React from 'react'
import Navbar from './Navbar'

const Header = () => {
  return (
    
      <div className="min-h-screen mb-4 bg-cover flex items-center w-full overflow-hidden"
      style={{backgroundImage: "url('/header_img.png')"}}>
      <Navbar />
      <div className= 'text-white container text-center mx-auto '>
        <h1 className='font-serif text-6xl  py-10'>Explore And Make Your Dream Home</h1>
        <div className='text-2xl space-x-10 mt-4'> 
        <a href="" className='border border-white px-4 py-2 rounded-full'>Projects</a>
        <a href="" className='border border-blue-500 bg-blue-500 rounded-full px-4 py-2'>ContactUs</a>
        </div>
      </div>
      </div>
  )
}

export default Header
