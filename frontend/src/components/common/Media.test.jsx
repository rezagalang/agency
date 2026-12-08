import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Media from './Media.jsx'

describe('Media', () => {
  it('renders an image with the backend URL for uploaded paths', () => {
    render(<Media src="/uploads/photo.png" alt="A photo" />)
    const img = screen.getByAltText('A photo')
    expect(img.src).toMatch(/\/uploads\/photo\.png$/)
    expect(img).toHaveAttribute('loading', 'lazy')
  })

  it('keeps absolute URLs untouched', () => {
    render(<Media src="https://images.unsplash.com/photo-123?w=800" alt="Remote" />)
    expect(screen.getByAltText('Remote').src).toBe('https://images.unsplash.com/photo-123?w=800')
  })

  it('renders an accessible placeholder when no image is set', () => {
    render(<Media src={null} alt="Missing" />)
    const placeholder = screen.getByRole('img', { name: 'Missing' })
    expect(placeholder).toBeInTheDocument()
  })

  it('applies the reveal attribute only when asked', () => {
    const { container, rerender } = render(<Media src="/uploads/a.png" alt="x" />)
    expect(container.querySelector('[data-reveal-img]')).toBeNull()
    rerender(<Media src="/uploads/a.png" alt="x" reveal={0.2} />)
    expect(container.querySelector('[data-reveal-img]')).not.toBeNull()
  })
})
