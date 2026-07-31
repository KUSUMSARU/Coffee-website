import React, { useState } from 'react';
import { CoffeeItem } from '../types';
import { FEATURED_COFFEES } from '../data/coffeeData';
import { Star, ShoppingBag, Eye, Search, Sparkles, Filter, Check } from 'lucide-react';

interface FeaturedCoffeeSectionProps {
  onAddToCart: (item: CoffeeItem) => void;
  onQuickView: (item: CoffeeItem) => void;
}

export const FeaturedCoffeeSection: React.FC<FeaturedCoffeeSectionProps> = ({
  onAddToCart,
  onQuickView,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [addedItemId, setAddedItemId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'espresso', label: 'Espresso & Hot' },
    { id: 'cold', label: 'Cold Brews' },
    { id: 'specialty', label: 'Signature Specialty' },
    { id: 'bakery', label: 'Fresh Bakery' },
  ];

  const filteredCoffees = FEATURED_COFFEES.filter((coffee) => {
    const matchesCategory = selectedCategory === 'all' || coffee.category === selectedCategory;
    const matchesSearch =
      coffee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coffee.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coffee.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCartClick = (item: CoffeeItem) => {
    onAddToCart(item);
    setAddedItemId(item.id);
    setTimeout(() => {
      setAddedItemId(null);
    }, 1200);
  };

  return (
    <section id="menu" className="py-24 bg-[#F8F5F2] text-[#2E2E2E] relative overflow-hidden">
      {/* Background Decorative Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4A373]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4E342E]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4E342E]/10 text-[#4E342E] text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>Handcrafted Menu</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2E2E2E] leading-tight">
            Featured Specialty Creations
          </h2>
          <p className="text-base sm:text-lg text-[#6D4C41] font-light">
            Savor our meticulously extracted single-origin espressos, house-infused specialty lattes, and 24-hour nitrogen cold brews.
          </p>
        </div>

        {/* Controls: Search and Filter Tabs */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-black/5 shadow-sm">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`menu-cat-btn-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap flex items-center gap-2 ${
                  selectedCategory === cat.id
                    ? 'bg-[#4E342E] text-white shadow-md'
                    : 'bg-black/5 text-[#2E2E2E] hover:bg-black/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Field */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              id="coffee-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coffee or origin..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373] text-[#2E2E2E] placeholder-gray-400"
            />
          </div>
        </div>

        {/* Coffee Grid */}
        {filteredCoffees.length === 0 ? (
          <div className="text-center py-16 bg-white/50 rounded-2xl border border-black/5">
            <p className="text-gray-500 font-medium text-lg">No coffee items match your search filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-5 py-2 bg-[#4E342E] text-white rounded-xl text-sm font-medium"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredCoffees.map((coffee) => {
              const isJustAdded = addedItemId === coffee.id;
              return (
                <div
                  key={coffee.id}
                  id={`coffee-card-${coffee.id}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-black/5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between relative"
                >
                  {/* Badge: Popular / Origin Tag */}
                  {coffee.isPopular && (
                    <div className="absolute top-3 left-3 z-10 bg-[#D4A373] text-[#2E2E2E] text-[11px] font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#4E342E]" />
                      <span>Popular</span>
                    </div>
                  )}

                  {/* Image Container with Quick View Hover Overlay */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                    <img
                      src={coffee.image}
                      alt={coffee.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />

                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
                      <button
                        id={`quick-view-btn-${coffee.id}`}
                        onClick={() => onQuickView(coffee)}
                        className="bg-white text-[#2E2E2E] p-3 rounded-full shadow-lg hover:bg-[#D4A373] transition-colors duration-200 transform translate-y-2 group-hover:translate-y-0"
                        title="Quick View & Customize"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Card Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Origin & Rating */}
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                        <span className="font-medium text-[#6D4C41] bg-[#F8F5F2] px-2.5 py-0.5 rounded-md border border-black/5">
                          {coffee.origin}
                        </span>
                        <div className="flex items-center gap-1 text-amber-600 font-semibold">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                          <span>{coffee.rating}</span>
                          <span className="text-gray-400 font-normal">({coffee.reviewCount})</span>
                        </div>
                      </div>

                      {/* Coffee Title */}
                      <h3 className="font-serif text-xl font-bold text-[#2E2E2E] group-hover:text-[#4E342E] transition-colors mb-2">
                        {coffee.name}
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-gray-600 line-clamp-2 mb-3 leading-relaxed">
                        {coffee.description}
                      </p>

                      {/* Tasting Notes Chips */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {coffee.notes.map((note, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-medium"
                          >
                            • {note}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price and Add to Cart Action */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between mt-auto">
                      <div>
                        <span className="text-xs text-gray-400 block">Price</span>
                        <span className="font-serif text-xl font-bold text-[#4E342E]">
                          Rs. {coffee.price}
                        </span>
                      </div>

                      <button
                        id={`add-to-cart-btn-${coffee.id}`}
                        onClick={() => handleAddToCartClick(coffee)}
                        className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center gap-2 shadow-sm ${
                          isJustAdded
                            ? 'bg-emerald-600 text-white scale-105'
                            : 'bg-[#4E342E] hover:bg-[#6D4C41] text-white hover:shadow-md'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-4 h-4 text-white" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 text-[#D4A373]" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
