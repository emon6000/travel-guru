import React, { useState } from 'react';
import { destinations } from '../destinations';

const Carousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevIndex = activeIndex === 0 ? destinations.length - 1 : activeIndex - 1;
  const nextIndex = (activeIndex + 1) % destinations.length;

  const leftCard = destinations[prevIndex];
  const centerCard = destinations[activeIndex];
  const rightCard = destinations[nextIndex];

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % destinations.length);
  const prevSlide = () =>
    setActiveIndex((prev) => (prev === 0 ? destinations.length - 1 : prev - 1));

  return (
    <main className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full -z-10">
        <img
          src={centerCard.image}
          alt="background"
          className="w-full h-full object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* FLUID GRID CONTAINER */}
      <div className="w-full px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 pt-40 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center z-10 transition-all">
        {/* LEFT DIV: Text Content (Scales up for 2xl screens) */}
        <div className="lg:col-span-5 text-white pr-4">
          <h1 className="text-6xl md:text-7xl xl:text-8xl 2xl:text-[9rem] font-black uppercase font-sans tracking-tight mb-4 md:mb-8 drop-shadow-lg leading-tight transition-all">
            {centerCard.name}
          </h1>
          <p className="text-gray-200 mb-8 md:mb-12 line-clamp-4 text-base md:text-lg 2xl:text-2xl font-light leading-relaxed max-w-2xl transition-all">
            {centerCard.description}
          </p>
          <button className="bg-[#F9A51A] text-black px-8 py-3 2xl:px-10 2xl:py-5 rounded font-bold flex items-center gap-3 hover:bg-yellow-500 transition-all shadow-lg w-fit text-lg 2xl:text-2xl">
            Booking <span className="text-2xl 2xl:text-3xl">→</span>
          </button>
        </div>

        {/* RIGHT DIV: Cards (Cards grow on 2xl monitors) */}
        <div className="lg:col-span-7 flex items-center justify-start lg:justify-end gap-4 lg:gap-6 2xl:gap-10 w-full">
          {/* Card 1: Left (Inactive) */}
          <div className="relative h-[300px] w-[180px] xl:h-[380px] xl:w-[230px] 2xl:h-[480px] 2xl:w-[300px] rounded-3xl overflow-hidden shadow-xl transition-all duration-500 opacity-60 flex-shrink-0">
            <img src={leftCard.image} alt={leftCard.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50"></div>
            <h3 className="absolute bottom-5 left-5 text-white text-xl 2xl:text-3xl font-bold uppercase tracking-tight w-3/4 leading-none">
              {leftCard.name}
            </h3>
          </div>

          {/* Card 2: Center (ACTIVE TARGET) */}
          <div className="relative h-[380px] w-[240px] xl:h-[480px] xl:w-[300px] 2xl:h-[600px] 2xl:w-[400px] rounded-3xl overflow-hidden border-4 border-[#F9A51A] shadow-2xl transition-all duration-500 z-10 flex-shrink-0">
            <img
              src={centerCard.image}
              alt={centerCard.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <h3 className="absolute bottom-6 left-6 text-white text-3xl 2xl:text-5xl font-bold uppercase tracking-tight w-3/4 leading-none">
              {centerCard.name}
            </h3>
          </div>

          {/* Card 3: Right (Inactive) */}
          <div className="relative h-[300px] w-[180px] xl:h-[380px] xl:w-[230px] 2xl:h-[480px] 2xl:w-[300px] rounded-3xl overflow-hidden shadow-xl transition-all duration-500 opacity-60 flex-shrink-0">
            <img
              src={rightCard.image}
              alt={rightCard.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <h3 className="absolute bottom-5 left-5 text-white text-xl 2xl:text-3xl font-bold uppercase tracking-tight w-3/4 leading-none">
              {rightCard.name}
            </h3>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="w-full px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 flex justify-center gap-6 z-10 pb-12 mt-4 2xl:mt-12 transition-all">
        <button 
          onClick={prevSlide} 
          className="bg-white text-black h-12 w-12 2xl:h-16 2xl:w-16 rounded-full text-2xl 2xl:text-4xl flex items-center justify-center hover:bg-gray-200 transition-colors shadow-lg"
        >
          ‹
        </button>
        <button 
          onClick={nextSlide} 
          className="bg-white text-black h-12 w-12 2xl:h-16 2xl:w-16 rounded-full text-2xl 2xl:text-4xl flex items-center justify-center hover:bg-gray-200 transition-colors shadow-lg"
        >
          ›
        </button>
      </div>
    </main>
  );
};

export default Carousel;
