import React, { useState } from 'react';
import { CoffeeItem, CartItem } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedCoffeeSection } from './components/FeaturedCoffeeSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { AboutSection } from './components/AboutSection';
import { CoffeeProcessSection } from './components/CoffeeProcessSection';
import { CustomerReviewsSection } from './components/CustomerReviewsSection';
import { SpecialOfferSection } from './components/SpecialOfferSection';
import { GallerySection } from './components/GallerySection';
import { MobileAppSection } from './components/MobileAppSection';
import { NewsletterSection } from './components/NewsletterSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { OrderModal } from './components/OrderModal';
import { Check, ShoppingBag } from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState<CoffeeItem | null>(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Quick add from card (Standard medium size)
  const handleAddToCart = (item: CoffeeItem) => {
    const defaultCartItem: CartItem = {
      cartId: `${item.id}-default-${Date.now()}`,
      item,
      quantity: 1,
      size: 'Medium',
      milkOption: 'Whole Milk',
      sweetness: '100%',
      extraShots: 0,
      totalPrice: item.price,
    };

    setCartItems((prev) => {
      // Check if existing identical item is in cart
      const existingIndex = prev.findIndex(
        (ci) => ci.item.id === item.id && ci.size === 'Medium' && ci.milkOption === 'Whole Milk'
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        updated[existingIndex].totalPrice = updated[existingIndex].quantity * item.price;
        return updated;
      }
      return [...prev, defaultCartItem];
    });

    showToast(`Added ${item.name} to cart!`);
  };

  // Add customized item from Quick View Modal
  const handleAddToCartCustomized = (cartItem: CartItem) => {
    setCartItems((prev) => [...prev, cartItem]);
    showToast(`Added ${cartItem.quantity}x ${cartItem.item.name} (${cartItem.size}) to cart!`);
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((ci) => {
          if (ci.cartId === cartId) {
            const newQty = ci.quantity + delta;
            if (newQty <= 0) return null;
            const unitPrice = ci.totalPrice / ci.quantity;
            return {
              ...ci,
              quantity: newQty,
              totalPrice: unitPrice * newQty,
            };
          }
          return ci;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.cartId !== cartId));
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleScrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8F5F2] text-[#2E2E2E] flex flex-col font-['Inter',sans-serif]">
      {/* Sticky Top Navbar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOrderNow={() => {
          if (cartItems.length === 0) {
            handleScrollToMenu();
          } else {
            setOrderModalOpen(true);
          }
        }}
      />

      {/* Main Sections */}
      <main className="flex-1">
        <HeroSection
          onOrderNow={() => {
            if (cartItems.length === 0) {
              handleScrollToMenu();
            } else {
              setOrderModalOpen(true);
            }
          }}
          onViewMenu={handleScrollToMenu}
        />

        <FeaturedCoffeeSection
          onAddToCart={handleAddToCart}
          onQuickView={(item) => setQuickViewItem(item)}
        />

        <WhyChooseUsSection />

        <AboutSection />

        <CoffeeProcessSection />

        <CustomerReviewsSection />

        <SpecialOfferSection />

        <GallerySection />

        <MobileAppSection />

        <NewsletterSection />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#4E342E] text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-3 animate-in slide-in-from-bottom-5">
          <div className="w-7 h-7 rounded-full bg-[#D4A373] text-[#2E2E2E] flex items-center justify-center font-bold">
            <Check className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Quick View Customization Modal */}
      <QuickViewModal
        item={quickViewItem}
        onClose={() => setQuickViewItem(null)}
        onAddToCartCustomized={handleAddToCartCustomized}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setCartDrawerOpen(false);
          setOrderModalOpen(true);
        }}
      />

      {/* Checkout Order Modal */}
      <OrderModal
        isOpen={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        cartItems={cartItems}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
