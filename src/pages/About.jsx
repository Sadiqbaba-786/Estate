import React from 'react';
// import { Element } from 'react-scroll';
const About = () => {
  return (
    <section className="min-h-screen bg--200 text-gray-800 px-8 py-16">
      <div className="max-w-6xl mx-auto">
       {/* element */}
       
        <h2 className="text-4xl font-bold mb-6 border-b-4 inline-block border-green-500">
          About Us
        </h2>

        <p className="text-lg mb-6">
          Welcome to <span className="font-semibold">Estate</span> your trusted real estate partner.
          We specialize in connecting people with their dream homes, commercial spaces, and investment
          properties across the country. Our mission is to simplify the property buying and selling process
          by combining technology, transparency, and top-tier service.
        </p>

        <p className="text-lg mb-6">
          With over <span className="font-bold text-green-600">10+ years of experience</span> in the
          real estate industry, we've helped more than 200 families and investors find the perfect
          properties. Whether you're a first-time buyer, seasoned investor, or just exploring, we are
          here to guide you every step of the way.
        </p>

        <p className="text-lg mb-6">
          Our platform offers real-time listings, expert advice, and a team of agents ready to serve you.
          Discover why hundreds trust Estate to make informed property decisions.
        </p>

        <div className="mt-10 grid grid-cols-4 text-center">
          <div>
            <h3 className="text-3xl font-bold text-green-500">200+</h3>
            <p className="text-gray-600">Properties Sold</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-green-500">10+</h3>
            <p className="text-gray-600">Years Experience</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-green-500">50+</h3>
            <p className="text-gray-600">Expert Agents</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-green-500">100%</h3>
            <p className="text-gray-600">Client Satisfaction</p>
          </div>
        </div>
      
      </div>
    </section>
  );
};

export default About;
