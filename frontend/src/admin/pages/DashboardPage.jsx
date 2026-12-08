import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { api } from '../../lib/api.js'
import Icon from '../../components/common/Icon.jsx'
import { modules } from '../config.js'
import { ErrorState, Spinner } from '../ui.jsx'

export default function DashboardPage() {
  const q = useQuery({ queryKey: ['admin', 'dashboard'], queryFn: () => api.get('/admin/dashboard').then((r) => r.data) })
  return (
    <div>
      <h1 className="text-2xl">Dasbor</h1>
      <p className="mt-1 text-sm">Kelola semua yang tampil di situs web. Perubahan langsung muncul di situs setelah Anda menyimpan.</p>
      {q.isLoading ? <Spinner /> : q.isError ? <ErrorState error={q.error} onRetry={q.refetch} /> : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Object.entries(modules).map(([k, m]) => (
            <li key={k}>
              <Link to={`/admin/${k}`} className="flex items-center gap-4 border border-line p-5 hover:border-accent">
                <Icon name={m.icon} size={28} className="text-accent" />
                <div><p className="text-2xl font-medium text-heading">{q.data[k] ?? 0}</p><p className="text-sm">{m.title}</p></div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}