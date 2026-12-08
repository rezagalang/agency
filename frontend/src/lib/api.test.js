import { describe, it, expect } from 'vitest'
import { assetUrl } from './api.js'

describe('assetUrl', () => {
  it('returns empty string for empty input', () => {
    expect(assetUrl(null)).toBe('')
    expect(assetUrl(undefined)).toBe('')
    expect(assetUrl('')).toBe('')
  })

  it('keeps absolute http(s) URLs untouched', () => {
    expect(assetUrl('https://images.unsplash.com/photo-123?w=800')).toBe('https://images.unsplash.com/photo-123?w=800')
    expect(assetUrl('http://example.com/a.png')).toBe('http://example.com/a.png')
  })

  it('prefixes backend paths with the API origin', () => {
    const api = (import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api').replace(/\/api$/, '')
    expect(assetUrl('/uploads/abc.png')).toBe(`${api}/uploads/abc.png`)
  })
})
