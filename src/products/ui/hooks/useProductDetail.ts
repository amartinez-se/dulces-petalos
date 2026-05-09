import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProductUseCases } from '../context/ProductUseCasesContext'
import type { Product } from '../../domain/Product'

interface UseProductDetailResult {
  product: Product | null
  loading: boolean
}

export function useProductDetail(id: string | undefined): UseProductDetailResult {
  const { getProductById } = useProductUseCases()
  const navigate = useNavigate()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) {
      navigate('/', { replace: true })
      return
    }
    getProductById
      .execute(id)
      .then(setProduct)
      .catch(() => navigate('/', { replace: true }))
      .finally(() => setLoading(false))
  }, [id, getProductById, navigate])

  return { product, loading }
}
