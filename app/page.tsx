import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/lib/products';

export default function HomePage() {
  const products = getProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <section className="relative overflow-hidden rounded-2xl bg-white px-6 py-10 shadow-sm ring-1 ring-slate-200 sm:px-8 lg:px-12 lg:py-14">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-accent/20 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gradient-to-tr from-slate-200/70 to-transparent blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Silverwolf Store</p>
            <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Upgrade everyday living with products built for modern life.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Discover refined essentials designed to simplify routines, elevate comfort, and make online shopping feel effortless.
            </p>
            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex transform items-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-md"
              >
                Shop now
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            <div className="h-28 rounded-xl bg-gradient-to-br from-slate-100 to-white shadow-sm ring-1 ring-slate-200/80 sm:h-36" />
            <div className="h-36 rounded-xl bg-gradient-to-br from-accent/15 to-white shadow-sm ring-1 ring-slate-200/80 sm:h-44" />
            <div className="h-36 rounded-xl bg-gradient-to-br from-white to-slate-100 shadow-sm ring-1 ring-slate-200/80 sm:h-44" />
            <div className="h-28 rounded-xl bg-gradient-to-br from-slate-100 to-accent/10 shadow-sm ring-1 ring-slate-200/80 sm:h-36" />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Featured products</h2>
          <Link className="text-sm font-semibold text-slate-700 transition hover:text-slate-900" href="/shop">
            View all
          </Link>
        </div>
        {featuredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
            No products available yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
