'use client';
import React, { useState } from 'react';
import { Search, Clock, Eye, Bookmark, Share2, Heart, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function CategoryBlogPage() {
  const [searchQuery, setSearchQuery] = useState('');

  // This would come from Sanity CMS - dummy data for now
  const categoryInfo = {
    name: 'Living Room',
    slug: 'living-room',
    description: 'Discover inspiring living room ideas, wooden furniture guides, and decor tips to transform your space into a cozy sanctuary.',
    articleCount: 24
  };

  // Dummy articles - will come from Sanity CMS query
  const articles = [
    {
      id: 1,
      title: '10 Rustic Coffee Table Ideas That Will Transform Your Living Room',
      excerpt: 'Discover stunning rustic coffee tables that add warmth and character to your living space. From reclaimed wood to modern farmhouse styles...',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      author: 'Emma Woods',
      authorImage: 'https://i.pravatar.cc/150?img=1',
      publishedAt: '2024-11-05',
      readTime: 8,
      views: 2341,
      likes: 456,
      saves: 189,
      tags: ['Coffee Tables', 'Rustic', 'DIY'],
      featured: true
    },
    {
      id: 2,
      title: 'How to Choose the Perfect Wooden Sofa for Small Spaces',
      excerpt: 'Space-saving wooden sofa designs that don\'t compromise on style. Learn the secrets to maximizing comfort in compact living rooms...',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      author: 'James Carter',
      authorImage: 'https://i.pravatar.cc/150?img=12',
      publishedAt: '2024-11-03',
      readTime: 6,
      views: 1892,
      likes: 312,
      saves: 145,
      tags: ['Sofas', 'Small Spaces', 'Guide'],
      featured: false
    },
    {
      id: 3,
      title: 'Floating Shelves Installation Guide: Step by Step',
      excerpt: 'Complete tutorial on installing floating wooden shelves like a pro. Tools, techniques, and tips for a perfect finish every time...',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      author: 'Sophie Miller',
      authorImage: 'https://i.pravatar.cc/150?img=5',
      publishedAt: '2024-11-01',
      readTime: 12,
      views: 3567,
      likes: 689,
      saves: 423,
      tags: ['Shelving', 'DIY', 'Tutorial'],
      featured: false
    },
    {
      id: 4,
      title: 'Modern vs Rustic: Finding Your Living Room Style',
      excerpt: 'Explore the differences between modern and rustic wooden furniture styles and how to blend them for a unique look...',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      author: 'Michael Brown',
      authorImage: 'https://i.pravatar.cc/150?img=8',
      publishedAt: '2024-10-28',
      readTime: 10,
      views: 2156,
      likes: 398,
      saves: 201,
      tags: ['Style Guide', 'Modern', 'Rustic'],
      featured: false
    },
    {
      id: 5,
      title: 'Best Wood Types for Living Room Furniture: A Complete Guide',
      excerpt: 'Oak, walnut, pine, or teak? Learn which wood species work best for different furniture pieces and budgets...',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      author: 'Emma Woods',
      authorImage: 'https://i.pravatar.cc/150?img=1',
      publishedAt: '2024-10-25',
      readTime: 15,
      views: 4231,
      likes: 823,
      saves: 567,
      tags: ['Wood Types', 'Guide', 'Materials'],
      featured: true
    },
    {
      id: 6,
      title: 'TV Stand Styling: 7 Ways to Make It Look Amazing',
      excerpt: 'Transform your TV stand from boring to beautiful with these simple styling tricks and decor ideas...',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      author: 'Lisa Anderson',
      authorImage: 'https://i.pravatar.cc/150?img=9',
      publishedAt: '2024-10-22',
      readTime: 7,
      views: 1678,
      likes: 289,
      saves: 134,
      tags: ['TV Stand', 'Styling', 'Decor'],
      featured: false
    },
    {
      id: 7,
      title: 'Creating a Cozy Reading Nook with Wooden Furniture',
      excerpt: 'Design the perfect reading corner in your living room using wooden chairs, shelves, and accessories...',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      author: 'David Wilson',
      authorImage: 'https://i.pravatar.cc/150?img=13',
      publishedAt: '2024-10-20',
      readTime: 9,
      views: 2890,
      likes: 456,
      saves: 312,
      tags: ['Reading Nook', 'Cozy', 'Design'],
      featured: false
    },
    {
      id: 8,
      title: 'Wooden Accent Walls: Ideas and Installation Tips',
      excerpt: 'Add texture and warmth to your living room with a stunning wooden accent wall. Complete guide with photos...',
      image: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      author: 'Sophie Miller',
      authorImage: 'https://i.pravatar.cc/150?img=5',
      publishedAt: '2024-10-18',
      readTime: 11,
      views: 3124,
      likes: 612,
      saves: 389,
      tags: ['Accent Wall', 'DIY', 'Installation'],
      featured: false
    }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-amber-50">
      {/* Category Header */}
      <div className="bg-gradient-to-r from-amber-800 to-amber-950 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-rose-600 rounded-full flex items-center justify-center">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-amber-200 text-sm font-semibold uppercase tracking-wide">Category</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold" style={{ fontFamily: 'Georgia, serif' }}>
                {categoryInfo.name}
              </h1>
            </div>
          </div>
          <p className="text-xl text-amber-100 max-w-3xl mb-6">
            {categoryInfo.description}
          </p>
          <div className="flex items-center gap-6 text-amber-200">
            <span className="flex items-center gap-2">
              <span className="font-bold text-2xl text-white">{categoryInfo.articleCount}</span>
              Articles
            </span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="sticky top-0 z-40 bg-white shadow-md border-b-2 border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="relative max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search articles in this category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-amber-50 border-2 border-amber-300 rounded-full text-amber-900 placeholder-amber-400 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200 transition-all text-lg"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-600" size={24} />
          </div>
        </div>
      </div>

      {/* Pinterest-style Masonry Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Articles Banner */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-amber-900 mb-6 flex items-center gap-2" style={{ fontFamily: 'Georgia, serif' }}>
            <span className="w-1 h-8 bg-rose-600"></span>
            Featured Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.filter(a => a.featured).map((article) => (
              <div
                key={article.id}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  {/* Featured Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-rose-600 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                      <TrendingUp size={14} />
                      Featured
                    </span>
                  </div>
                  
                  {/* Quick Actions */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="bg-white/90 hover:bg-rose-600 hover:text-white p-2 rounded-full shadow-lg transition-all">
                      <Bookmark size={18} />
                    </button>
                    <button className="bg-white/90 hover:bg-rose-600 hover:text-white p-2 rounded-full shadow-lg transition-all">
                      <Share2 size={18} />
                    </button>
                  </div>

                  {/* Title Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-amber-200 transition-colors" style={{ fontFamily: 'Georgia, serif' }}>
                      {article.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-amber-700 mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {article.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-semibold">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Author and Stats */}
                  <div className="flex items-center justify-between pt-4 border-t border-amber-200">
                    <div className="flex items-center gap-3">
                      <img
                        src={article.authorImage}
                        alt={article.author}
                        className="w-10 h-10 rounded-full border-2 border-rose-400"
                      />
                      <div>
                        <p className="font-semibold text-amber-900 text-sm">{article.author}</p>
                        <p className="text-xs text-amber-600">{formatDate(article.publishedAt)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-amber-600">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {article.readTime} min
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye size={14} />
                        {article.views.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Articles - Pinterest Masonry Layout */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-amber-900 mb-6 flex items-center gap-2" style={{ fontFamily: 'Georgia, serif' }}>
            <span className="w-1 h-8 bg-rose-600"></span>
            All Articles
          </h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {articles.filter(a => !a.featured).map((article) => (
            <div
              key={article.id}
              className="break-inside-avoid group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 mb-6"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  style={{ height: `${200 + Math.random() * 150}px` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Hover Actions */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="bg-white/90 hover:bg-rose-600 hover:text-white p-2 rounded-full shadow-lg transition-all">
                    <Heart size={16} />
                  </button>
                  <button className="bg-white/90 hover:bg-rose-600 hover:text-white p-2 rounded-full shadow-lg transition-all">
                    <Bookmark size={16} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-amber-900 mb-2 group-hover:text-rose-600 transition-colors line-clamp-2" style={{ fontFamily: 'Georgia, serif' }}>
                  {article.title}
                </h3>
                
                <p className="text-sm text-amber-700 mb-3 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {article.tags.slice(0, 2).map((tag, idx) => (
                    <span key={idx} className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Author and Meta */}
                <div className="flex items-center justify-between pt-3 border-t border-amber-200">
                  <div className="flex items-center gap-2">
                    <img
                      src={article.authorImage}
                      alt={article.author}
                      className="w-8 h-8 rounded-full border-2 border-amber-300"
                    />
                    <div>
                      <p className="font-semibold text-amber-900 text-xs">{article.author}</p>
                      <p className="text-xs text-amber-600">{formatDate(article.publishedAt)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-amber-600">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {article.readTime}m
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye size={12} />
                      {(article.views / 1000).toFixed(1)}k
                    </span>
                  </div>
                </div>

                {/* Read Button */}
               <Link href={"blog/" + article.id}>
                <button className="w-full mt-4 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white py-2.5 rounded-full font-bold text-sm shadow-md hover:shadow-lg transform hover:scale-105 transition-all">
                  Read Article
                </button>
               </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <button className="bg-white hover:bg-amber-50 border-2 border-amber-300 hover:border-rose-500 text-amber-900 px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
            Load More Articles
          </button>
        </div>
      </div>
    </div>
  );
}