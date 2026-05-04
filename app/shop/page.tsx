import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/lib/products';

export default function ShopPage({ searchParams }: { searchParams?: { category?: string } }) {
  const products = getProducts();
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const selectedCategory = searchParams?.category;

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Shop</h1>
          <p className="mt-2 text-slate-600">Browse all available products from our collection.</p>
        </div>
        <form>
          <label htmlFor="category" className="mb-2 block text-sm font-medium text-slate-700">Filter by category</label>
          <select
            id="category"
            name="category"
            defaultValue={selectedCategory ?? ''}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none ring-accent/25 transition focus:ring-4 sm:w-52"
          >
            <option value="">All</option>
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </form>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          No products available yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
