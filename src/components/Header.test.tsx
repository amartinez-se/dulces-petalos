import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import Header from './Header'

function renderHeader(breadcrumbs: Parameters<typeof Header>[0]['breadcrumbs']) {
  return render(
    <MemoryRouter>
      <Header breadcrumbs={breadcrumbs} />
    </MemoryRouter>,
  )
}

describe('Header', () => {
  it('renders the logo linked to home', () => {
    renderHeader([{ label: 'Inicio' }])
    expect(screen.getByText('Dulces Pétalos').closest('a')).toHaveAttribute('href', '/')
  })

  it('renders a breadcrumb without link as the current page', () => {
    renderHeader([{ label: 'Inicio' }])
    const crumb = screen.getByText('Inicio')
    expect(crumb.tagName).toBe('SPAN')
    expect(crumb).toHaveAttribute('aria-current', 'page')
  })

  it('renders a breadcrumb with a link when to is provided', () => {
    renderHeader([{ label: 'Inicio', to: '/' }, { label: 'Orquídea' }])
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/')
  })

  it('renders the last breadcrumb as current page when multiple items', () => {
    renderHeader([{ label: 'Inicio', to: '/' }, { label: 'Orquídea' }])
    expect(screen.getByText('Orquídea').tagName).toBe('SPAN')
  })
})
