import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { fetchProduct } from '../api/products'
import Description from '../components/Description'
import Header from '../components/Header'
import Image from '../components/Image'
import type { Product } from '../types/product'

function Detail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) {
      navigate('/', { replace: true })
      return
    }
    fetchProduct(id)
      .then(setProduct)
      .catch(() => navigate('/', { replace: true }))
      .finally(() => setLoading(false))
  }, [id, navigate])

  const breadcrumbs = [
    { label: 'Inicio', to: '/' },
    { label: product?.name ?? '…' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header breadcrumbs={breadcrumbs} />
      <main className="mx-auto max-w-4xl px-4 py-8">
        {loading && (
          <div className="flex justify-center py-20 text-gray-400">
            <svg
              className="h-8 w-8 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          </div>
        )}

        {!loading && product && (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">Detalle</h1>
              <Link to="/" className="text-sm text-leaf-700 hover:underline">
                ← Volver
              </Link>
            </div>
          <div className="flex flex-col gap-8 sm:flex-row">
            <div className="w-full sm:w-72 shrink-0">
              <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm aspect-square">
                <Image
                  src={product.imgUrl}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                <p className="mt-1 text-base italic text-gray-500">{product.binomialName}</p>
              </div>
              <Description product={product} />
            </div>
          </div>
          </>
        )}
      </main>
    </div>
  )
}

export default Detail
