import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import type { Product } from '../../domain/Product'
import Item from './Item'

const mockProduct: Product = {
  id: 3,
  name: 'Lavanda',
  binomialName: 'Lavandula angustifolia',
  price: 10,
  imgUrl: 'https://example.com/lavanda.jpg',
  wateringsPerWeek: 2,
  fertilizerType: 'phosphorus',
  heightInCm: 40,
}

function renderItem(product: Product = mockProduct) {
  return render(
    <MemoryRouter>
      <Item product={product} />
    </MemoryRouter>,
  )
}

describe('Item', () => {
  it('displays the product name', () => {
    renderItem()
    expect(screen.getByText('Lavanda')).toBeInTheDocument()
  })

  it('displays the binomial name', () => {
    renderItem()
    expect(screen.getByText('Lavandula angustifolia')).toBeInTheDocument()
  })

  it('displays the formatted price', () => {
    renderItem()
    expect(screen.getByText(/10/)).toBeInTheDocument()
  })

  it('renders the product image with alt text', () => {
    renderItem()
    expect(screen.getByRole('img', { name: 'Lavanda' })).toHaveAttribute(
      'src',
      mockProduct.imgUrl,
    )
  })

  it('links to the correct product detail URL', () => {
    renderItem()
    expect(screen.getByRole('link')).toHaveAttribute('href', '/product/3')
  })
})
