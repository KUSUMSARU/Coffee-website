import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/coffeeData';
import { GalleryItem } from '../types';
import { Camera, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Gallery' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'desserts', label: 'Desserts & Pastries' },
    { id: 'interior', label: 'Interior Lounge' },
    { id: 'baristas', label: 'Baristas in Action' },
    { id: 'latte_art', label: 'Latte Art' },
  ];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const handlePrevItem = () => {
    if (selectedItemIndex === null) return;
    setSelectedItemIndex(
      selectedItemIndex === 0 ? filteredItems.length - 1 : selectedItemIndex - 1
    );
  };

  const handleNextItem = () => {
    if (selectedItemIndex === null) return;
    setSelectedItemIndex((selectedItemIndex + 1) % filteredItems.length);
  };

  return (
    <section id="gallery" className="py-24 bg-[#F8F5F2] text-[#2E2E2E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4E342E]/10 text-[#4E342E] text-xs font-semibold tracking-wider uppercase">
            <Camera className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>Visual Atmosphere</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2E2E2E]">
            Inside Brew Haven
          </h2>
          <p className="text-base text-[#6D4C41] font-light">
            Explore our sanctuary of warm wood, golden sunlight, silky latte rosettes, and freshly baked French pastries.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`gallery-cat-btn-${cat.id}`}
              onClick={() => {
                setActiveCategory(cat.id);
                setSelectedItemIndex(null);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-[#4E342E] text-white shadow-md'
                  : 'bg-white text-[#2E2E2E] hover:bg-black/5 border border-black/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              id={`gallery-item-${item.id}`}
              onClick={() => setSelectedItemIndex(index)}
              className="group relative rounded-2xl overflow-hidden shadow-md cursor-pointer aspect-[4/3] bg-gray-200 border border-black/5"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />

              {/* Hover Dark Overlay with Details */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] uppercase tracking-wider text-[#D4A373] font-semibold">
                    {item.category.replace('_', ' ')}
                  </span>
                  <div className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
                <h4 className="font-serif text-lg font-bold text-white">{item.title}</h4>
                <p className="text-xs text-white/80 line-clamp-1 font-light mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItemIndex !== null && filteredItems[selectedItemIndex] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in">
          <button
            id="close-lightbox-btn"
            onClick={() => setSelectedItemIndex(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white z-50"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={handlePrevItem}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white z-50"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNextItem}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white z-50"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center space-y-4">
            <img
              src={filteredItems[selectedItemIndex].imageUrl}
              alt={filteredItems[selectedItemIndex].title}
              className="max-h-[70vh] w-auto max-w-full rounded-2xl shadow-2xl object-contain border border-white/10"
              referrerPolicy="no-referrer"
            />

            <div className="text-center text-white space-y-1">
              <span className="text-xs text-[#D4A373] uppercase tracking-wider font-semibold">
                {filteredItems[selectedItemIndex].category.replace('_', ' ')}
              </span>
              <h3 className="font-serif text-2xl font-bold">
                {filteredItems[selectedItemIndex].title}
              </h3>
              <p className="text-sm text-white/80 font-light max-w-xl mx-auto">
                {filteredItems[selectedItemIndex].description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
