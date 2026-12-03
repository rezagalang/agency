import { Navigate, Outlet } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchMe } from '../lib.js'
import { Spinner } from '../ui.jsx'

export default function AdminGuard() {
  const { isLoading, isError } = useQuery({ queryKey: ['me'], queryFn: fetchMe, retry: false, staleTime: 5 * 60_000 })
  if (isLoading) return <Spinner />
  if (isError) return <Navigate to="/admin/login" replace />
  return <Outlet />
}
