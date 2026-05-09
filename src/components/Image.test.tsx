import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Image from './Image'

describe('Image', () => {
  it('renders with the given src and alt', () => {
    render(<Image src="https://example.com/plant.jpg" alt="Orquídea" />)
    const img = screen.getByRole('img', { name: 'Orquídea' })
    expect(img).toHaveAttribute('src', 'https://example.com/plant.jpg')
  })

  it('applies className to the img element', () => {
    render(<Image src="x.jpg" alt="test" className="w-full" />)
    expect(screen.getByRole('img')).toHaveClass('w-full')
  })

  it('replaces src with a data-URI fallback on load error', () => {
    render(<Image src="broken.jpg" alt="broken" />)
    const img = screen.getByRole('img')
    fireEvent.error(img)
    expect(img.getAttribute('src')).toMatch(/^data:image\/svg\+xml/)
  })
})
