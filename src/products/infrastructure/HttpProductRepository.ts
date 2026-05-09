import type { ProductRepository } from '../application/ports/ProductRepository'
import type { Product } from '../domain/Product'

const BASE = `${import.meta.env.VITE_API_BASE_URL ?? ''}/api/product`

export class HttpProductRepository implements ProductRepository {
  async getAll(): Promise<Product[]> {
    const res = await fetch(BASE)
    if (!res.ok) throw new Error(`Error al cargar productos (${res.status})`)
    return res.json() as Promise<Product[]>
  }

  async getById(id: string): Promise<Product> {
    const res = await fetch(`${BASE}/${id}`)
    if (!res.ok) throw new Error(`Producto ${id} no encontrado (${res.status})`)
    return res.json() as Promise<Product>
  }
}
