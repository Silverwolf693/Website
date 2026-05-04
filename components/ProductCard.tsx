import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/products';

function getBadgeFromCategory(category: string): string | null {
  const normalized = category.toLowerCase();
  if (normalized.includes('new')) return 'New';
  if (normalized.includes('trend')) return 'Trending';
  if (normalized.includes('best')) return 'Best Seller';
  return null;
}

export default function ProductCard({ product }: { product: Product }) {
  const badge = getBadgeFromCategory(product.category);

  return (
    <article className="group flex h-full translate-y-0 flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="relative aspect-square w-full overflow-hidden rounded-t-2xl bg-slate-100">
        <Image
          src={product.image || 'https://via.placeholder.com/600x600?text=No+Image'}
          alt={product.name}
          fill
          className="object-cover transition duration-300 group-hover:scale-[1.06] group-hover:opacity-95"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">{product.category}</p>
          {badge ? (
            <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-700">
              {badge}
            </span>
          ) : null}
          <h3 className="text-lg font-semibold leading-snug text-slate-900">{product.name}</h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">{product.description}</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <p className="text-xl font-semibold text-slate-900">${product.price.toFixed(2)}</p>
          <Link
            className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition duration-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white"
            href={`/product/${product.id}`}
          >
            View product
          </Link>
        </div>
      </div>
    </article>
  );
}
