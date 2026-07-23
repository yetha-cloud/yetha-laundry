export type Category =
  | 'Everyday Wear'
  | 'Formal & Traditional'
  | 'Special Occasion'
  | 'Home & Bedding'
  | 'Footwear & Bags'

export interface PriceItem {
  id: string
  name: string
  category: Category
  price: number
  emoji: string
}

export type DeliverySpeed = 'standard' | 'express' | 'premium'

export interface DeliveryOption {
  id: DeliverySpeed
  name: string
  eta: string
  flatFee: number
  description: string
}

export interface CustomerInfo {
  fullName: string
  phone: string
  email: string
  address: string
  landmark: string
  city: string
  state: string
  pickupDate: string
  pickupTime: string
  instructions: string
}

export type PageId =
  | 'landing'
  | 'prices'
  | 'calculator'
  | 'pickup'
  | 'payment'
  | 'confirmation'
  | 'contact'
  | 'admin'

export type PaymentStatus = 'Awaiting Verification' | 'Pending Verification' | 'Verified'

export interface Order {
  orderNumber: string
  createdAt: string
  items: { id: string; name: string; qty: number; price: number }[]
  totalQuantity: number
  laundryCost: number
  deliveryFee: number
  discount: number
  grandTotal: number
  customer: CustomerInfo
  deliverySpeed: DeliverySpeed
  paymentStatus: PaymentStatus
  receiptFileName?: string
}
