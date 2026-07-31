import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, CheckCircle2, Coffee, Clock, MapPin, CreditCard, ShoppingBag, Truck, User } from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [orderType, setOrderType] = useState<'dine-in' | 'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [tableOrAddress, setTableOrAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'fonepay' | 'esewa' | 'khalti' | 'card' | 'cash'>('fonepay');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderNum, setOrderNum] = useState('');

  const subtotal = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
  const deliveryFee = orderType === 'delivery' ? 80 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone) return;

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartItems,
          customerName,
          phone,
          tableOrAddress,
          orderType,
          paymentMethod,
          grandTotal,
        }),
      });
      const data = await res.json();
      if (data?.order?.orderId) {
        setOrderNum(data.order.orderId);
      } else {
        setOrderNum(`BH-BTL-${Math.floor(1000 + Math.random() * 9000)}`);
      }
    } catch (err) {
      console.log('Order processed client-side', err);
      setOrderNum(`BH-BTL-${Math.floor(1000 + Math.random() * 9000)}`);
    }

    setIsSubmitted(true);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-[#F8F5F2] text-[#2E2E2E] rounded-3xl max-w-xl w-full p-6 sm:p-8 relative border border-white/80 shadow-2xl max-h-[92vh] overflow-y-auto">
        
        <button
          id="close-order-modal-btn"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-black/5 hover:bg-black/10 text-[#2E2E2E]"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          /* Order Confirmation Screen */
          <div className="text-center py-8 space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#D4A373]">
                Order Confirmed
              </span>
              <h3 className="font-serif text-3xl font-bold text-[#2E2E2E] mt-1">
                Order #{orderNum}
              </h3>
              <p className="text-xs text-gray-600 mt-2">
                Thank you, <span className="font-semibold text-[#2E2E2E]">{customerName}</span>! Our baristas are crafting your coffee with perfection right now.
              </p>
            </div>

            {/* Preparation Tracker Box */}
            <div className="bg-white p-6 rounded-2xl border border-black/5 text-left space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-500 uppercase">Status</span>
                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 animate-spin" />
                  Brewing in Progress
                </span>
              </div>

              <div className="space-y-2 text-xs text-gray-700 border-t border-gray-100 pt-3">
                <div className="flex justify-between">
                  <span>Fulfillment Method</span>
                  <span className="font-semibold capitalize">{orderType}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Ready In</span>
                  <span className="font-bold text-[#4E342E]">12 – 15 mins</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Amount Paid</span>
                  <span className="font-bold text-emerald-700">Rs. {grandTotal}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3.5 bg-[#4E342E] text-white font-bold rounded-xl shadow-lg hover:bg-[#6D4C41] transition-all text-sm"
            >
              Back to Home
            </button>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleSubmitOrder} className="space-y-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D4A373]">
                Fast & Seamless Checkout
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#2E2E2E] mt-0.5">
                Complete Your Order
              </h3>
            </div>

            {/* Order Type Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2">Order Method</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setOrderType('pickup')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${
                    orderType === 'pickup'
                      ? 'bg-[#4E342E] text-white border-[#4E342E]'
                      : 'bg-white text-gray-700 border-black/10'
                  }`}
                >
                  <Coffee className="w-4 h-4 text-[#D4A373]" />
                  <span>Pickup</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('dine-in')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${
                    orderType === 'dine-in'
                      ? 'bg-[#4E342E] text-white border-[#4E342E]'
                      : 'bg-white text-gray-700 border-black/10'
                  }`}
                >
                  <User className="w-4 h-4 text-[#D4A373]" />
                  <span>Dine-In</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('delivery')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${
                    orderType === 'delivery'
                      ? 'bg-[#4E342E] text-white border-[#4E342E]'
                      : 'bg-white text-gray-700 border-black/10'
                  }`}
                >
                  <Truck className="w-4 h-4 text-[#D4A373]" />
                  <span>Delivery</span>
                </button>
              </div>
            </div>

            {/* Customer Contact Details */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  id="checkout-name-input"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Jessica Alba"
                  className="w-full px-4 py-2.5 bg-white border border-black/10 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  id="checkout-phone-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. (555) 234-5678"
                  className="w-full px-4 py-2.5 bg-white border border-black/10 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                />
              </div>

              {orderType !== 'pickup' && (
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {orderType === 'dine-in' ? 'Table Number' : 'Delivery Address'}
                  </label>
                  <input
                    type="text"
                    required
                    id="checkout-address-input"
                    value={tableOrAddress}
                    onChange={(e) => setTableOrAddress(e.target.value)}
                    placeholder={orderType === 'dine-in' ? 'e.g. Table #04' : 'e.g. 120 Broadway Apt 4B'}
                    className="w-full px-4 py-2.5 bg-white border border-black/10 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                  />
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2">Payment Option (Nepal)</label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('fonepay')}
                  className={`py-2 px-2 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 ${
                    paymentMethod === 'fonepay'
                      ? 'bg-rose-700 text-white border-rose-700'
                      : 'bg-white text-gray-700 border-black/10'
                  }`}
                >
                  <span className="font-bold text-[11px]">FonePay</span>
                  <span className="text-[9px] opacity-80">QR Scan</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('esewa')}
                  className={`py-2 px-2 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 ${
                    paymentMethod === 'esewa'
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-gray-700 border-black/10'
                  }`}
                >
                  <span className="font-bold text-[11px]">eSewa</span>
                  <span className="text-[9px] opacity-80">Wallet</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('khalti')}
                  className={`py-2 px-2 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 ${
                    paymentMethod === 'khalti'
                      ? 'bg-purple-700 text-white border-purple-700'
                      : 'bg-white text-gray-700 border-black/10'
                  }`}
                >
                  <span className="font-bold text-[11px]">Khalti</span>
                  <span className="text-[9px] opacity-80">Wallet</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2 px-2 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 ${
                    paymentMethod === 'card'
                      ? 'bg-[#2E2E2E] text-white border-[#2E2E2E]'
                      : 'bg-white text-gray-700 border-black/10'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5 text-[#D4A373]" />
                  <span className="text-[10px]">Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  className={`py-2 px-2 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 ${
                    paymentMethod === 'cash'
                      ? 'bg-[#4E342E] text-white border-[#4E342E]'
                      : 'bg-white text-gray-700 border-black/10'
                  }`}
                >
                  <span className="font-bold text-[11px]">Cash</span>
                  <span className="text-[9px] opacity-80">On Delivery</span>
                </button>
              </div>
            </div>

            {/* Order Total Breakdown */}
            <div className="bg-white p-4 rounded-2xl border border-black/5 space-y-1 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Items Subtotal ({cartItems.length})</span>
                <span>Rs. {subtotal}</span>
              </div>
              {orderType === 'delivery' && (
                <div className="flex justify-between">
                  <span>Kathmandu Valley Delivery</span>
                  <span>Rs. {deliveryFee}</span>
                </div>
              )}
              <div className="flex justify-between font-serif text-base font-bold text-[#2E2E2E] pt-2 border-t border-gray-100">
                <span>Total Amount</span>
                <span className="text-[#4E342E]">Rs. {grandTotal}</span>
              </div>
            </div>

            <button
              type="submit"
              id="confirm-order-btn"
              className="w-full py-4 bg-[#4E342E] hover:bg-[#6D4C41] text-white font-bold rounded-xl shadow-lg transition-all text-sm flex items-center justify-center gap-2"
            >
              <span>Confirm & Pay Rs. {grandTotal}</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
