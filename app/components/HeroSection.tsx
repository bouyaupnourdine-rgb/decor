'use client';
import React, { useState } from 'react';
import { ChevronDown, Sparkles, TreeDeciduous, Home } from 'lucide-react';
import Link from 'next/link';

export default function WoodenHeroSections() {
  const [openAccordion, setOpenAccordion] = useState(null);

  // SEO-rich content for each category
  const sections = [
    {
      id: 'living-room',
      title: 'Living Room',
      headline: 'Transform Your Living Room with Timeless Wooden Decor',
      subheadline: 'Create a Warm & Inviting Space',
      description: 'Discover stunning wooden furniture and decor ideas that bring natural elegance to your living room. From rustic coffee tables to modern wooden shelving, explore handcrafted pieces that transform your space into a cozy sanctuary.',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      reverse: false,
      accordion: [
        {
          title: 'Wooden Coffee Tables',
          content: 'Handcrafted solid wood coffee tables that serve as stunning centerpieces. Choose from oak, walnut, or reclaimed wood designs.'
        },
        {
          title: 'Wall Shelving Units',
          content: 'Floating wooden shelves and modern bookcase designs that add both storage and aesthetic appeal to your living space.'
        },
        {
          title: 'Accent Furniture',
          content: 'Side tables, TV stands, and wooden cabinets that complement your existing decor with natural warmth.'
        }
      ],
      seoKeywords: 'wooden living room furniture, rustic home decor, solid wood coffee table, wooden shelving ideas'
    },
    {
      id: 'dining-room',
      title: 'Dining Room',
      headline: 'Elevate Your Dining Experience with Wooden Elegance',
      subheadline: 'Where Memories Are Made',
      description: 'Create unforgettable dining moments with our curated collection of wooden dining tables, chairs, and decor. From farmhouse-style tables to contemporary wooden centerpieces, bring warmth and sophistication to every meal.',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      reverse: true,
      accordion: [
        {
          title: 'Dining Tables',
          content: 'Solid wood dining tables in various sizes - from intimate 4-seaters to expansive family tables. Built to last generations.'
        },
        {
          title: 'Wooden Chairs',
          content: 'Comfortable and stylish wooden dining chairs that blend ergonomics with timeless design. Mix and match for unique character.'
        },
        {
          title: 'Dining Accessories',
          content: 'Wooden serving trays, napkin holders, and centerpiece bowls that add rustic charm to your table setting.'
        }
      ],
      seoKeywords: 'wooden dining table, farmhouse dining room, solid wood chairs, rustic dining decor'
    },
    {
      id: 'bedroom',
      title: 'Bedroom',
      headline: 'Design Your Perfect Wooden Bedroom Retreat',
      subheadline: 'Rest in Natural Comfort',
      description: 'Transform your bedroom into a peaceful haven with beautiful wooden bed frames, nightstands, and storage solutions. Embrace the calming qualities of natural wood for better sleep and relaxation.',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      reverse: false,
      accordion: [
        {
          title: 'Bed Frames',
          content: 'Sturdy wooden bed frames in styles from minimalist platform beds to ornate carved headboards. Quality craftsmanship guaranteed.'
        },
        {
          title: 'Nightstands & Dressers',
          content: 'Coordinating wooden bedroom furniture with ample storage. Choose from modern, rustic, or traditional designs.'
        },
        {
          title: 'Wardrobes',
          content: 'Spacious wooden closets and armoires that combine functionality with timeless beauty. Built-in or freestanding options.'
        }
      ],
      seoKeywords: 'wooden bed frame, bedroom furniture ideas, rustic nightstand, solid wood dresser'
    },
    {
      id: 'bathroom',
      title: 'Bathroom',
      headline: 'Bring Spa-Like Serenity with Wooden Bathroom Decor',
      subheadline: 'Natural Beauty Meets Function',
      description: 'Create a luxurious bathroom oasis with water-resistant wooden vanities, shelving, and accessories. Combine modern functionality with organic warmth for a spa-inspired retreat at home.',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      reverse: true,
      accordion: [
        {
          title: 'Bathroom Vanities',
          content: 'Water-resistant wooden vanities in various finishes. Features include soft-close drawers and integrated storage solutions.'
        },
        {
          title: 'Storage Solutions',
          content: 'Wooden ladder shelves, floating shelves, and medicine cabinets that maximize space while adding natural elegance.'
        },
        {
          title: 'Accessories',
          content: 'Wooden soap dispensers, toothbrush holders, and organizer trays that bring cohesive style to your bathroom.'
        }
      ],
      seoKeywords: 'wooden bathroom vanity, bathroom storage ideas, rustic bathroom decor, spa bathroom design'
    },
    {
      id: 'shelves',
      title: 'Shelves',
      headline: 'Wooden Shelving Solutions for Every Room',
      subheadline: 'Style Meets Storage',
      description: 'Maximize your space with versatile wooden shelving units. From floating shelves to industrial pipe designs, find the perfect storage solution that showcases your style while keeping everything organized.',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      reverse: false,
      accordion: [
        {
          title: 'Floating Shelves',
          content: 'Minimalist wooden floating shelves that create the illusion of floating storage. Perfect for displaying decor and books.'
        },
        {
          title: 'Bookcase Units',
          content: 'Tall wooden bookcases and display units with adjustable shelving. Ideal for home libraries and living rooms.'
        },
        {
          title: 'Corner Shelves',
          content: 'Space-saving corner shelf designs that utilize every inch of your room while adding architectural interest.'
        }
      ],
      seoKeywords: 'wooden floating shelves, bookcase ideas, rustic shelving, wall-mounted storage'
    },
    {
      id: 'wall-decor',
      title: 'Wall Decor',
      headline: 'Stunning Wooden Wall Art & Decor Ideas',
      subheadline: 'Make Your Walls Speak',
      description: 'Add dimension and character to your walls with unique wooden wall art, panels, and decorative pieces. From geometric designs to natural wood slices, discover statement pieces that reflect your personality.',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      reverse: true,
      accordion: [
        {
          title: 'Wooden Wall Art',
          content: 'Handcrafted wooden wall sculptures, 3D panels, and carved decorative pieces that serve as focal points in any room.'
        },
        {
          title: 'Mirrors & Frames',
          content: 'Rustic wooden mirror frames and picture frames that add warmth to your photo displays and wall galleries.'
        },
        {
          title: 'Wall Panels',
          content: 'Textured wooden accent walls and decorative panels that create dramatic visual impact and depth.'
        }
      ],
      seoKeywords: 'wooden wall art, rustic wall decor, wood panel design, decorative wall pieces'
    },
    {
      id: 'wooden-ideas',
      title: 'Wooden Ideas',
      headline: 'Endless Wooden Decor Ideas for Your Home',
      subheadline: 'Inspiration for Every Space',
      description: 'Explore creative ways to incorporate wooden elements throughout your home. From DIY projects to professional installations, get inspired by innovative wooden decor ideas that suit any style and budget.',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      reverse: false,
      accordion: [
        {
          title: 'DIY Projects',
          content: 'Easy-to-follow wooden decor projects you can create at home. Perfect for beginners and experienced woodworkers alike.'
        },
        {
          title: 'Style Guides',
          content: 'Learn how to mix modern, rustic, and industrial wooden pieces. Expert tips on creating cohesive looks.'
        },
        {
          title: 'Maintenance Tips',
          content: 'Essential care guides for preserving your wooden furniture and decor. Keep your pieces looking beautiful for years.'
        }
      ],
      seoKeywords: 'wooden decor ideas, DIY wood projects, home decor inspiration, rustic home styling'
    }
  ];

  const toggleAccordion = (sectionId, index) => {
    const key = `${sectionId}-${index}`;
    setOpenAccordion(openAccordion === key ? null : key);
  };

  return (
    <div className="bg-gradient-to-b from-amber-50 via-orange-50 to-amber-50">
      {sections.map((section, idx) => (
        <section 
          key={section.id}
          id={section.id}
          className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto">
            <div className={`flex flex-col ${section.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-12 lg:gap-16`}>
              
              {/* Image Section */}
              <div 
                className={`w-full md:w-1/2 ${section.reverse ? 'animate-slide-left' : 'animate-slide-right'}`}
                style={{
                  animation: `${section.reverse ? 'slideLeft' : 'slideRight'} 0.8s ease-out`
                }}
              >
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-rose-400 to-amber-500 rounded-3xl opacity-20 group-hover:opacity-30 blur-xl transition-opacity duration-500" />
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                    <img
                      src={section.image}
                      alt={`${section.title} wooden decor inspiration`}
                      className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-900/30 to-transparent" />
                    
                    {/* Decorative Badge */}
                    <div className="absolute top-6 right-6 bg-rose-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                      <Sparkles size={16} />
                      <span className="font-bold text-sm">Trending</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div 
                className={`w-full md:w-1/2 ${section.reverse ? 'animate-slide-right' : 'animate-slide-left'}`}
                style={{
                  animation: `${section.reverse ? 'slideRight' : 'slideLeft'} 0.8s ease-out`
                }}
              >
                {/* Icon Badge */}
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 px-4 py-2 rounded-full mb-4 border-2 border-amber-300">
                  <TreeDeciduous className="text-amber-700" size={20} />
                  <span className="text-amber-800 font-semibold text-sm">{section.title}</span>
                </div>

                {/* Headlines */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-amber-900 via-amber-800 to-amber-950 bg-clip-text text-transparent mb-4 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                  {section.headline}
                </h1>
                
                <h2 className="text-2xl md:text-3xl font-semibold text-rose-700 mb-6" style={{ fontFamily: 'Georgia, serif' }}>
                  {section.subheadline}
                </h2>

                <p className="text-amber-900 text-base md:text-lg leading-relaxed mb-8" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  {section.description}
                </p>

                {/* Accordion */}
                <div className="space-y-3">
                  {section.accordion.map((item, index) => {
                    const isOpen = openAccordion === `${section.id}-${index}`;
                    return (
                      <div 
                        key={index}
                        className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-2 border-amber-200 overflow-hidden"
                      >
                        <button
                          onClick={() => toggleAccordion(section.id, index)}
                          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-amber-50 transition-colors"
                        >
                          <span className="font-bold text-amber-900 text-base md:text-lg" style={{ fontFamily: 'system-ui, sans-serif' }}>
                            {item.title}
                          </span>
                          <ChevronDown 
                            className={`text-rose-600 transition-transform duration-300 flex-shrink-0 ml-2 ${isOpen ? 'rotate-180' : ''}`}
                            size={24}
                          />
                        </button>
                        
                        <div 
                          className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48' : 'max-h-0'}`}
                        >
                          <div className="px-6 pb-4 pt-2 text-amber-800 leading-relaxed" style={{ fontFamily: 'system-ui, sans-serif' }}>
                            {item.content}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* CTA Button */}
                <div className="mt-8">
                  <Link href={"categoriesblog/living-room"}>
                  <button className="bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
                    <Home size={20} />
                    Explore {section.title} Ideas
                  </button>
                  </Link>
                </div>

                {/* SEO Keywords (Hidden) */}
                <div className="sr-only" aria-hidden="true">
                  {section.seoKeywords}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <style jsx>{`
        @keyframes slideRight {
          from {
            opacity: 0;
            transform: translateX(-60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideLeft {
          from {
            opacity: 0;
            transform: translateX(60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}