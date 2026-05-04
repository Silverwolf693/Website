'use client';

import { Product } from '@/lib/products';
import { addToCart } from '@/lib/cart';

export default function AddToCartButton({ product, disabled }: { product: Product; disabled: boolean }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => addToCart(product)}
      className="inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-300"
    >
      Add to cart
    </button>
  );
}
