import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import AdminGuard from './AdminGuard.jsx'

vi.mock('../lib.js', async (importOriginal) => {
  const actual = await importOriginal()
  return { ...actual, fetchMe: vi.fn() }
})

import { fetchMe } from '../lib.js'

const renderGuard = () => {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/admin" element={<AdminGuard />}>
            <Route index element={<div>protected content</div>} />
          </Route>
          <Route path="/admin/login" element={<div>login page</div>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

beforeEach(() => vi.clearAllMocks())

describe('AdminGuard', () => {
  it('shows a spinner while the session is being checked', async () => {
    fetchMe.mockReturnValue(new Promise(() => {})) // never resolves
    renderGuard()
    expect(screen.getByLabelText('Loading')).toBeInTheDocument()
    expect(screen.queryByText('protected content')).not.toBeInTheDocument()
  })

  it('redirects to the login page when there is no valid session', async () => {
    fetchMe.mockRejectedValue({ response: { status: 401 } })
    renderGuard()
    expect(await screen.findByText('login page')).toBeInTheDocument()
    expect(screen.queryByText('protected content')).not.toBeInTheDocument()
  })

  it('renders protected content when the session is valid', async () => {
    fetchMe.mockResolvedValue({ id: 'u1', email: 'admin@example.com', role: 'ADMIN' })
    renderGuard()
    expect(await screen.findByText('protected content')).toBeInTheDocument()
  })
})
