import { describe, it, expect } from 'vitest'
import { buildSchema, errMsg, getIn, setIn, toDefaults, toPayload } from './lib.js'

describe('errMsg', () => {
  it('prefers the first zod field error', () => {
    const e = { response: { data: { error: { message: 'Invalid input', details: { fieldErrors: { title: ['This field is required'], slug: ['Bad'] } } } } } }
    expect(errMsg(e)).toBe('title: This field is required')
  })

  it('falls back to the server message, then the axios message', () => {
    expect(errMsg({ response: { data: { error: { message: 'Email or password is incorrect' } } } })).toBe('Email or password is incorrect')
    expect(errMsg(new Error('Network Error'))).toBe('Network Error')
    expect(errMsg({})).toBe('Something went wrong')
  })
})

describe('getIn / setIn', () => {
  it('reads and writes nested paths', () => {
    const o = {}
    setIn(o, 'primaryCta.label', 'Go')
    expect(getIn(o, 'primaryCta.label')).toBe('Go')
    expect(getIn(o, 'missing.path')).toBeUndefined()
  })
})

describe('toDefaults', () => {
  const fields = [
    { name: 'title', type: 'text', required: true },
    { name: 'published', type: 'checkbox' },
    { name: 'image', type: 'image' },
    { name: 'publishedAt', type: 'date' },
    { name: 'items', type: 'stringList' },
  ]

  it('creates blank values for a new row and marks it published', () => {
    const d = toDefaults(fields, null)
    expect(d.title).toBe('')
    expect(d.published).toBe(true)
    expect(d.image).toBeNull()
    expect(d.items).toEqual([])
    expect(d.publishedAt).toBe('')
  })

  it('keeps existing row values and formats dates', () => {
    const d = toDefaults(fields, { title: 'Hello', published: false, image: '/uploads/a.png', publishedAt: '2026-01-15T00:00:00.000Z' })
    expect(d.title).toBe('Hello')
    expect(d.published).toBe(false)
    expect(d.image).toBe('/uploads/a.png')
    expect(d.publishedAt).toBe('2026-01-15')
  })
})

describe('toPayload', () => {
  it('turns empty optional strings into null and drops empty dates', () => {
    const fields = [
      { name: 'title', type: 'text', required: true },
      { name: 'image', type: 'image' },
      { name: 'url', type: 'url' },
      { name: 'publishedAt', type: 'date' },
      { name: 'published', type: 'checkbox' },
    ]
    const p = toPayload(fields, { title: 'Keep', image: '', url: '', publishedAt: '', published: true })
    expect(p).toEqual({ title: 'Keep', image: null, url: null, published: true })
  })
})

describe('buildSchema', () => {
  it('requires required text fields', () => {
    const schema = buildSchema([{ name: 'title', type: 'text', required: true }])
    expect(schema.safeParse({ title: '  ' }).success).toBe(false)
    expect(schema.safeParse({ title: 'ok' }).success).toBe(true)
  })

  it('validates urls and allows empty optional urls', () => {
    const schema = buildSchema([{ name: 'url', type: 'url' }])
    expect(schema.safeParse({ url: '' }).success).toBe(true)
    expect(schema.safeParse({ url: 'not-a-url' }).success).toBe(false)
    expect(schema.safeParse({ url: 'https://example.com' }).success).toBe(true)
  })

  it('enforces custom patterns such as slugs', () => {
    const schema = buildSchema([{ name: 'slug', type: 'text', required: true, pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/, patternMessage: 'bad slug' }])
    expect(schema.safeParse({ slug: 'Bad Slug' }).success).toBe(false)
    expect(schema.safeParse({ slug: 'good-slug-1' }).success).toBe(true)
  })

  it('validates checkboxes as booleans', () => {
    const schema = buildSchema([{ name: 'published', type: 'checkbox' }])
    expect(schema.safeParse({ published: true }).success).toBe(true)
    expect(schema.safeParse({ published: 'yes' }).success).toBe(false)
  })
})
