import React, { useState } from 'react';
import { CoffeeItem, CartItem } from '../types';
import { X, Star, ShoppingBag, Plus, Minus, Check } from 'lucide-react';

interface QuickViewModalProps {
  item: CoffeeItem | null;
  onClose: () => void;
  onAddToCartCustomized: (cartItem: CartItem) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  item,
  onClose,
  onAddToCartCustomized,
}) => {
  if (!item) return null;

  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState<'Small' | 'Medium' | 'Large'>('Medium');
  const [milkOption, setMilkOption] = useState<'Whole Milk' | 'Oat Milk' | 'Almond Milk' | 'Soy Milk' | 'No Milk'>('Whole Milk');
  const [sweetness, setSweetness] = useState<'100%' | '75%' | '50%' | '25%' | 'Unsweetened'>('100%');
  const [extraShots, setExtraShots] = useState(0);

  // Price adjustment calculations
  const sizeMultiplier = size === 'Small' ? 0.85 : size === 'Large' ? 1.2 : 1.0;
  const milkExtra = milkOption === 'Oat Milk' || milkOption === 'Almond Milk' ? 50 : 0;
  const shotExtra = extraShots * 60;
  const unitPrice = (item.price * sizeMultiplier) + milkExtra + shotExtra;
  const totalPrice = Math.round(unitPrice * quantity);

  const handleAdd = () => {
    const cartItem: CartItem = {
      cartId: `${item.id}-${size}-${milkOption}-${sweetness}-${extraShots}-${Date.now()}`,
      item,
      quantity,
      size,
      milkOption,
      sweetness,
      extraShots,
      totalPrice,
    };
    onAddToCartCustomized(cartItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-[#F8F5F2] text-[#2E2E2E] rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative border border-white/80 shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          id="close-quickview-btn"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-black/5 hover:bg-black/10 text-[#2E2E2E]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
          {/* Left Image & Origin */}
          <div className="space-y-3">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-md bg-gray-100">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="font-semibold text-[#6D4C41]">Origin: {item.origin}</span>
              <div className="flex items-center gap-1 text-amber-600 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                <span>{item.rating}</span>
              </div>
            </div>
          </div>

          {/* Right Customization Form */}
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4A373]">
                {item.roastLevel} Roast • {item.category.toUpperCase()}
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#2E2E2E]">{item.name}</h3>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">{item.description}</p>
            </div>

            {/* Size Selection */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Select Size</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Small', 'Medium', 'Large'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`py-2 text-xs font-semibold rounded-xl border transition-all ${
                      size === s
                        ? 'bg-[#4E342E] text-white border-[#4E342E]'
                        : 'bg-white text-gray-700 border-black/10 hover:border-black/30'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Milk Option */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Milk Option</label>
              <select
                value={milkOption}
                onChange={(e) => setMilkOption(e.target.value as any)}
                className="w-full px-3 py-2 bg-white border border-black/10 rounded-xl text-xs focus:outline-none"
              >
                <option value="Whole Milk">Whole Milk (Standard)</option>
                <option value="Oat Milk">Oat Milk (+Rs. 50)</option>
                <option value="Almond Milk">Almond Milk (+Rs. 50)</option>
                <option value="Soy Milk">Soy Milk</option>
                <option value="No Milk">No Milk (Black)</option>
              </select>
            </div>

            {/* Sweetness */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Sweetness Level</label>
              <div className="grid grid-cols-5 gap-1">
                {(['100%', '75%', '50%', '25%', 'Unsweetened'] as const).map((sw) => (
                  <button
                    key={sw}
                    type="button"
                    onClick={() => setSweetness(sw)}
                    className={`py-1.5 text-[10px] font-semibold rounded-lg border transition-all ${
                      sweetness === sw
                        ? 'bg-[#D4A373] text-[#2E2E2E] border-[#D4A373]'
                        : 'bg-white text-gray-600 border-black/10'
                    }`}
                  >
                    {sw}
                  </button>
                ))}
              </div>
            </div>

            {/* Extra Shots */}
            <div className="flex items-center justify-between text-xs pt-1">
              <span className="font-bold text-gray-700">Extra Espresso Shots (+Rs. 60 each)</span>
              <div className="flex items-center gap-3 bg-white px-3 py-1 rounded-xl border border-black/10">
                <button
                  type="button"
                  onClick={() => setExtraShots((prev) => Math.max(0, prev - 1))}
                  className="p-1 hover:text-[#4E342E]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-bold">{extraShots}</span>
                <button
                  type="button"
                  onClick={() => setExtraShots((prev) => prev + 1)}
                  className="p-1 hover:text-[#4E342E]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Quantity and Total Button */}
            <div className="pt-4 border-t border-black/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 bg-white px-3 py-2 rounded-xl border border-black/10">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="p-1 hover:text-[#4E342E]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="p-1 hover:text-[#4E342E]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                id="add-customized-cart-btn"
                onClick={handleAdd}
                className="flex-1 py-3 bg-[#4E342E] hover:bg-[#6D4C41] text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-[#D4A373]" />
                <span>Add to Cart • Rs. {totalPrice}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
