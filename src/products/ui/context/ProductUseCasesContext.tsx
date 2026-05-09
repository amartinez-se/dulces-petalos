import { createContext, useContext } from 'react'
import type { GetProductsUseCase } from '../../application/GetProductsUseCase'
import type { GetProductByIdUseCase } from '../../application/GetProductByIdUseCase'

interface ProductUseCases {
  getProducts: GetProductsUseCase
  getProductById: GetProductByIdUseCase
}

const ProductUseCasesContext = createContext<ProductUseCases | null>(null)

export function ProductUseCasesProvider({
  children,
  getProducts,
  getProductById,
}: React.PropsWithChildren<ProductUseCases>) {
  return (
    <ProductUseCasesContext.Provider value={{ getProducts, getProductById }}>
      {children}
    </ProductUseCasesContext.Provider>
  )
}

export function useProductUseCases(): ProductUseCases {
  const ctx = useContext(ProductUseCasesContext)
  if (!ctx) throw new Error('useProductUseCases must be used inside ProductUseCasesProvider')
  return ctx
}
