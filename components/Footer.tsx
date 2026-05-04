export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-slate-600 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} Silverwolf Store. Built for simple, scalable commerce.
      </div>
    </footer>
  );
}
