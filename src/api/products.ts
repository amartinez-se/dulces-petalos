import type { Product } from '../types/product'

const BASE = '/api/product'

export async function fetchAllProducts(): Promise<Product[]> {
  const res = await fetch(BASE)
  if (!res.ok) throw new Error(`Error al cargar productos (${res.status})`)
  return res.json() as Promise<Product[]>
}

export async function fetchProduct(id: number | string): Promise<Product> {
  const res = await fetch(`${BASE}/${id}`)
  if (!res.ok) throw new Error(`Producto ${id} no encontrado (${res.status})`)
  return res.json() as Promise<Product>
}
