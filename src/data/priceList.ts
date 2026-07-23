import { PriceItem, DeliveryOption } from '../types'

export const priceList: PriceItem[] = [
  { id: 'shirt', name: 'Shirt', category: 'Everyday Wear', price: 800, emoji: '👔' },
  { id: 'tshirt', name: 'T-Shirt', category: 'Everyday Wear', price: 800, emoji: '👕' },
  { id: 'trouser', name: 'Trouser', category: 'Everyday Wear', price: 1000, emoji: '👖' },
  { id: 'jeans', name: 'Jeans', category: 'Everyday Wear', price: 1500, emoji: '👖' },
  { id: 'sweater', name: 'Sweater', category: 'Everyday Wear', price: 1000, emoji: '🧶' },
  { id: 'school-uniform', name: 'School Uniform', category: 'Everyday Wear', price: 1000, emoji: '🎒' },

  { id: 'suit-2pc', name: 'Suit (2-piece)', category: 'Formal & Traditional', price: 3000, emoji: '🤵' },
  { id: 'suit-3pc', name: 'Suit (3-piece)', category: 'Formal & Traditional', price: 4000, emoji: '🤵' },
  { id: 'native-wear', name: 'Native Wear', category: 'Formal & Traditional', price: 3500, emoji: '🧵' },
  { id: 'agbada', name: 'Agbada', category: 'Formal & Traditional', price: 5000, emoji: '🧵' },
  { id: 'corporate-dress', name: 'Corporate Dress', category: 'Formal & Traditional', price: 2500, emoji: '👗' },
  { id: 'jacket', name: 'Jacket', category: 'Formal & Traditional', price: 1500, emoji: '🧥' },

  { id: 'wedding-dress', name: 'Wedding Dress', category: 'Special Occasion', price: 15000, emoji: '👰' },
  { id: 'gown', name: 'Gown', category: 'Special Occasion', price: 3000, emoji: '👗' },

  { id: 'curtains', name: 'Curtains', category: 'Home & Bedding', price: 5000, emoji: '🪟' },
  { id: 'bedsheet', name: 'Bedsheet', category: 'Home & Bedding', price: 2000, emoji: '🛏️' },
  { id: 'blanket', name: 'Blanket', category: 'Home & Bedding', price: 3000, emoji: '🛏️' },
  { id: 'duvet', name: 'Duvet', category: 'Home & Bedding', price: 5000, emoji: '🛏️' },
  { id: 'pillow', name: 'Pillow', category: 'Home & Bedding', price: 500, emoji: '🛏️' },

  { id: 'sneakers', name: 'Sneakers', category: 'Footwear & Bags', price: 2000, emoji: '👟' },
  { id: 'canvas-shoes', name: 'Canvas Shoes', category: 'Footwear & Bags', price: 1500, emoji: '👟' },
  { id: 'leather-shoes', name: 'Leather Shoes', category: 'Footwear & Bags', price: 2500, emoji: '👞' },
  { id: 'bag-cleaning', name: 'Bag Cleaning', category: 'Footwear & Bags', price: 2000, emoji: '👜' },
]

export const categories: PriceItem['category'][] = [
  'Everyday Wear',
  'Formal & Traditional',
  'Special Occasion',
  'Home & Bedding',
  'Footwear & Bags',
]

export const deliveryOptions: DeliveryOption[] = [
  {
    id: 'standard',
    name: 'Standard Delivery',
    eta: '2–3 Days',
    flatFee: 2000,
    description: 'Our most affordable option. Volume discounts apply automatically.',
  },
  {
    id: 'express',
    name: 'Express Delivery',
    eta: '24 Hours',
    flatFee: 3500,
    description: 'Back in your hands within a day, at a flat rate.',
  },
  {
    id: 'premium',
    name: 'Premium Express',
    eta: 'Same Day',
    flatFee: 5000,
    description: 'Drop it off and get it back the same day, guaranteed.',
  },
]

export const nigerianStates = [
  'Abuja, Nigeria', 'Lagos', 'Abuja (FCT)', 'Kaduna', 'Rivers', 'Oyo', 'Ogun', 'Enugu', 'Delta', 'Plateau', 'Other',
]
