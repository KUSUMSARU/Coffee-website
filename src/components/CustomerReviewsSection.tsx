import React, { useState, useEffect } from 'react';
import { CUSTOMER_REVIEWS } from '../data/coffeeData';
import { CustomerReview } from '../types';
import { Star, Quote, ChevronLeft, ChevronRight, PenTool, CheckCircle, X } from 'lucide-react';

export const CustomerReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<CustomerReview[]>(CUSTOMER_REVIEWS);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [writeModalOpen, setWriteModalOpen] = useState<boolean>(false);

  // Form state
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newFavorite, setNewFavorite] = useState('Velvet Cappuccino');
  const [submitted, setSubmitted] = useState(false);

  // Auto slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newComment) return;

    const newRev: CustomerReview = {
      id: `rev-${Date.now()}`,
      name: newName,
      role: newRole || 'Local Coffee Lover',
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200`,
      rating: newRating,
      comment: newComment,
      date: 'Just now',
      favoriteDrink: newFavorite,
    };

    setReviews([newRev, ...reviews]);
    setCurrentIndex(0);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setWriteModalOpen(false);
      setNewName('');
      setNewRole('');
      setNewComment('');
    }, 1500);
  };

  return (
    <section id="reviews" className="py-24 bg-[#EBE5DF] text-[#2E2E2E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#6D4C41]">
              Verified Guest Testimonials
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2E2E2E]">
              Loved by Coffee Aficionados
            </h2>
            <p className="text-base text-[#6D4C41] font-light">
              Read authentic feedback from regulars, architects, designers, and travelers who call Brew Haven their daily coffee sanctuary.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              id="write-review-btn"
              onClick={() => setWriteModalOpen(true)}
              className="bg-[#4E342E] hover:bg-[#6D4C41] text-white px-5 py-3 rounded-full text-sm font-semibold shadow-md transition-all flex items-center gap-2"
            >
              <PenTool className="w-4 h-4 text-[#D4A373]" />
              <span>Leave a Review</span>
            </button>
          </div>
        </div>

        {/* Carousel Showcase */}
        <div className="relative">
          {/* Main Focused Glass Card */}
          <div className="glass-card p-8 sm:p-12 rounded-3xl border border-white/80 shadow-2xl relative max-w-4xl mx-auto transition-all duration-500">
            <Quote className="w-16 h-16 text-[#D4A373]/30 absolute top-6 right-8 pointer-events-none" />

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
              <img
                src={reviews[currentIndex].avatar}
                alt={reviews[currentIndex].name}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#D4A373] shadow-md"
                referrerPolicy="no-referrer"
              />

              <div>
                <h3 className="font-serif text-2xl font-bold text-[#2E2E2E]">
                  {reviews[currentIndex].name}
                </h3>
                <p className="text-xs text-[#6D4C41] font-medium">{reviews[currentIndex].role}</p>

                {/* Rating Stars */}
                <div className="flex items-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < reviews[currentIndex].rating
                          ? 'fill-amber-500 text-amber-500'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="text-xs text-gray-400 ml-2">Verified Guest • {reviews[currentIndex].date}</span>
                </div>
              </div>
            </div>

            {/* Comment */}
            <p className="font-serif text-lg sm:text-xl text-[#2E2E2E] italic leading-relaxed mb-6">
              "{reviews[currentIndex].comment}"
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-black/10 text-xs">
              <span className="text-[#6D4C41] font-medium bg-[#F8F5F2] px-3 py-1 rounded-full border border-black/5">
                Favorite: {reviews[currentIndex].favoriteDrink}
              </span>

              {/* Carousel Indicators */}
              <div className="flex items-center gap-2">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === currentIndex ? 'w-8 bg-[#4E342E]' : 'w-2 bg-black/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            id="prev-review-btn"
            onClick={handlePrev}
            className="absolute left-0 sm:-left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white text-[#2E2E2E] shadow-xl hover:bg-[#4E342E] hover:text-white transition-all duration-200"
            title="Previous Review"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            id="next-review-btn"
            onClick={handleNext}
            className="absolute right-0 sm:-right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white text-[#2E2E2E] shadow-xl hover:bg-[#4E342E] hover:text-white transition-all duration-200"
            title="Next Review"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Write Review Modal */}
      {writeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#F8F5F2] rounded-3xl max-w-lg w-full p-8 relative border border-white/80 shadow-2xl">
            <button
              onClick={() => setWriteModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-black/5 hover:bg-black/10 text-[#2E2E2E]"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto animate-bounce" />
                <h3 className="font-serif text-2xl font-bold text-[#2E2E2E]">Thank You!</h3>
                <p className="text-sm text-gray-600">Your review has been published successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#D4A373]">Share Your Experience</span>
                  <h3 className="font-serif text-2xl font-bold text-[#2E2E2E] mt-1">Leave a Review</h3>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-4 py-2.5 bg-white border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Role / Profession</label>
                  <input
                    type="text"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    placeholder="e.g. Local Artist"
                    className="w-full px-4 py-2.5 bg-white border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewRating(star)}
                        className="p-1"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= newRating ? 'fill-amber-500 text-amber-500' : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Favorite Drink</label>
                  <select
                    value={newFavorite}
                    onChange={(e) => setNewFavorite(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                  >
                    <option value="Velvet Cappuccino">Velvet Cappuccino</option>
                    <option value="Single Origin Espresso">Single Origin Espresso</option>
                    <option value="Artisan Caramel Latte">Artisan Caramel Latte</option>
                    <option value="24h Nitro Cold Brew">24h Nitro Cold Brew</option>
                    <option value="Honey Lavender Flat White">Honey Lavender Flat White</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Your Review *</label>
                  <textarea
                    required
                    rows={3}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="What did you love about your visit?"
                    className="w-full px-4 py-2.5 bg-white border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#4E342E] text-white rounded-xl font-semibold shadow-lg hover:bg-[#6D4C41] transition-all"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
