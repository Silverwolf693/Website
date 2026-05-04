import Image from 'next/image';
import { notFound } from 'next/navigation';
import AddToCartButton from './AddToCartButton';
import { getProductById } from '@/lib/products';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="grid gap-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 lg:grid-cols-2 lg:p-10">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100">
          <Image
            src={product.image || 'https://via.placeholder.com/900x900?text=No+Image'}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col">
          <p className="text-sm uppercase tracking-[0.15em] text-slate-500">{product.category}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{product.name}</h1>
          <p className="mt-4 text-slate-600">{product.description}</p>
          <p className="mt-6 text-3xl font-semibold text-slate-900">${product.price.toFixed(2)}</p>
          <p className={`mt-3 text-sm font-medium ${product.stock ? 'text-emerald-600' : 'text-rose-600'}`}>
            {product.stock ? 'In stock' : 'Out of stock'}
          </p>
          <div className="mt-8">
            <AddToCartButton product={product} disabled={!product.stock} />
          </div>
        </div>
      </div>
    </div>
  );
}
