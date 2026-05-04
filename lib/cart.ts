import { Product } from './products';

export type CartItem = Product & { quantity: number };

const CART_KEY = 'silverwolf-cart';

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return [];

  try {
    const data = window.localStorage.getItem(CART_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function addToCart(product: Product): void {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
}
