export interface CoffeeItem {
  id: string;
  name: string;
  category: 'espresso' | 'cold' | 'specialty' | 'bakery';
  origin: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  isPopular?: boolean;
  roastLevel: 'Light' | 'Medium' | 'Medium-Dark' | 'Dark';
  notes: string[];
}

export interface CartItem {
  cartId: string;
  item: CoffeeItem;
  quantity: number;
  size: 'Small' | 'Medium' | 'Large';
  milkOption: 'Whole Milk' | 'Oat Milk' | 'Almond Milk' | 'Soy Milk' | 'No Milk';
  sweetness: '100%' | '75%' | '50%' | '25%' | 'Unsweetened';
  extraShots: number;
  totalPrice: number;
}

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
  favoriteDrink: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'coffee' | 'desserts' | 'interior' | 'baristas' | 'latte_art';
  imageUrl: string;
  description: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  details: string[];
}

export interface OfferCountdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
