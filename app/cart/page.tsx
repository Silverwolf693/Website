'use client';

import { useMemo, useState, useEffect } from 'react';
import Image from 'next/image';
import { CartItem, getCart, saveCart } from '@/lib/cart';

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(getCart());
  }, []);

  function updateQuantity(id: string, quantity: number) {
    const safeQuantity = Math.max(1, quantity);
    const nextItems = items.map((item) => (item.id === id ? { ...item, quantity: safeQuantity } : item));
    setItems(nextItems);
    saveCart(nextItems);
  }

  function removeItem(id: string) {
    const nextItems = items.filter((item) => item.id !== id);
    setItems(nextItems);
    saveCart(nextItems);
  }

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Your cart</h1>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          Your cart is empty.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-4">
            {items.map((item) => (
              <article key={item.id} className="grid grid-cols-[92px_1fr] gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[120px_1fr]">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-100">
                  <Image src={item.image || 'https://via.placeholder.com/600x600?text=No+Image'} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex flex-col gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-slate-900">{item.name}</h2>
                    <p className="text-sm text-slate-600">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="text-sm text-slate-700">
                      Qty
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
                        className="ml-2 w-20 rounded-lg border border-slate-300 px-2 py-1 text-sm"
                      />
                    </label>
                    <button type="button" onClick={() => removeItem(item.id)} className="text-sm font-medium text-rose-600 hover:text-rose-700">
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
            <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button type="button" className="mt-6 w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
              Checkout
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
