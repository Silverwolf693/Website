import productsData from '@/data/products.json';

export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock: boolean;
};

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== 'object') return false;

  const product = value as Record<string, unknown>;
  return (
    typeof product.id === 'string' &&
    typeof product.name === 'string' &&
    typeof product.price === 'number' &&
    typeof product.description === 'string' &&
    typeof product.image === 'string' &&
    typeof product.category === 'string' &&
    typeof product.stock === 'boolean'
  );
}

export function getProducts(): Product[] {
  if (!Array.isArray(productsData)) {
    return [];
  }

  return productsData.filter(isProduct);
}

export function getProductById(id: string): Product | null {
  return getProducts().find((product) => product.id === id) ?? null;
}
