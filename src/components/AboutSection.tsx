import React, { useState } from 'react';
import { Heart, Compass, ShieldCheck, Sparkles, X, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="about" className="py-24 bg-[#F8F5F2] text-[#2E2E2E] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image Gallery Visual Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=900"
                alt="Brew Haven Roastery and Coffee Lounge Interior"
                className="w-full h-[480px] sm:h-[560px] object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Inset Badge Overlay */}
            <div className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:right-6 z-20 glass-card p-5 rounded-2xl border border-white/80 shadow-xl max-w-xs hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#4E342E] text-[#D4A373] flex items-center justify-center font-serif text-xl font-bold">
                  100%
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#2E2E2E]">Ethically Sourced</h4>
                  <p className="text-xs text-gray-500">Direct trade with 14 micro-farms</p>
                </div>
              </div>
            </div>

            {/* Back Accent Shape */}
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-[#D4A373]/40 rounded-3xl -z-0 hidden sm:block" />
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4E342E]/10 text-[#4E342E] text-xs font-semibold tracking-wider uppercase">
              <Compass className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Our Story & Philosophy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2E2E2E] leading-tight">
              Every Cup Tells a Story
            </h2>

            <p className="text-base sm:text-lg text-[#6D4C41] font-light leading-relaxed">
              Founded in Kalikanagar, Butwal, Brew Haven was born from a passion to showcase the rich, organic, high-altitude coffee grown in Nepal's serene Himalayan valleys.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
              From the misty mountain slopes of Gulmi, Ilam, Syangja, and Palpa to our state-of-the-art roastery in Kalikanagar (Butwal), every step of our process honors local mountain farmers and the art of precision roasting.
            </p>

            {/* Value Highlights */}
            <div className="grid grid-cols-2 gap-4 py-2">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#D4A373] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-[#2E2E2E]">Fair Direct Trade</h4>
                  <p className="text-xs text-gray-500">We pay Nepali coffee farmers 50% above market price.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Heart className="w-5 h-5 text-[#D4A373] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-[#2E2E2E]">Kalikanagar Roastery</h4>
                  <p className="text-xs text-gray-500">Weekly micro-batch air roasting for peak freshness.</p>
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="pt-4">
              <button
                id="about-learn-more-btn"
                onClick={() => setModalOpen(true)}
                className="bg-[#4E342E] hover:bg-[#6D4C41] text-white font-semibold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2 text-sm"
              >
                <Sparkles className="w-4 h-4 text-[#D4A373]" />
                <span>Learn Our Full Story</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Story Detail Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#F8F5F2] rounded-3xl max-w-2xl w-full p-8 relative border border-white/80 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              id="close-about-modal-btn"
              onClick={() => setModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-black/5 hover:bg-black/10 text-[#2E2E2E]"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-semibold uppercase tracking-wider text-[#D4A373]">Brew Haven Journey</span>
            <h3 className="font-serif text-3xl font-bold text-[#2E2E2E] mt-1 mb-4">
              From High-Altitude Farms to Your Hands
            </h3>

            <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
              <p>
                At Brew Haven, we believe that extraordinary coffee is not manufactured — it is nurtured. Our sourcing team travels annually to remote micro-lots in East Africa, Central America, and South America to meet directly with smallholder farmers.
              </p>
              <p>
                By cutting out middlemen, we ensure that farmers receive true premium compensation for their labor, encouraging organic farming practices, biodiversity preservation, and sustainable community investment.
              </p>

              <div className="bg-white p-5 rounded-2xl border border-black/5 my-4 space-y-2">
                <h4 className="font-bold text-[#4E342E] text-base">Our 3 Core Pillars</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-800">
                    <CheckCircle2 className="w-4 h-4 text-[#D4A373]" />
                    <span>Radical Transparency in Farm Pricing & Origin Traceability</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-800">
                    <CheckCircle2 className="w-4 h-4 text-[#D4A373]" />
                    <span>Scientific Air Roasting for Clean, Unburnt Fruit & Floral Aromatics</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-800">
                    <CheckCircle2 className="w-4 h-4 text-[#D4A373]" />
                    <span>Warm, Inclusive Hospitality & Community Gathering Spaces</span>
                  </div>
                </div>
              </div>

              <p>
                Whether you drop by for a quick espresso shot or spend an afternoon sipping a Japanese pour-over, you are part of a global chain of appreciation for artisan coffee.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-black/10 flex justify-end">
              <button
                onClick={() => setModalOpen(false)}
                className="bg-[#4E342E] text-white px-6 py-2.5 rounded-xl font-semibold text-sm"
              >
                Close Story
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
