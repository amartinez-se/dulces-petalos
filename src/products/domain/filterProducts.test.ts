import { describe, it, expect } from 'vitest'
import type { Product } from './Product'
import { filterProducts } from './filterProducts'

const base: Omit<Product, 'id' | 'name' | 'binomialName'> = {
  price: 10,
  imgUrl: '',
  wateringsPerWeek: 1,
  fertilizerType: 'nitrogen',
  heightInCm: 30,
}

const products: Product[] = [
  { id: 1, name: 'Orquídea', binomialName: 'Phalaenopsis', ...base },
  { id: 2, name: 'Cactus de Asiento', binomialName: 'Echinocactus grusonii', ...base },
  { id: 3, name: 'Lavanda', binomialName: 'Lavandula', ...base },
]

describe('filterProducts', () => {
  it('returns all products for empty query', () => {
    expect(filterProducts(products, '')).toHaveLength(3)
  })

  it('returns all products for whitespace-only query', () => {
    expect(filterProducts(products, '   ')).toHaveLength(3)
  })

  it('filters by name case-insensitively', () => {
    const result = filterProducts(products, 'orquí')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe(1)
  })

  it('filters by name in uppercase', () => {
    const result = filterProducts(products, 'LAVANDA')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe(3)
  })

  it('filters by binomialName', () => {
    const result = filterProducts(products, 'echinocactus')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe(2)
  })

  it('returns multiple matches', () => {
    const result = filterProducts(products, 'a')
    expect(result.length).toBeGreaterThan(1)
  })

  it('returns empty array when no match', () => {
    expect(filterProducts(products, 'zzzzz')).toHaveLength(0)
  })

  it('returns empty array for empty input list', () => {
    expect(filterProducts([], 'orquídea')).toHaveLength(0)
  })
})
