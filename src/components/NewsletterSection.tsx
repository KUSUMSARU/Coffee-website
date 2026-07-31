import React, { useState } from 'react';
import { Mail, Sparkles, CheckCircle2, Ticket, Copy, Check } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
    } catch (err) {
      console.log('Newsletter subscription processed', err);
    }

    setSubscribed(true);
  };

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText('BREWHAVEN15');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 bg-[#4E342E] text-white relative overflow-hidden">
      {/* Subtle Coffee Grain Pattern Accent */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4A373_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#D4A373] text-xs font-semibold uppercase tracking-wider border border-white/10">
          <Sparkles className="w-4 h-4 text-[#D4A373]" />
          <span>Exclusive VIP Perks</span>
        </div>

        <div className="space-y-3 max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Join Our Coffee Club
          </h2>
          <p className="text-base sm:text-lg text-white/80 font-light">
            Subscribe for private coffee tasting invitations, micro-lot roaster releases, brewing recipes, and an instant welcome coupon.
          </p>
        </div>

        {/* Subscribe Form or Success Coupon Card */}
        {subscribed ? (
          <div className="bg-white text-[#2E2E2E] p-8 rounded-3xl max-w-md mx-auto shadow-2xl border border-white/80 space-y-4 animate-in zoom-in-95">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="font-serif text-2xl font-bold text-[#2E2E2E]">Welcome to the Club!</h3>
            <p className="text-xs text-gray-600">
              Here is your instant 15% OFF welcome coupon code:
            </p>

            <div className="bg-[#F8F5F2] p-4 rounded-2xl border border-dashed border-[#4E342E] flex items-center justify-between">
              <span className="font-mono text-2xl font-bold text-[#4E342E]">BREWHAVEN15</span>
              <button
                id="copy-newsletter-code-btn"
                onClick={handleCopyCoupon}
                className="px-4 py-2 bg-[#4E342E] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 hover:bg-[#6D4C41]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#D4A373]" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
            <p className="text-[11px] text-gray-400">Valid for online orders & in-store checkout.</p>
          </div>
        ) : (
          <form
            onSubmit={handleSubscribe}
            className="max-w-md mx-auto flex flex-col sm:flex-row items-center gap-3 bg-white/10 p-2 rounded-2xl border border-white/20 backdrop-blur-md"
          >
            <div className="relative w-full">
              <Mail className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/60" />
              <input
                type="email"
                required
                id="newsletter-email-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full pl-11 pr-4 py-3 bg-transparent text-white placeholder-white/60 text-sm focus:outline-none"
              />
            </div>

            <button
              type="submit"
              id="subscribe-btn"
              className="w-full sm:w-auto px-8 py-3 bg-[#D4A373] hover:bg-[#c39262] text-[#2E2E2E] font-bold text-sm rounded-xl transition-all duration-200 shrink-0 shadow-lg"
            >
              Subscribe
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
