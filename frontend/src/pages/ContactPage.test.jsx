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

    await user.type(screen.getByLabelText('Nama lengkap'), 'QA Tester')
    await user.type(screen.getByLabelText('Alamat email'), 'qa@example.com')
    await user.type(screen.getByLabelText('Nomor telepon'), '+1 555 0100')
    await user.type(screen.getByLabelText('Perusahaan / nama bisnis'), 'QA Co')
    await user.type(screen.getByLabelText('Pesan Anda'), 'Hello there')
    await user.click(screen.getByLabelText(/Saya menyetujui/))
    await user.click(screen.getByRole('button', { name: 'Kirim pesan' }))

    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/public/contact', {
      name: 'QA Tester', email: 'qa@example.com', phone: '+1 555 0100', company: 'QA Co', message: 'Hello there', consent: true,
    }))
    expect(await screen.findByText('Pesan berhasil terkirim!')).toBeInTheDocument()
    // Form resets after success.
    expect(screen.getByLabelText('Nama lengkap')).toHaveValue('')
  })

  it('shows phone, email and address from the footer settings', async () => {
    api.get.mockResolvedValue({ data: { footer: { phone: '+1-001-234-5678', email: 'info@mywebsite.com', address: '100 Business Plaza, Suite 200\nNew Rochelle, NY 10801', social: [{ platform: 'Facebook', url: 'https://example.com/fb' }] } } })
    renderPage()

    expect(await screen.findByRole('link', { name: '+1-001-234-5678' })).toHaveAttribute('href', 'tel:+1-001-234-5678')
    expect(screen.getByRole('link', { name: 'info@mywebsite.com' })).toHaveAttribute('href', 'mailto:info@mywebsite.com')
    expect(screen.getByText(/100 Business Plaza, Suite 200/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Facebook' })).toHaveAttribute('href', 'https://example.com/fb')
    expect(screen.getByText('Jam operasional')).toBeInTheDocument()
  })

  it('shows an error state when the API rejects the submission', async () => {
    api.post.mockRejectedValue({ response: { data: { error: { message: 'Input tidak valid' } } } })
    const user = userEvent.setup()
    renderPage()

    await user.type(screen.getByLabelText('Nama lengkap'), 'QA')
    await user.type(screen.getByLabelText('Alamat email'), 'qa@example.com')
    await user.type(screen.getByLabelText('Pesan Anda'), 'Hello')
    await user.click(screen.getByLabelText(/Saya menyetujui/))
    await user.click(screen.getByRole('button', { name: 'Kirim pesan' }))

    expect(await screen.findByText('Gagal mengirim pesan. Silakan coba lagi.')).toBeInTheDocument()
  })

  it('disables the submit button while the request is in flight', async () => {
    let resolvePost
    api.post.mockReturnValue(new Promise((r) => { resolvePost = r }))
    const user = userEvent.setup()
    renderPage()

    await user.type(screen.getByLabelText('Nama lengkap'), 'QA')
    await user.type(screen.getByLabelText('Alamat email'), 'qa@example.com')
    await user.type(screen.getByLabelText('Pesan Anda'), 'Hello')
    await user.click(screen.getByLabelText(/Saya menyetujui/))
    await user.click(screen.getByRole('button', { name: 'Kirim pesan' }))

    expect(await screen.findByRole('button', { name: 'Mengirim...' })).toBeDisabled()
    resolvePost({ status: 201, data: { ok: true } })
    await waitFor(() => expect(screen.getByRole('button', { name: 'Kirim pesan' })).toBeEnabled())
  })
})