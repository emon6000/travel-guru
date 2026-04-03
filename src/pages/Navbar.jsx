import React from 'react';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="w-full absolute top-0 left-0 z-50 pt-8 pb-4">
      {/* FLUID CONTAINER: Adjusts padding based on screen size instead of a hard limit */}
      <div className="w-full px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 flex items-center justify-between">
        
        {/* Left Section: Logo & Search */}
        <div className="flex items-center gap-10 lg:gap-16 2xl:gap-24">
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Travel Guru Logo"
              className="h-12 md:h-14 2xl:h-20 object-contain filter brightness-0 invert transition-all"
            />
          </Link>

          {/* Search */}
          <div className="hidden md:flex items-center bg-white/20 border border-white/40 rounded px-4 py-2.5 2xl:py-4 w-[300px] lg:w-[380px] 2xl:w-[500px] transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 2xl:h-7 2xl:w-7 text-white mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search your Destination..."
              className="bg-transparent text-white placeholder-white outline-none w-full text-base 2xl:text-xl font-light"
            />
          </div>
        </div>

        {/* Right Section: Menu & Login */}
        <div className="hidden lg:flex items-center gap-8 lg:gap-12 2xl:gap-16 font-medium text-white text-lg 2xl:text-2xl drop-shadow-md transition-all">
          <a href="#" className="hover:text-yellow-400 transition">News</a>
          <a href="#" className="hover:text-yellow-400 transition">Destination</a>
          <a href="#" className="hover:text-yellow-400 transition">Blog</a>
          <a href="#" className="hover:text-yellow-400 transition">Contact</a>

          <button className="bg-[#F9A51A] text-black px-8 py-2.5 2xl:px-10 2xl:py-4 rounded font-bold hover:bg-yellow-500 transition shadow-lg">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;