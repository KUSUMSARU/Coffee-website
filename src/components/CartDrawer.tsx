import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, Plus, Minus, ArrowRight, Tag, Sparkles } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMsg, setPromoMsg] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const grandTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'BOGOFRIDAY' || code === 'BREWHAVEN15') {
      setDiscountPercent(15);
      setPromoMsg('15% discount applied successfully!');
    } else {
      setPromoMsg('Invalid promo code. Try BOGOFRIDAY or BREWHAVEN15');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F8F5F2] text-[#2E2E2E] shadow-2xl flex flex-col justify-between border-l border-white/50">
          
          {/* Header */}
          <div className="p-6 bg-[#4E342E] text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-[#D4A373]" />
              <div>
                <h3 className="font-serif text-xl font-bold text-white">Your Coffee Basket</h3>
                <p className="text-xs text-white/70">{cartItems.length} handcrafted items</p>
              </div>
            </div>

            <button
              id="close-cart-drawer-btn"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-20 h-20 rounded-full bg-[#EBE5DF] text-[#4E342E] flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-10 h-10 opacity-50" />
                </div>
                <h4 className="font-serif text-xl font-bold text-[#2E2E2E]">Your Cart is Empty</h4>
                <p className="text-xs text-gray-500 max-w-xs mx-auto">
                  Explore our handcrafted menu and add single origin espressos, lattes, or fresh pastries.
                </p>
              </div>
            ) : (
              cartItems.map((c) => (
                <div
                  key={c.cartId}
                  className="bg-white p-4 rounded-2xl border border-black/5 shadow-sm flex gap-4 items-center"
                >
                  <img
                    src={c.item.image}
                    alt={c.item.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <h4 className="font-serif font-bold text-sm text-[#2E2E2E]">{c.item.name}</h4>
                      <button
                        onClick={() => onRemoveItem(c.cartId)}
                        className="text-gray-400 hover:text-red-500 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-[10px] text-gray-500 mt-0.5">
                      {c.size} • {c.milkOption} • {c.sweetness}
                      {c.extraShots > 0 && ` • +${c.extraShots} Shot`}
                    </p>

                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-sm text-[#4E342E]">
                        Rs. {c.totalPrice}
                      </span>

                      <div className="flex items-center gap-2 bg-[#F8F5F2] px-2 py-1 rounded-lg border border-black/5">
                        <button
                          onClick={() => onUpdateQuantity(c.cartId, -1)}
                          className="p-1 hover:text-[#4E342E]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold">{c.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(c.cartId, 1)}
                          className="p-1 hover:text-[#4E342E]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Area */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-white border-t border-black/10 space-y-4">
              
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code (e.g. BREWHAVEN15)"
                    className="w-full pl-9 pr-3 py-2 bg-[#F8F5F2] text-xs border border-black/10 rounded-xl focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#4E342E] text-white rounded-xl text-xs font-semibold"
                >
                  Apply
                </button>
              </form>

              {promoMsg && (
                <p className={`text-[11px] ${discountPercent > 0 ? 'text-emerald-600 font-semibold' : 'text-red-500'}`}>
                  {promoMsg}
                </p>
              )}

              {/* Subtotal Calculations */}
              <div className="space-y-1.5 text-xs text-gray-600 pt-2 border-t border-gray-100">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount (15%)</span>
                    <span>-Rs. {Math.round(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-serif text-lg font-bold text-[#2E2E2E] pt-2 border-t border-gray-100">
                  <span>Grand Total</span>
                  <span className="text-[#4E342E]">Rs. {Math.round(grandTotal)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                id="drawer-checkout-btn"
                onClick={onCheckout}
                className="w-full py-4 bg-[#4E342E] hover:bg-[#6D4C41] text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#D4A373]" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
