import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { HttpProductRepository } from '../products/infrastructure/HttpProductRepository'
import { GetProductsUseCase } from '../products/application/GetProductsUseCase'
import { GetProductByIdUseCase } from '../products/application/GetProductByIdUseCase'
import { ProductUseCasesProvider } from '../products/ui/context/ProductUseCasesContext'
import ProductListPage from '../products/ui/pages/ProductListPage'
import ProductDetailPage from '../products/ui/pages/ProductDetailPage'

const repo = new HttpProductRepository()
const getProducts = new GetProductsUseCase(repo)
const getProductById = new GetProductByIdUseCase(repo)

function App() {
  return (
    <ProductUseCasesProvider getProducts={getProducts} getProductById={getProductById}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ProductUseCasesProvider>
  )
}

export default App
