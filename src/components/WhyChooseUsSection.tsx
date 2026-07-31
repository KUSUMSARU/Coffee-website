import React from 'react';
import { WHY_CHOOSE_US } from '../data/coffeeData';
import { Flame, Award, Leaf, Truck, Sparkles, Coffee } from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bean':
        return <Flame className="w-6 h-6 text-[#D4A373]" />;
      case 'Award':
        return <Award className="w-6 h-6 text-[#D4A373]" />;
      case 'Leaf':
        return <Leaf className="w-6 h-6 text-[#D4A373]" />;
      case 'Truck':
        return <Truck className="w-6 h-6 text-[#D4A373]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#D4A373]" />;
      case 'Coffee':
        return <Coffee className="w-6 h-6 text-[#D4A373]" />;
      default:
        return <Coffee className="w-6 h-6 text-[#D4A373]" />;
    }
  };

  return (
    <section id="specialty" className="py-24 bg-[#EBE5DF] text-[#2E2E2E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#6D4C41]">
            Our Commitment to Excellence
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2E2E2E]">
            Why Coffee Lovers Choose Brew Haven
          </h2>
          <p className="text-base sm:text-lg text-[#6D4C41] font-light">
            We don’t just serve coffee — we craft unforgettable sensory experiences through unmatched devotion to bean origin, science, and hospitality.
          </p>
        </div>

        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="glass-card p-8 rounded-3xl hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-white/80 group flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#4E342E] flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
                  {getIcon(item.icon)}
                </div>
                <h3 className="font-serif text-xl font-bold text-[#2E2E2E] mb-3 group-hover:text-[#4E342E] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/5 text-xs text-[#6D4C41] font-medium flex items-center gap-1">
                <span>Learn standards</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
