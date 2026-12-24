'use client';

import Image from 'next/image';
import { useState } from 'react';
import { categories, photos } from './photos';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? photos
    : photos.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-white py-20 px-4 md:px-8">
      <section className="max-w-7xl mx-auto">
        <h1 className="text-4xl text-black font-bold mb-4">Our Portfolio</h1>
        <p className="text-gray-600 mb-12 text-lg">
          Explore our collection of beautiful moments we've captured
        </p>

        {/* Filter Buttons */}
        <div className="flex gap-3 mb-12 flex-wrap">
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'border border-blue-300 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:border-blue-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((photo) => (
            <div
              key={photo.id}
              className="aspect-square rounded-lg bg-gray-200 overflow-hidden hover:shadow-lg transition cursor-pointer relative"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 25vw"
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
