import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Day 10 challenge page', () => {
  it('renders the Figma navigation, headline, and full tag chain', () => {
    render(<App />)

    expect(screen.getByText('DAY 10')).toBeInTheDocument()
    expect(screen.getByText('FUN & INTERESTING')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '30 days challenge' })).toBeInTheDocument()
    expect(screen.getAllByTestId('trail-tag')).toHaveLength(15)
    expect(screen.getByRole('button', { name: 'Enable motion sound' })).toBeInTheDocument()
  })
})
