// import brand_img 
import React from 'react';
import house3 from '../assets/house3.jpeg';
const Home = () => {
  return (

    
    <section className="w-full">
    
    
      {/* Hero Section */}
      <div
        className="h-screen bg-cover bg-center flex items-center justify-center text-white"
        // style={{ backgroundImage: "url('/assets/hero.jpg')" }} // place image in public/assets/
      >
{/* <img src="brand_img.png" alt="" />
<img src={house3} alt="" /> */}
        <div className="bg-black bg-opacity-50 p-10 rounded-lg text-center">
          <h1 className="text-5xl font-bold mb-4">Find Your Dream Home</h1>
          <p className="text-xl mb-6">Luxury homes at affordable prices</p>
          <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg">
            Explore Properties
          </button>
        </div>
      </div>

      {/* Featured Images Section */}
      {/* <div className="py-16 px-4 md:px-20 bg-gray-100">
        <h2 className="text-3xl font-semibold text-center mb-10">Top Listings</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <img src="house1.jpeg" alt="House 1" className="rounded-xl shadow-lg" />
          <img src="house2.webp" alt="House 2" className="rounded-xl shadow-lg" />
          <img src="house3.jpg" alt="House 3" className="rounded-xl shadow-lg" />
        </div>
      </div> */}
    </section>
  );
};

export default Home;
