import React from 'react';
import { Coffee, ArrowDown, Award, Users, Flame, Star, ShoppingBag, ArrowRight } from 'lucide-react';
import heroBgImg from '../assets/images/hero_coffee_bg_1785516853814.jpg';

interface HeroSectionProps {
  onOrderNow: () => void;
  onViewMenu: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOrderNow, onViewMenu }) => {
  const stats = [
    { value: '15+', label: 'Years Experience', icon: Award },
    { value: '50+', label: 'Coffee Blends', icon: Flame },
    { value: '30K+', label: 'Happy Customers', icon: Users },
    { value: '★ Top 1', label: 'Award Winning', icon: Star },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#2E2E2E] text-white"
    >
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBgImg}
          alt="Freshly brewed specialty coffee at Brew Haven"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Soft gradient and vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2E2E2E] via-transparent to-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Content (Left 7 Cols) */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-8">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#D4A373] text-sm font-medium tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#D4A373] animate-ping" />
              <span>100% Himalayan Organic Arabica</span>
              <span className="text-xs opacity-60">|</span>
              <span className="text-white/90">Kalikanagar, Butwal</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.12]">
              Crafted in <span className="italic text-[#D4A373] font-normal">Nepal</span>, <br className="hidden sm:inline" />
              Brewed to <span className="underline decoration-[#D4A373]/50 underline-offset-8">Perfection</span>.
            </h1>

            {/* Subheading / Description */}
            <p className="text-lg sm:text-xl text-white/85 max-w-2xl font-light leading-relaxed">
              Experience handcrafted specialty coffee made from shade-grown Nepali Arabica beans (Gulmi & Ilam), micro-roasted weekly in Jhamsikhel, and precision brewed by certified baristas.
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-order-now-btn"
                onClick={onOrderNow}
                className="bg-[#D4A373] hover:bg-[#c49262] text-[#2E2E2E] font-semibold text-base sm:text-lg px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center gap-3 group"
              >
                <ShoppingBag className="w-5 h-5 text-[#4E342E]" />
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-view-menu-btn"
                onClick={onViewMenu}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md font-medium text-base sm:text-lg px-8 py-4 rounded-full transition-all duration-300 hover:border-white/60 flex items-center gap-2"
              >
                <Coffee className="w-5 h-5 text-[#D4A373]" />
                <span>View Menu</span>
              </button>
            </div>

            {/* Hero Statistics Bar */}
            <div className="w-full pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, idx) => {
                const IconComp = stat.icon;
                return (
                  <div key={idx} className="flex flex-col">
                    <div className="flex items-center gap-1.5 text-[#D4A373]">
                      <IconComp className="w-4 h-4" />
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-white">{stat.value}</span>
                    </div>
                    <span className="text-xs sm:text-sm text-white/70 font-light mt-0.5">{stat.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Floating Cup Visual Feature (Right 5 Cols) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative group">
              {/* Outer Decorative Glow Ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#D4A373]/30 via-[#6D4C41]/20 to-transparent blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Floating Cup Container with Glassmorphism Badge */}
              <div className="relative glass-card-dark p-6 sm:p-8 rounded-3xl border border-white/15 shadow-2xl animate-float max-w-sm sm:max-w-md">
                
                {/* Simulated Steam Visual Effect */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 pointer-events-none z-20">
                  <div className="w-1.5 h-12 bg-white/40 rounded-full animate-steam-1 blur-[1px]" />
                  <div className="w-2 h-14 bg-white/50 rounded-full animate-steam-2 blur-[1px]" />
                  <div className="w-1.5 h-10 bg-white/30 rounded-full animate-steam-3 blur-[1px]" />
                </div>

                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=800"
                    alt="Artisan Caramel Latte with swan rosette latte art"
                    className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-[#4E342E]/90 backdrop-blur-md text-[#D4A373] text-xs font-semibold px-3 py-1 rounded-full border border-white/10 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#D4A373]" />
                    <span>4.98 / 5.0</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[#D4A373] text-xs font-medium uppercase tracking-wider">Today's Special Highlight</span>
                    <h3 className="font-serif text-xl font-bold text-white">Himalayan Gur Caramel Latte</h3>
                    <p className="text-xs text-white/70">Organic jaggery, double Gulmi espresso & oat milk</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-[#D4A373] font-serif">Rs. 380</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#menu"
        id="hero-scroll-indicator"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-white/60 hover:text-white transition-colors duration-200 cursor-pointer"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById('menu');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="text-xs font-medium uppercase tracking-widest text-[#D4A373]">Discover Menu</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
};
