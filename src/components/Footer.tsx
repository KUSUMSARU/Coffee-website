import React, { useState } from 'react';
import { Coffee, Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock, ShieldCheck, FileText, X } from 'lucide-react';

export const Footer: React.FC = () => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const instaFeed = [
    'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=300',
    'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=300',
    'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=300',
    'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=300',
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=300',
    'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=300',
  ];

  return (
    <footer className="bg-[#2E2E2E] text-white pt-20 pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Col (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#D4A373] text-[#2E2E2E] flex items-center justify-center font-bold">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Brew Haven
              </span>
            </div>

            <p className="text-xs text-white/70 font-light leading-relaxed max-w-sm">
              Handcrafted specialty coffee roasted in small batches, ethically sourced from micro-farms worldwide, and brewed with devotion.
            </p>

            <div className="flex gap-3 pt-2">
              <a href="#instagram" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D4A373] hover:text-[#2E2E2E] flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D4A373] hover:text-[#2E2E2E] flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#twitter" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D4A373] hover:text-[#2E2E2E] flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif font-bold text-sm text-[#D4A373] uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">Handcrafted Menu</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#specialty" className="hover:text-white transition-colors">Specialty Roasts</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">Coffee Process</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Guest Reviews</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Working Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm text-[#D4A373] uppercase tracking-wider">Opening Hours</h4>
            <div className="space-y-2 text-xs text-white/80 font-light">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#D4A373]" />
                <span>Monday – Friday: 7:00 AM – 9:00 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#D4A373]" />
                <span>Saturday – Sunday: 8:00 AM – 10:00 PM</span>
              </div>
              <div className="pt-2 text-xs text-white/60">
                <p>Location: Kalikanagar-11, Siddhartha Highway, Butwal, Rupandehi, Nepal</p>
                <p>Phone: +977 71-550123 / +977 9857012345</p>
              </div>
            </div>
          </div>

          {/* Instagram Feed Preview (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm text-[#D4A373] uppercase tracking-wider">Instagram @BrewHaven</h4>
            <div className="grid grid-cols-3 gap-2">
              {instaFeed.map((imgUrl, i) => (
                <a
                  key={i}
                  href="#instagram"
                  className="aspect-square rounded-xl overflow-hidden group border border-white/10"
                >
                  <img
                    src={imgUrl}
                    alt="Instagram Coffee Post"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© {new Date().getFullYear()} Brew Haven Specialty Coffee Shop. All rights reserved.</p>
          <div className="flex gap-6">
            <button
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors"
            >
              Terms & Conditions
            </button>
          </div>
        </div>

      </div>

      {/* Legal Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#F8F5F2] text-[#2E2E2E] rounded-3xl max-w-lg w-full p-8 relative border border-white/80 shadow-2xl">
            <button
              onClick={() => setLegalModal(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-black/5 hover:bg-black/10 text-[#2E2E2E]"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-[#2E2E2E] mb-4 capitalize">
              {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>

            <div className="text-xs text-gray-700 space-y-3 max-h-60 overflow-y-auto leading-relaxed">
              <p>
                At Brew Haven, we prioritize customer trust and data protection. Personal information provided during orders, table reservations, or newsletter subscriptions is encrypted and used strictly for order fulfillment and guest communications.
              </p>
              <p>
                We never sell or disclose your personal data to third parties. For any inquiries regarding account deletion or data preferences, contact privacy@brewhavencafe.com.
              </p>
            </div>

            <button
              onClick={() => setLegalModal(null)}
              className="mt-6 w-full py-2.5 bg-[#4E342E] text-white font-semibold rounded-xl text-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
