import type { ProductRepository } from './ports/ProductRepository'
import type { Product } from '../domain/Product'

export class GetProductsUseCase {
  constructor(private readonly repo: ProductRepository) {}

  async execute(): Promise<Product[]> {
    return this.repo.getAll()
  }
}
