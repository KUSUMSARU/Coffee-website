import { CoffeeItem, CustomerReview, GalleryItem, ProcessStep } from '../types';

export const FEATURED_COFFEES: CoffeeItem[] = [
  {
    id: 'gulmi-single-origin',
    name: 'Gulmi Single Origin Espresso',
    category: 'espresso',
    origin: 'Aapchaur, Gulmi, Nepal (1,450m)',
    description: 'Vibrant Himalayan shade-grown Arabica with crisp citrus acidity, wild honey sweetness, and a silky chocolate finish.',
    price: 240,
    rating: 4.95,
    reviewCount: 184,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    roastLevel: 'Medium',
    notes: ['Wild Honey', 'Mandarin Zest', 'Dark Cacao']
  },
  {
    id: 'ilam-floral-cappuccino',
    name: 'Ilam Mist Cappuccino',
    category: 'espresso',
    origin: 'Ilam Valley, East Nepal',
    description: 'Rich double espresso layered with micro-foamed fresh dairy or oat milk, topped with a dusting of Himalayan cinnamon.',
    price: 320,
    rating: 4.98,
    reviewCount: 242,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    roastLevel: 'Medium',
    notes: ['Toasted Almond', 'Spiced Honey', 'Cream']
  },
  {
    id: 'everest-nitro-cold-brew',
    name: 'Everest 24h Nitro Cold Brew',
    category: 'cold',
    origin: 'Palpa & Nuwakot Micro-lots',
    description: 'Cold-steeped for 24 hours using pristine Himalayan glacier-filtered water, infused with nitrogen for a velvety stout-like texture.',
    price: 360,
    rating: 4.92,
    reviewCount: 205,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    roastLevel: 'Medium-Dark',
    notes: ['Cacao Nibs', 'Molasses', 'Velvet Crema']
  },
  {
    id: 'artisan-gur-caramel-latte',
    name: 'Himalayan Gur Caramel Latte',
    category: 'specialty',
    origin: 'Kavre & Sindhupalchok, Nepal',
    description: 'House-infused organic jaggery (Gur) caramel blended with double ristretto and velvety steamed oat milk.',
    price: 380,
    rating: 4.97,
    reviewCount: 310,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    roastLevel: 'Medium',
    notes: ['Organic Jaggery', 'Vanilla Bean', 'Butterscotch']
  },
  {
    id: 'honey-cardamom-flat-white',
    name: 'Cardamom Honey Flat White',
    category: 'specialty',
    origin: 'Syangja Organic Farms, Nepal',
    description: 'Double shot infused with freshly ground Himalayan green cardamom and organic wildflower honey from Chitwan.',
    price: 350,
    rating: 4.89,
    reviewCount: 142,
    image: 'https://images.unsplash.com/photo-1585494156145-1c60a4fe952b?auto=format&fit=crop&q=80&w=800',
    roastLevel: 'Light',
    notes: ['Green Cardamom', 'Wildflower Honey', 'Smooth Milk']
  },
  {
    id: 'japanese-iced-pour-over',
    name: 'Ilam High-Hill Pour Over',
    category: 'cold',
    origin: 'Kanyam, Ilam (1,800m)',
    description: 'Flash-chilled V60 pour over preserving bright berry aromatics and subtle black tea notes of East Nepal.',
    price: 340,
    rating: 4.91,
    reviewCount: 118,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
    roastLevel: 'Light',
    notes: ['Mountain Berry', 'Black Tea', 'Citrus Blossom']
  },
  {
    id: 'ceremonial-matcha-latte',
    name: 'Himalayan Green Tea Matcha',
    category: 'specialty',
    origin: 'Highland Farms, Nepal',
    description: 'Stone-ground organic shade tea whisked with rich almond or oat milk for sustained natural energy.',
    price: 390,
    rating: 4.93,
    reviewCount: 176,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=800',
    roastLevel: 'Light',
    notes: ['Umami Leaf', 'Sweet Pistachio', 'Creamy Milk']
  },
  {
    id: 'artisan-sel-roti-pastry',
    name: 'Organic Ghee Sel Roti & Croissant',
    category: 'bakery',
    origin: 'In-House Bakery, Jhamsikhel',
    description: 'Freshly baked traditional rice-flour crisp Sel Roti made with organic pure ghee alongside flaky butter croissants.',
    price: 220,
    rating: 4.98,
    reviewCount: 280,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    roastLevel: 'Medium',
    notes: ['Pure Ghee', 'Toasted Cardamom', 'Crispy Golden']
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: 'Bean',
    title: '100% Organic Nepali Arabica',
    description: 'Sourced directly from shade-grown, high-altitude family micro-lots in Gulmi, Syangja, Ilam, and Palpa.'
  },
  {
    icon: 'Award',
    title: 'Certified Master Baristas',
    description: 'Our world-class trained baristas engineer every extraction with precise water chemistry and latte art mastery.'
  },
  {
    icon: 'Leaf',
    title: 'Direct Farm Fair Pay',
    description: 'We pay Nepali coffee farmers 50% above market standards to empower rural mountain communities.'
  },
  {
    icon: 'Truck',
    title: ' Kathmandu Valley Delivery',
    description: 'Hot fresh espresso and chilled nitro cold brew delivered across Kathmandu, Lalitpur & Bhaktapur within 30 mins.'
  },
  {
    icon: 'Sparkles',
    title: 'Glacier Pure Water',
    description: '5-stage reverse osmosis mineral water filtration tailored specifically for optimum coffee flavor extraction.'
  },
  {
    icon: 'Coffee',
    title: 'Peaceful Jhamsikhel Lounge',
    description: 'Scandinavian-Nepali fusion architectural space with high-speed fiber internet, garden patio, and cozy seating.'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Mountain Sourcing',
    subtitle: 'High Altitude Orchards',
    description: 'We hand-select ripe red coffee cherries grown above 1,400 meters in Gulmi, Palpa, and Ilam.',
    iconName: 'Compass',
    details: ['100% Nepali Arabica cherries', 'Shade-grown at 1,400m+ altitude', 'Hand-picked by local farmers']
  },
  {
    step: 2,
    title: 'Artisan Air Roasting',
    subtitle: 'Jhamsikhel Roastery',
    description: 'Our Master Roaster crafts custom thermal roast profiles weekly to highlight floral and chocolate notes.',
    iconName: 'Flame',
    details: ['Small batch German air roaster', 'Rested 72 hours for degassing', 'Zero burnt carbon bitterness']
  },
  {
    step: 3,
    title: 'Precision Grinding',
    subtitle: 'Micron Dialing',
    description: 'Titanium flat-burr grinders calibrated multiple times daily for optimal brew extraction consistency.',
    iconName: 'Sliders',
    details: ['Titanium flat burrs', 'Humidity & temp adjusted', 'Zero static retention']
  },
  {
    step: 4,
    title: 'Himalayan Pouring',
    subtitle: 'Master Extraction',
    description: '9-bar pressure extraction and microfoam pouring deliver coffee bliss in every single cup.',
    iconName: 'Coffee',
    details: ['9-bar pressure profiling', '93.5°C precise water temp', 'Swan & Tulip latte art']
  }
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Aarav Shrestha',
    role: 'Tech Entrepreneur & Coffee Lover',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    comment: 'Brew Haven serves the finest coffee in Kathmandu Valley! Their Gulmi Single Origin espresso is exceptionally smooth with sweet mandarin and dark cacao notes. The Jhamsikhel lounge is my favorite work spot.',
    date: '2 days ago',
    favoriteDrink: 'Gulmi Single Origin Espresso'
  },
  {
    id: 'rev-2',
    name: 'Pooja Gurung',
    role: 'Interior Architect, Lalitpur',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    comment: 'The Himalayan Gur Caramel Latte is pure perfection! Knowing that Brew Haven supports local farmers in Gulmi and Ilam makes every cup taste even better.',
    date: '1 week ago',
    favoriteDrink: 'Himalayan Gur Caramel Latte'
  },
  {
    id: 'rev-3',
    name: 'Pradeep Adhikari',
    role: 'Product Designer, Durbar Marg',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    comment: 'Their 24h Everest Nitro Cold Brew is liquid gold on a warm sunny day. Fast eSewa and FonePay payment options make ordering super smooth!',
    date: '2 weeks ago',
    favoriteDrink: 'Everest 24h Nitro Cold Brew'
  },
  {
    id: 'rev-4',
    name: 'Suman Thapa',
    role: 'Photographer & Explorer',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    comment: 'The combination of fresh Ghee Sel Roti with a Cardamom Flat White is heavenly. Truly elevated Nepali coffee culture at its best.',
    date: '3 weeks ago',
    favoriteDrink: 'Cardamom Honey Flat White'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Gulmi Arabica Espresso Extraction',
    category: 'coffee',
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800',
    description: 'Thick golden crema flowing from organic Gulmi micro-lot beans.'
  },
  {
    id: 'gal-2',
    title: 'Jhamsikhel Garden Lounge',
    category: 'interior',
    imageUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800',
    description: 'Serene courtyard lounge with natural teak wood and lush green plants.'
  },
  {
    id: 'gal-3',
    title: 'Fresh Sel Roti & Pastry Tray',
    category: 'desserts',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    description: 'Traditional organic ghee pastries and golden butter croissants.'
  },
  {
    id: 'gal-4',
    title: 'Barista Pouring Microfoam Swan',
    category: 'baristas',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800',
    description: 'Detailed swan rosette latte art crafted with organic whole milk.'
  },
  {
    id: 'gal-5',
    title: 'Himalayan Tulip Latte Art',
    category: 'latte_art',
    imageUrl: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=800',
    description: 'Multi-tiered tulip rosette in handcrafted ceramic tableware.'
  },
  {
    id: 'gal-6',
    title: 'High-Altitude Nepali Roasts',
    category: 'coffee',
    imageUrl: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&q=80&w=800',
    description: 'Freshly air-roasted Arabica beans from Palpa and Ilam hills.'
  },
  {
    id: 'gal-7',
    title: 'Organic High-Hill Matcha',
    category: 'coffee',
    imageUrl: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=800',
    description: 'Emerald green tea whisked traditionally in bamboo bowl.'
  },
  {
    id: 'gal-8',
    title: 'Sunlit Coffee Patio Terrace',
    category: 'interior',
    imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800',
    description: 'Relaxing outdoor seating overlooking the Jhamsikhel street.'
  }
];
