import { useEffect, useState } from 'react'
import { filterProducts } from '../../domain/filterProducts'
import { useProductUseCases } from '../context/ProductUseCasesContext'
import type { Product } from '../../domain/Product'

interface UseProductListResult {
  products: Product[]
  loading: boolean
  error: string | null
  query: string
  setQuery: (q: string) => void
}

export function useProductList(): UseProductListResult {
  const { getProducts } = useProductUseCases()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    getProducts
      .execute()
      .then(setProducts)
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : 'Error desconocido'),
      )
      .finally(() => setLoading(false))
  }, [getProducts])

  return {
    products: filterProducts(products, query),
    loading,
    error,
    query,
    setQuery,
  }
}
