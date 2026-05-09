import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Search from './Search'

describe('Search', () => {
  it('renders a search input', () => {
    render(<Search value="" onChange={() => {}} />)
    expect(screen.getByRole('searchbox')).toBeInTheDocument()
  })

  it('displays the current value', () => {
    render(<Search value="Orquídea" onChange={() => {}} />)
    expect(screen.getByRole('searchbox')).toHaveValue('Orquídea')
  })

  it('calls onChange with the typed character', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<Search value="" onChange={onChange} />)
    await user.type(screen.getByRole('searchbox'), 'a')
    expect(onChange).toHaveBeenCalledWith('a')
  })
})
