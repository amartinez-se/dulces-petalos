import { useEffect, useState } from 'react'
import { fetchAllProducts } from '../api/products'
import Header from '../components/Header'
import Item from '../components/Item'
import Search from '../components/Search'
import type { Product } from '../types/product'

function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchAllProducts()
      .then(setProducts)
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Error desconocido'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.binomialName.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Header breadcrumbs={[{ label: 'Inicio' }]} />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Nuestras plantas</h1>
          <Search value={query} onChange={setQuery} />
        </div>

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
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              />
            </svg>
          </div>
        )}

        {error && (
          <p className="rounded-xl bg-red-50 p-4 text-center text-sm text-red-600">{error}</p>
        )}

        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product) => (
                <Item key={product.id} product={product} />
              ))}
            </div>
            {filtered.length === 0 && (
              <p className="py-20 text-center text-gray-400">
                No se encontraron plantas para &ldquo;{query}&rdquo;
              </p>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default Home
