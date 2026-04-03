import React from 'react';
import bg from '/images/bg/bg.png';
import Navbar from './Navbar';
import Carousel from './Carousel';
import Footer from './Footer';
const Home = () => {
  return (
    <div
      className="relative h-screen w-full overflow-hidden text-white transition-all duration-700 ease-in-out bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative w-full min-h-screen overflow-hidden">
        <Navbar />
        <Carousel />
        <Footer/>
      </div>
    </div>
  );
};

export default Home;
