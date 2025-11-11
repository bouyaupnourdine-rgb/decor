'use client';
import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function WoodenCategories() {
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  // Dummy data - will be replaced with Sanity CMS
  const categories = [
    {
      id: 1,
      name: 'Living Room',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg'
    },
    {
      id: 2,
      name: 'Dining Room',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg'
    },
    {
      id: 3,
      name: 'Bathroom',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg'
    },
    {
      id: 4,
      name: 'Bedroom',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg'
    },
    {
      id: 5,
      name: 'Shelves',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg'
    },
    {
      id: 6,
      name: 'Wall Decor',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg'
    },
    {
      id: 7,
      name: 'Wooden Ideas',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg'
    }
  ];

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      const newScrollLeft = direction === 'left' 
        ? scrollContainerRef.current.scrollLeft - scrollAmount
        : scrollContainerRef.current.scrollLeft + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  return (
    <div className="bg-gradient-to-b from-orange-50 to-amber-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-6">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-800 to-amber-950 bg-clip-text text-transparent mb-2" style={{ fontFamily: 'Georgia, serif' }}>
            Explore Categories
          </h2>
          <p className="text-amber-700 text-sm md:text-base" style={{ fontFamily: 'system-ui, sans-serif' }}>
            Discover beautiful wooden decor for every room
          </p>
        </div>

        {/* Categories Container */}
        <div className="relative group">
          {/* Left Arrow */}
          {showLeftArrow && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-50 shadow-xl rounded-full p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110 border-2 border-rose-200"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6 text-rose-600" />
            </button>
          )}

          {/* Right Arrow */}
          {showRightArrow && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-50 shadow-xl rounded-full p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110 border-2 border-rose-200"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6 text-rose-600" />
            </button>
          )}

          {/* Scrollable Categories */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-2"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            
                {categories.map((category) => (
                    <Link  href={"categoriesblog/living-room"}>
              <div
                key={category.id}
                className="flex-shrink-0 w-48 md:w-56 cursor-pointer group/card"
              >

                <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  {/* Image */}
                  <div className="relative h-64 md:h-72 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-110"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover/card:opacity-90 transition-opacity duration-300" />
                    
                    {/* Category Badge */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 rounded-full shadow-lg inline-block transition-all duration-300 group-hover/card:scale-105">
                        <span className="font-bold text-sm md:text-base tracking-wide" style={{ fontFamily: 'system-ui, sans-serif' }}>
                          {category.name}
                        </span>
                      </div>
                    </div>

                    {/* Hover Effect Shine */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/card:translate-x-full transition-transform duration-1000" />
                  </div>
                </div>

              </div>
              </Link>
            ))}
         
          </div>
        </div>

        {/* Scroll Indicator (Mobile) */}
        <div className="flex justify-center mt-4 md:hidden">
          <div className="flex gap-1.5">
            {categories.map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full bg-rose-300"
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}