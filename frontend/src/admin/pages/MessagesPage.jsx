import { useState } from 'react'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Mail, Trash2 } from 'lucide-react'
import { api } from '../../lib/api.js'
import { Btn, EmptyState, ErrorState, Modal, Spinner } from '../ui.jsx'
import { errMsg } from '../lib.js'
import { useToast } from '../ToastProvider.jsx'

const SIZE = 20
const fmt = (d) => new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(d))

// Pesan dari formulir Contact di website.
export default function MessagesPage() {
  const qc = useQueryClient()
  const toast = useToast()
  const [page, setPage] = useState(1)
  const [onlyUnread, setOnlyUnread] = useState(false)
  const [open, setOpen] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const list = useQuery({
    queryKey: ['admin', 'messages', page, onlyUnread],
    queryFn: () => api.get('/admin/messages', { params: { page, pageSize: SIZE, ...(onlyUnread && { unread: 'true' }) } }).then((r) => r.data),
    placeholderData: keepPreviousData,
  })
  const refresh = () => qc.invalidateQueries({ queryKey: ['admin', 'messages'] })

  const mark = useMutation({
    mutationFn: ({ id, read }) => api.patch(`/admin/messages/${id}`, { read }).then((r) => r.data),
    onSuccess: (row) => { setOpen((o) => (o && o.id === row.id ? row : o)); refresh() },
    onError: (e) => toast.error(errMsg(e)),
  })
  const del = useMutation({
    mutationFn: (m) => api.delete(`/admin/messages/${m.id}`),
    onSuccess: () => { toast.success('Dihapus'); setDeleting(null); setOpen(null); refresh() },
    onError: (e) => toast.error(errMsg(e)),
  })

  const show = (m) => {
    setOpen(m)
    if (!m.read) mark.mutate({ id: m.id, read: true })
  }
  const total = list.data?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / SIZE))
  const unread = list.data?.unread ?? 0

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl">Pesan</h1>
        <div className="flex gap-2">
          <Btn variant={onlyUnread ? 'secondary' : 'primary'} size="sm" onClick={() => { setOnlyUnread(false); setPage(1) }}>Semua</Btn>
          <Btn variant={onlyUnread ? 'primary' : 'secondary'} size="sm" onClick={() => { setOnlyUnread(true); setPage(1) }}>Belum dibaca ({unread})</Btn>
        </div>
      </div>
      <p className="mt-1 text-sm">Pesan yang dikirim dari formulir Kontak di situs web, terbaru di atas.</p>

      {list.isLoading ? <Spinner /> : list.isError ? <ErrorState error={list.error} onRetry={list.refetch} /> : list.data.items.length === 0 ? (
        <EmptyState title={onlyUnread ? 'Tidak ada pesan yang belum dibaca' : 'Belum ada pesan'} text="Pesan baru dari formulir Kontak akan muncul di sini." />
      ) : (
        <ul className="mt-6 divide-y divide-line border border-line bg-white">
          {list.data.items.map((m) => (
            <li key={m.id}>
              <button type="button" onClick={() => show(m)} className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-soft">
                <span aria-hidden="true" className={`mt-2 h-2 w-2 shrink-0 rounded-full ${m.read ? 'bg-transparent' : 'bg-accent'}`} />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className={`truncate text-sm ${m.read ? 'text-heading' : 'font-semibold text-heading'}`}>{m.name} <span className="font-normal text-body">&lt;{m.email}&gt;</span></span>
                    <time className="shrink-0 text-xs">{fmt(m.createdAt)}</time>
                  </span>
                  <span className="mt-0.5 block truncate text-sm">{m.message}</span>
                </span>
                <span className="sr-only">{m.read ? 'Sudah dibaca' : 'Belum dibaca'}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {total > SIZE && (
        <div className="mt-6 flex items-center justify-center gap-4 text-sm">
          <Btn variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Sebelumnya</Btn>
          <span>Halaman {page} dari {pages}</span>
          <Btn variant="secondary" size="sm" disabled={page >= pages} onClick={() => setPage(page + 1)}>Berikutnya</Btn>
        </div>
      )}

      {open && (
        <Modal title={`Pesan dari ${open.name}`} onClose={() => setOpen(null)}>
          <p className="text-sm"><a href={`mailto:${open.email}`} className="text-accent hover:underline">{open.email}</a> · {fmt(open.createdAt)}</p>
          {(open.phone || open.company) && (
            <p className="mt-2 text-sm">
              {open.phone && <>Telepon: <a href={`tel:${open.phone}`} className="text-accent hover:underline">{open.phone}</a></>}
              {open.phone && open.company && ' · '}
              {open.company && <>Perusahaan: {open.company}</>}
            </p>
          )}
          <p className="mt-5 whitespace-pre-wrap break-words text-sm text-heading">{open.message}</p>
          <div className="mt-8 flex flex-wrap justify-between gap-3">
            <div className="flex gap-2">
              <a href={`mailto:${open.email}?subject=${encodeURIComponent('Re: pesan Anda')}`} className="inline-flex h-8 items-center justify-center gap-2 rounded-ui border border-navy bg-navy px-3 text-xs font-medium text-white transition-colors hover:bg-navy-deep"><Mail size={14} aria-hidden="true" />Balas lewat email</a>
              <Btn variant="secondary" size="sm" busy={mark.isPending} onClick={() => mark.mutate({ id: open.id, read: !open.read })}>{open.read ? 'Tandai belum dibaca' : 'Tandai sudah dibaca'}</Btn>
            </div>
            <Btn variant="secondary" size="sm" onClick={() => setDeleting(open)}><Trash2 size={14} aria-hidden="true" />Hapus</Btn>
          </div>
        </Modal>
      )}

      {deleting && (
        <Modal title="Hapus pesan?" onClose={() => setDeleting(null)}>
          <p className="text-sm">Pesan dari {deleting.name} akan dihapus secara permanen.</p>
          <div className="mt-6 flex justify-end gap-2">
            <Btn variant="secondary" onClick={() => setDeleting(null)}>Batal</Btn>
            <Btn variant="danger" busy={del.isPending} onClick={() => del.mutate(deleting)}>Hapus</Btn>
          </div>
        </Modal>
      )}
    </div>
  )
}