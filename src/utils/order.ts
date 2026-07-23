import { PriceItem } from '../types'

/** Tiered delivery fee applied to Standard Delivery, based on laundry subtotal. */
export function standardDeliveryFee(subtotal: number): number {
  if (subtotal >= 20000) return 0
  if (subtotal >= 10000) return 1000
  if (subtotal >= 5000) return 1500
  return 2000
}

export function qualifiesForFreeDelivery(subtotal: number): boolean {
  return subtotal >= 20000
}

export function formatNaira(amount: number): string {
  return '₦' + Math.round(amount).toLocaleString('en-NG')
}

export function generateOrderNumber(): string {
  const year = new Date().getFullYear()
  const rand = Math.floor(10000 + Math.random() * 89999)
  return `YL-${year}${rand}`
}

export function cartToLineItems(cart: Record<string, number>, items: PriceItem[]) {
  return items
    .filter((i) => (cart[i.id] || 0) > 0)
    .map((i) => ({ id: i.id, name: i.name, qty: cart[i.id], price: i.price }))
}

export function cartSubtotal(cart: Record<string, number>, items: PriceItem[]): number {
  return items.reduce((sum, i) => sum + (cart[i.id] || 0) * i.price, 0)
}

export function cartQuantity(cart: Record<string, number>): number {
  return Object.values(cart).reduce((sum, q) => sum + (q || 0), 0)
}
