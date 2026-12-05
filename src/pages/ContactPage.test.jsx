import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ContactPage } from './ContentPages.jsx'

vi.mock('../lib/api.js', () => ({
  api: { post: vi.fn(), get: vi.fn() },
  assetUrl: (p) => p ?? '',
}))

import { api } from '../lib/api.js'

const renderPage = () => {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

beforeEach(() => vi.clearAllMocks())

describe('ContactPage', () => {
  it('submits valid data to the API and shows the success state', async () => {
    api.post.mockResolvedValue({ status: 201, data: { ok: true } })
    const user = userEvent.setup()
    renderPage()

    await user.type(screen.getByLabelText('Name'), 'QA Tester')
    await user.type(screen.getByLabelText('Email'), 'qa@example.com')
    await user.type(screen.getByLabelText('Message'), 'Hello there')
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/public/contact', {
      name: 'QA Tester', email: 'qa@example.com', message: 'Hello there',
    }))
    expect(await screen.findByText('Message sent successfully!')).toBeInTheDocument()
    // Form resets after success.
    expect(screen.getByLabelText('Name')).toHaveValue('')
  })

  it('shows an error state when the API rejects the submission', async () => {
    api.post.mockRejectedValue({ response: { data: { error: { message: 'Invalid input' } } } })
    const user = userEvent.setup()
    renderPage()

    await user.type(screen.getByLabelText('Name'), 'QA')
    await user.type(screen.getByLabelText('Email'), 'qa@example.com')
    await user.type(screen.getByLabelText('Message'), 'Hello')
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    expect(await screen.findByText('Failed to send message. Please try again.')).toBeInTheDocument()
  })

  it('disables the submit button while the request is in flight', async () => {
    let resolvePost
    api.post.mockReturnValue(new Promise((r) => { resolvePost = r }))
    const user = userEvent.setup()
    renderPage()

    await user.type(screen.getByLabelText('Name'), 'QA')
    await user.type(screen.getByLabelText('Email'), 'qa@example.com')
    await user.type(screen.getByLabelText('Message'), 'Hello')
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    expect(await screen.findByRole('button', { name: 'Sending...' })).toBeDisabled()
    resolvePost({ status: 201, data: { ok: true } })
    await waitFor(() => expect(screen.getByRole('button', { name: 'Send message' })).toBeEnabled())
  })
})
