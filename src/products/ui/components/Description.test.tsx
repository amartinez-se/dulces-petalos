import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import type { Product } from '../../domain/Product'
import Description from './Description'

const base: Product = {
  id: 1,
  name: 'Orquídea',
  binomialName: 'Phalaenopsis',
  price: 25,
  imgUrl: 'https://example.com/orchid.jpg',
  wateringsPerWeek: 1,
  fertilizerType: 'nitrogen',
  heightInCm: 30,
}

describe('Description', () => {
  it('shows the product name', () => {
    render(<Description product={base} />)
    expect(screen.getByText('Orquídea')).toBeInTheDocument()
  })

  it('shows the binomial name in italics', () => {
    render(<Description product={base} />)
    const em = screen.getByText('Phalaenopsis')
    expect(em.tagName).toBe('EM')
  })

  it('shows the formatted price', () => {
    render(<Description product={base} />)
    expect(screen.getByText(/25/)).toBeInTheDocument()
  })

  it('shows waterings per week', () => {
    render(<Description product={base} />)
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  it('shows height with cm unit', () => {
    render(<Description product={base} />)
    expect(screen.getByText('30 cm')).toBeInTheDocument()
  })

  it('maps nitrogen fertilizerType to "Nitrogenado"', () => {
    render(<Description product={base} />)
    expect(screen.getByText('Nitrogenado')).toBeInTheDocument()
  })

  it('maps phosphorus fertilizerType to "Fosforado"', () => {
    render(<Description product={{ ...base, fertilizerType: 'phosphorus' }} />)
    expect(screen.getByText('Fosforado')).toBeInTheDocument()
  })

  it('renders all field labels', () => {
    render(<Description product={base} />)
    expect(screen.getByText('Nombre')).toBeInTheDocument()
    expect(screen.getByText('Nombre científico')).toBeInTheDocument()
    expect(screen.getByText('Precio')).toBeInTheDocument()
    expect(screen.getByText('Riegos por semana')).toBeInTheDocument()
    expect(screen.getByText('Tipo de fertilizante')).toBeInTheDocument()
    expect(screen.getByText('Altura')).toBeInTheDocument()
  })
})
