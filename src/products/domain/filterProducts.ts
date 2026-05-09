import type { Product } from './Product'

export function filterProducts(products: Product[], query: string): Product[] {
  if (!query.trim()) return products
  const q = query.toLowerCase()
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.binomialName.toLowerCase().includes(q),
  )
}
