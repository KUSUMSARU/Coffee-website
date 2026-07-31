import React, { useState, useEffect } from 'react';
import { OfferCountdown } from '../types';
import { Gift, Sparkles, Copy, Check, Clock, Calendar } from 'lucide-react';

export const SpecialOfferSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Calculate time remaining until next Friday 8:00 AM
  const [timeLeft, setTimeLeft] = useState<OfferCountdown>({
    days: 2,
    hours: 14,
    minutes: 35,
    seconds: 42,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return { days: 6, hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('BOGOFRIDAY');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 bg-gradient-to-r from-[#2E2E2E] via-[#3d2a25] to-[#2E2E2E] text-white relative overflow-hidden border-y border-white/10">
      {/* Background Decorative Accent */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#D4A373]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Content Left */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4A373]/20 text-[#D4A373] text-xs font-semibold uppercase tracking-wider border border-[#D4A373]/30">
              <Gift className="w-4 h-4" />
              <span>Weekly Exclusive Perk</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Buy One Get One Free <br className="hidden sm:inline" />
              <span className="text-[#D4A373]">Every Friday</span>
            </h2>

            <p className="text-base text-white/80 font-light max-w-xl mx-auto lg:mx-0">
              Bring a friend or double up on your favorite espresso or cold brew. Order any handcrafted drink every Friday and receive a second drink of equal or lesser value completely free.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="claim-offer-btn"
                onClick={() => setModalOpen(true)}
                className="bg-[#D4A373] hover:bg-[#c39262] text-[#2E2E2E] font-bold text-base px-8 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5 text-[#4E342E]" />
                <span>Claim Offer Code</span>
              </button>

              <span className="text-xs text-white/60 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#D4A373]" />
                Valid in-store & online orders
              </span>
            </div>
          </div>

          {/* Countdown Clock Right */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="glass-card-dark p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl w-full max-w-md text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#D4A373] uppercase tracking-wider">
                <Clock className="w-4 h-4 animate-spin" style={{ animationDuration: '8s' }} />
                <span>Offer Unlocks In</span>
              </div>

              {/* Countdown Numbers */}
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-white block">
                    {String(timeLeft.days).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] uppercase text-white/60">Days</span>
                </div>

                <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-white block">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] uppercase text-white/60">Hours</span>
                </div>

                <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-white block">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] uppercase text-white/60">Mins</span>
                </div>

                <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-white block text-[#D4A373]">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] uppercase text-white/60">Secs</span>
                </div>
              </div>

              <div className="pt-2 text-xs text-white/70 italic">
                Pro tip: Add your favorite drinks to cart ahead of time!
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Claim Offer Code Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#F8F5F2] text-[#2E2E2E] rounded-3xl max-w-md w-full p-8 relative border border-white/80 shadow-2xl text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#4E342E] text-[#D4A373] flex items-center justify-center mx-auto shadow-lg">
              <Gift className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#D4A373]">Friday BOGO Pass</span>
              <h3 className="font-serif text-3xl font-bold text-[#2E2E2E] mt-1">Your BOGO Code</h3>
              <p className="text-xs text-gray-600 mt-2">
                Use this promo code at checkout or show it to our barista on Friday.
              </p>
            </div>

            {/* Promo Box */}
            <div className="bg-[#EBE5DF] p-4 rounded-2xl border border-dashed border-[#4E342E] flex items-center justify-between">
              <span className="font-mono text-2xl font-bold text-[#4E342E] tracking-widest">
                BOGOFRIDAY
              </span>
              <button
                id="copy-promo-code-btn"
                onClick={handleCopyCode}
                className="px-4 py-2 bg-[#4E342E] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 hover:bg-[#6D4C41] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#D4A373]" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <button
              onClick={() => setModalOpen(false)}
              className="w-full py-3 bg-[#D4A373] text-[#2E2E2E] rounded-xl font-bold hover:bg-[#c39262] transition-colors"
            >
              Done & Start Order
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
