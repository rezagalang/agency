import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import LoginPage from './LoginPage.jsx'

vi.mock('../../lib/api.js', () => ({
  api: { post: vi.fn(), get: vi.fn() },
  assetUrl: (p) => p ?? '',
}))

import { api } from '../../lib/api.js'

const renderLogin = () => {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={['/admin/login']}>
        <Routes>
          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin" element={<div>dashboard reached</div>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

beforeEach(() => vi.clearAllMocks())

describe('LoginPage', () => {
  it('shows client-side validation without calling the API', async () => {
    const user = userEvent.setup()
    renderLogin()

    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByText('Enter a valid email address')).toBeInTheDocument()
    expect(api.post).not.toHaveBeenCalled()

    await user.type(screen.getByLabelText('Email'), 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByText('Enter a valid email address')).toBeInTheDocument()
    expect(api.post).not.toHaveBeenCalled()
  })

  it('posts credentials and navigates to the dashboard on success', async () => {
    api.post.mockResolvedValue({ data: { user: { id: 'u1', email: 'admin@example.com', role: 'ADMIN' } } })
    const user = userEvent.setup()
    renderLogin()

    await user.type(screen.getByLabelText('Email'), 'admin@example.com')
    await user.type(screen.getByLabelText('Password'), 'secret-password')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/auth/login', {
      email: 'admin@example.com', password: 'secret-password',
    }))
    expect(await screen.findByText('dashboard reached')).toBeInTheDocument()
  })

  it('shows the server error for bad credentials and stays on the login page', async () => {
    api.post.mockRejectedValue({ response: { data: { error: { code: 'INVALID_CREDENTIALS', message: 'Email or password is incorrect' } } } })
    const user = userEvent.setup()
    renderLogin()

    await user.type(screen.getByLabelText('Email'), 'admin@example.com')
    await user.type(screen.getByLabelText('Password'), 'wrong-password')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Email or password is incorrect')
    expect(screen.queryByText('dashboard reached')).not.toBeInTheDocument()
  })
})
