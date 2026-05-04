import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
          Silverwolf Store
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium text-slate-700">
          <Link className="transition hover:text-slate-900" href="/shop">Shop</Link>
          <Link className="transition hover:text-slate-900" href="/cart">Cart</Link>
        </nav>
      </div>
    </header>
  );
}
