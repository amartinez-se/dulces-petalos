import type { ProductRepository } from './ports/ProductRepository'
import type { Product } from '../domain/Product'

export class GetProductByIdUseCase {
  constructor(private readonly repo: ProductRepository) {}

  async execute(id: string): Promise<Product> {
    return this.repo.getById(id)
  }
}
