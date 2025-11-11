'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Clock, Eye, Heart, Bookmark, Share2, ChevronDown, ChevronUp, User, Calendar, Tag, ArrowLeft, MessageCircle } from 'lucide-react';

export default function ArticleDetailPage() {
  const [currentItem, setCurrentItem] = useState(0);
  const [readingMode, setReadingMode] = useState('swipe'); // 'swipe' or 'full'
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const itemRefs = useRef<HTMLDivElement[]>([]);

  // Dummy article data - will come from Sanity CMS
  const article = {
    title: '10 Corner Shelves That Save Space & Look Amazing',
    excerpt: 'Discover innovative corner shelf designs that maximize your space while adding style to any room. From floating designs to vintage-inspired pieces.',
    category: 'Shelves',
    author: {
      name: 'Emma Woods',
      image: 'https://i.pravatar.cc/150?img=1',
      bio: 'Interior design enthusiast specializing in wooden furniture'
    },
    publishedAt: '2024-11-05',
    readTime: 12,
    views: 3547,
    likes: 689,
    saves: 234,
    tags: ['Corner Shelves', 'Space Saving', 'DIY', 'Storage'],
    introduction: 'Corner spaces are often overlooked in home design, but they hold incredible potential for both storage and style. In this guide, we\'ll explore 10 stunning corner shelf ideas that will transform those awkward corners into functional, beautiful focal points.',
    
    // Listicle items
    items: [
      {
        id: 1,
        title: 'Floating Corner Shelf with LED Lighting',
        description: 'This modern floating corner shelf combines minimalist design with ambient LED lighting. Perfect for displaying decorative items or small plants. The sleek profile doesn\'t overwhelm the space while the hidden lighting creates a warm, inviting atmosphere. Installation is straightforward with hidden brackets that support up to 20 lbs.',
        image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
        pros: ['Easy installation', 'Modern aesthetic', 'Built-in lighting', 'Space efficient'],
        cons: ['Weight limit', 'Requires electrical outlet nearby'],
        priceRange: '$45 - $80',
        whereToFind: 'Available at major home improvement stores and online retailers'
      },
      {
        id: 2,
        title: 'Rustic Ladder Corner Shelf',
        description: 'A charming ladder-style corner shelf that leans against the wall for a casual, bohemian look. Made from reclaimed wood with a natural finish that showcases the wood grain. Features 5 graduated shelves that provide ample display space for books, plants, and decorative items.',
        image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
        pros: ['No drilling required', 'Rustic charm', 'Multiple shelves', 'Easy to move'],
        cons: ['Takes more floor space', 'May wobble if not properly positioned'],
        priceRange: '$120 - $180',
        whereToFind: 'Etsy, local artisan markets, specialty furniture stores'
      },
      {
        id: 3,
        title: 'Industrial Pipe Corner Bookshelf',
        description: 'An industrial-style corner unit combining black metal pipes with rich walnut wood shelves. This statement piece adds character to any room and can support heavy items like books and decorative objects. The open design keeps the space feeling airy.',
        image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
        pros: ['Sturdy construction', 'Unique industrial style', 'High weight capacity', 'Customizable height'],
        cons: ['More expensive', 'Complex installation', 'Heavy'],
        priceRange: '$200 - $350',
        whereToFind: 'Wayfair, West Elm, custom furniture makers'
      },
      {
        id: 4,
        title: 'Geometric Hexagon Corner Display',
        description: 'A contemporary geometric design featuring interlocking hexagonal compartments. Perfect for modern and minimalist interiors. Each hexagon can display small succulents, photos, or decorative objects. The honeycomb pattern creates visual interest.',
        image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
        pros: ['Modern design', 'Lightweight', 'Easy installation', 'Multiple display options'],
        cons: ['Limited storage capacity', 'Best for small items'],
        priceRange: '$35 - $65',
        whereToFind: 'Amazon, IKEA, Target'
      },
      {
        id: 5,
        title: 'Tall Corner Tower Shelf',
        description: 'Maximize vertical space with this floor-to-ceiling corner tower. Features 6-8 shelves depending on your ceiling height. Ideal for book collections or displaying a mix of decorative items. The graduated shelf sizes create visual interest.',
        image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
        pros: ['Maximum storage', 'Stable design', 'Various finishes available', 'Makes use of vertical space'],
        cons: ['Requires tall ceilings', 'Assembly required', 'Permanent placement'],
        priceRange: '$150 - $280',
        whereToFind: 'Crate & Barrel, CB2, Room & Board'
      },
      {
        id: 6,
        title: 'Corner Plant Stand Tiered Design',
        description: 'Specifically designed for plant lovers, this tiered corner stand accommodates multiple plants at different heights. Made from bamboo with a natural finish. Each tier is perfectly sized for standard plant pots.',
        image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
        pros: ['Perfect for plants', 'Sustainable bamboo', 'Attractive tiered design', 'Drainage-friendly'],
        cons: ['Limited to plants/small items', 'Not ideal for heavy objects'],
        priceRange: '$55 - $95',
        whereToFind: 'The Sill, Terrain, Amazon'
      },
      {
        id: 7,
        title: 'Vintage Corner Étagère',
        description: 'A classic French-inspired corner étagère with ornate details and a distressed finish. Features glass shelves and metal frame. Perfect for displaying fine china, collectibles, or books in traditional or eclectic spaces.',
        image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
        pros: ['Elegant design', 'Glass shelves show less dust', 'Timeless appeal', 'Sturdy metal frame'],
        cons: ['Higher price point', 'Specific style requirement', 'Glass requires cleaning'],
        priceRange: '$180 - $320',
        whereToFind: 'Anthropologie, Restoration Hardware, antique stores'
      },
      {
        id: 8,
        title: 'Built-in Corner Nook with Cabinet',
        description: 'A custom solution featuring open shelving on top and a closed cabinet below. Painted to match your room\'s trim for a built-in look. The cabinet provides hidden storage while the shelves display your favorite items.',
        image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
        pros: ['Custom appearance', 'Hidden storage', 'Adds value to home', 'Seamless integration'],
        cons: ['Most expensive option', 'Permanent installation', 'Requires professional carpenter'],
        priceRange: '$500 - $1200',
        whereToFind: 'Custom carpenter, Houzz Pro contractors'
      },
      {
        id: 9,
        title: 'Rotating Corner Shelf System',
        description: 'An innovative rotating carousel design that brings items to you. Features multiple tiers that spin smoothly on a central axis. Perfect for pantries, craft rooms, or home offices where you need easy access to many items.',
        image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
        pros: ['360-degree access', 'Maximizes corner space', 'Unique functionality', 'Easy to reach items'],
        cons: ['Complex installation', 'Limited weight per shelf', 'Higher price'],
        priceRange: '$160 - $280',
        whereToFind: 'The Container Store, Amazon, specialty storage retailers'
      },
      {
        id: 10,
        title: 'Minimalist Wire Corner Rack',
        description: 'A barely-there wire design that disappears into your decor. Made from black or gold-finished metal wire, this shelf is perfect for modern and Scandinavian interiors. The open wire design prevents dust accumulation.',
        image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
        pros: ['Ultra lightweight', 'Minimal visual impact', 'Easy to clean', 'Affordable'],
        cons: ['Lower weight capacity', 'May look flimsy', 'Limited to small items'],
        priceRange: '$25 - $45',
        whereToFind: 'Urban Outfitters, CB2, online design stores'
      }
    ],
    conclusion: 'Corner shelves are a game-changer for maximizing space and adding character to your home. Whether you prefer modern minimalism or rustic charm, there\'s a perfect corner shelf waiting to transform your unused space into a functional, beautiful feature.'
  };

  const scrollToItem = (index: number) => {
    if (itemRefs.current[index]) {
      itemRefs.current[index].scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
      setCurrentItem(index);
    }
  };

  const nextItem = () => {
    if (currentItem < article.items.length - 1) {
      scrollToItem(currentItem + 1);
    }
  };

  const prevItem = () => {
    if (currentItem > 0) {
      scrollToItem(currentItem - 1);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-amber-50">
      {/* Back Button */}
      <div className="bg-white border-b border-amber-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <button className="flex items-center gap-2 text-amber-800 hover:text-rose-600 transition-colors font-semibold">
            <ArrowLeft size={20} />
            Back to {article.category}
          </button>
        </div>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Badge */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 bg-rose-600 text-white px-4 py-2 rounded-full font-bold text-sm">
            <Tag size={16} />
            {article.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 mb-6 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
          {article.title}
        </h1>

        {/* Excerpt */}
        <p className="text-xl text-amber-700 mb-8 leading-relaxed">
          {article.excerpt}
        </p>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-6 pb-8 border-b border-amber-200 mb-8">
          <div className="flex items-center gap-3">
            <img
              src={article.author.image}
              alt={article.author.name}
              className="w-14 h-14 rounded-full border-3 border-rose-400"
            />
            <div>
              <p className="font-bold text-amber-900">{article.author.name}</p>
              <p className="text-sm text-amber-600">{article.author.bio}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm text-amber-600">
            <span className="flex items-center gap-1">
              <Calendar size={16} />
              {formatDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={16} />
              {article.readTime} min read
            </span>
            <span className="flex items-center gap-1">
              <Eye size={16} />
              {article.views.toLocaleString()} views
            </span>
          </div>
        </div>

        {/* Social Actions */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all shadow-lg ${
              liked 
                ? 'bg-rose-600 text-white' 
                : 'bg-white text-amber-900 border-2 border-amber-300 hover:border-rose-400'
            }`}
          >
            <Heart size={20} className={liked ? 'fill-white' : ''} />
            {liked ? 'Liked' : 'Like'} ({article.likes})
          </button>

          <button
            onClick={() => setSaved(!saved)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all shadow-lg ${
              saved 
                ? 'bg-amber-600 text-white' 
                : 'bg-white text-amber-900 border-2 border-amber-300 hover:border-amber-500'
            }`}
          >
            <Bookmark size={20} className={saved ? 'fill-white' : ''} />
            {saved ? 'Saved' : 'Save'}
          </button>

          <button className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-amber-300 hover:border-rose-400 text-amber-900 rounded-full font-bold transition-all shadow-lg">
            <Share2 size={20} />
            Share
          </button>
        </div>

        {/* Reading Mode Toggle */}
        <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-6 mb-12 border-2 border-amber-300">
          <p className="text-amber-900 font-semibold mb-3">Choose your reading experience:</p>
          <div className="flex gap-4">
            <button
              onClick={() => setReadingMode('swipe')}
              className={`flex-1 px-6 py-3 rounded-xl font-bold transition-all ${
                readingMode === 'swipe'
                  ? 'bg-rose-600 text-white shadow-lg'
                  : 'bg-white text-amber-900 hover:bg-amber-50'
              }`}
            >
              📱 Swipe Mode (One at a time)
            </button>
            <button
              onClick={() => setReadingMode('full')}
              className={`flex-1 px-6 py-3 rounded-xl font-bold transition-all ${
                readingMode === 'full'
                  ? 'bg-rose-600 text-white shadow-lg'
                  : 'bg-white text-amber-900 hover:bg-amber-50'
              }`}
            >
              📄 Full Article (See everything)
            </button>
          </div>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-12 border-2 border-amber-200">
          <p className="text-lg text-amber-800 leading-relaxed">
            {article.introduction}
          </p>
        </div>

        {/* Progress Indicator */}
        {readingMode === 'swipe' && (
          <div className="sticky top-20 z-30 bg-white rounded-full shadow-lg p-4 mb-8 border-2 border-amber-300">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-amber-900">
                Item {currentItem + 1} of {article.items.length}
              </span>
              <span className="text-sm text-amber-600">
                {Math.round(((currentItem + 1) / article.items.length) * 100)}% Complete
              </span>
            </div>
            <div className="w-full bg-amber-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-rose-500 to-rose-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentItem + 1) / article.items.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Listicle Items */}
        <div className="space-y-12">
          {article.items.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (itemRefs.current[index] = el)}
              className={`transition-all duration-500 ${
                readingMode === 'swipe' && index !== currentItem 
                  ? 'hidden' 
                  : 'block'
              }`}
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl border-2 border-amber-200 hover:shadow-2xl transition-all">
                {/* Number Badge */}
                <div className="bg-gradient-to-r from-rose-600 to-rose-700 text-white px-8 py-4">
                  <span className="text-6xl font-bold opacity-30">#{item.id}</span>
                </div>

                {/* Image */}
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-8">
                  <h2 className="text-3xl font-bold text-amber-900 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                    {item.title}
                  </h2>

                  <p className="text-lg text-amber-800 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Pros and Cons */}
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
                      <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                        <span className="text-2xl">✓</span> Pros
                      </h3>
                      <ul className="space-y-2">
                        {item.pros.map((pro, idx) => (
                          <li key={idx} className="text-green-700 text-sm flex items-start gap-2">
                            <span className="text-green-500 mt-1">•</span>
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                      <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                        <span className="text-2xl">✗</span> Cons
                      </h3>
                      <ul className="space-y-2">
                        {item.cons.map((con, idx) => (
                          <li key={idx} className="text-red-700 text-sm flex items-start gap-2">
                            <span className="text-red-500 mt-1">•</span>
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Price and Availability */}
                  <div className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-amber-700 mb-1">Price Range</p>
                        <p className="text-xl font-bold text-amber-900">{item.priceRange}</p>
                      </div>
                      <div>
                        <p className="text-sm text-amber-700 mb-1">Where to Find</p>
                        <p className="text-sm text-amber-900">{item.whereToFind}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation Buttons (Swipe Mode) */}
                {readingMode === 'swipe' && (
                  <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 border-t-2 border-amber-200">
                    <div className="flex gap-4">
                      {currentItem > 0 && (
                        <button
                          onClick={prevItem}
                          className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-amber-300 hover:border-amber-500 text-amber-900 rounded-full font-bold transition-all shadow-md hover:shadow-lg"
                        >
                          <ChevronUp size={24} />
                          Previous Item
                        </button>
                      )}
                      {currentItem < article.items.length - 1 && (
                        <button
                          onClick={nextItem}
                          className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white rounded-full font-bold transition-all shadow-lg hover:shadow-xl"
                        >
                          Next Item
                          <ChevronDown size={24} />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Conclusion */}
        <div className="mt-12 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-8 border-2 border-amber-300">
          <h2 className="text-2xl font-bold text-amber-900 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Final Thoughts
          </h2>
          <p className="text-lg text-amber-800 leading-relaxed">
            {article.conclusion}
          </p>
        </div>

        {/* Tags */}
        <div className="mt-8">
          <p className="text-sm text-amber-600 mb-3 font-semibold">Tagged with:</p>
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag, idx) => (
              <span
                key={idx}
                className="bg-white border-2 border-amber-300 hover:border-rose-500 text-amber-900 px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Comments Section */}
        <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg border-2 border-amber-200">
          <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center gap-2">
            <MessageCircle size={24} />
            Comments & Discussion
          </h3>
          <p className="text-amber-600 text-center py-8">
            Comments section coming soon...
          </p>
        </div>
      </article>
    </div>
  );
}