import React from 'react';
import appMockupImg from '../assets/images/app_mockup_phone_1785516868553.jpg';
import { Smartphone, QrCode, Sparkles, CheckCircle2, Apple, Play } from 'lucide-react';

export const MobileAppSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#EBE5DF] text-[#2E2E2E] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-8 sm:p-14 rounded-3xl border border-white/80 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative overflow-hidden">
          
          {/* Left Text & Action Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4E342E]/10 text-[#4E342E] text-xs font-semibold uppercase tracking-wider">
              <Smartphone className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Mobile Ordering App</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2E2E2E] leading-tight">
              Skip the Line. <br />
              Order Ahead on the Brew Haven App.
            </h2>

            <p className="text-base text-[#6D4C41] font-light leading-relaxed">
              Customize your roast, milk choice, and temperature settings right from your phone. Earn 10 Haven Rewards points for every dollar spent and unlock free artisan pastries.
            </p>

            {/* App Features Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-sm font-medium text-gray-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Contactless Mobile Checkout</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-gray-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Live Barista Extraction Tracker</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-gray-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Instant BOGO Friday Perks</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-gray-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Custom Drink Recipe Saver</span>
              </div>
            </div>

            {/* Store Download Buttons & QR Code */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-6">
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                {/* App Store Button */}
                <a
                  href="#download-app"
                  id="app-store-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Brew Haven iOS app download link triggered!');
                  }}
                  className="bg-[#2E2E2E] hover:bg-[#4E342E] text-white px-5 py-3 rounded-2xl flex items-center gap-3 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105"
                >
                  <Apple className="w-7 h-7 text-white fill-white" />
                  <div className="text-left">
                    <span className="text-[10px] uppercase block text-gray-300">Download on the</span>
                    <span className="text-sm font-bold block leading-none font-serif">App Store</span>
                  </div>
                </a>

                {/* Google Play Button */}
                <a
                  href="#download-app"
                  id="google-play-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Brew Haven Android app download link triggered!');
                  }}
                  className="bg-[#2E2E2E] hover:bg-[#4E342E] text-white px-5 py-3 rounded-2xl flex items-center gap-3 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105"
                >
                  <Play className="w-6 h-6 text-emerald-400 fill-emerald-400" />
                  <div className="text-left">
                    <span className="text-[10px] uppercase block text-gray-300">Get it on</span>
                    <span className="text-sm font-bold block leading-none font-serif">Google Play</span>
                  </div>
                </a>
              </div>

              {/* QR Code Mini Card */}
              <div className="hidden xl:flex items-center gap-3 p-3 bg-white rounded-2xl border border-black/5 shadow-sm">
                <div className="w-12 h-12 bg-[#2E2E2E] rounded-xl flex items-center justify-center text-[#D4A373]">
                  <QrCode className="w-8 h-8" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-[#2E2E2E] block">Scan to Install</span>
                  <span className="text-[10px] text-gray-500">iOS & Android</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Phone Mockup Visual */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#D4A373]/40 to-[#4E342E]/30 rounded-[40px] blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />
              <div className="relative w-64 sm:w-72 rounded-[36px] overflow-hidden border-8 border-[#2E2E2E] shadow-2xl bg-[#2E2E2E]">
                <img
                  src={appMockupImg}
                  alt="Brew Haven Mobile App Ordering Interface"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
