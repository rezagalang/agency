import { useRef, useState } from 'react'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Copy, Trash2, Upload } from 'lucide-react'
import { api, assetUrl } from '../../lib/api.js'
import { Btn, EmptyState, ErrorState, Modal, Spinner } from '../ui.jsx'
import { uploadImage } from '../fields.jsx'
import { errMsg } from '../lib.js'
import { useToast } from '../ToastProvider.jsx'

const SIZE = 24
const kb = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`)

export default function MediaPage() {
  const qc = useQueryClient()
  const toast = useToast()
  const ref = useRef(null)
  const [page, setPage] = useState(1)
  const [deleting, setDeleting] = useState(null)
  const list = useQuery({ queryKey: ['admin', 'media', page], queryFn: () => api.get('/admin/media', { params: { page, pageSize: SIZE } }).then((r) => r.data), placeholderData: keepPreviousData })
  const refresh = () => qc.invalidateQueries({ queryKey: ['admin', 'media'] })

  const up = useMutation({ mutationFn: uploadImage, onSuccess: () => { toast.success('Uploaded'); setPage(1); refresh() }, onError: (e) => toast.error(errMsg(e)) })
  const del = useMutation({ mutationFn: (m) => api.delete(`/admin/media/${m.id}`), onSuccess: () => { toast.success('Deleted'); setDeleting(null); refresh() }, onError: (e) => toast.error(errMsg(e)) })

  const copy = async (m) => { try { await navigator.clipboard.writeText(m.path); toast.success('Path copied') } catch { toast.error('Couldn’t copy the path') } }
  const pages = Math.max(1, Math.ceil((list.data?.total ?? 0) / SIZE))

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl">Media library</h1>
        <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) up.mutate(f) }} />
        <Btn busy={up.isPending} onClick={() => ref.current?.click()}><Upload size={16} aria-hidden="true" />Upload image</Btn>
      </div>
      <p className="mt-1 text-sm">JPG, PNG, WebP or GIF, up to 2 MB. Images are converted to WebP automatically. To replace an image on the site, upload a new one and select it in the form, then delete the old one here.</p>

      <div className="mt-6">
        {list.isLoading ? <Spinner /> : list.isError ? <ErrorState error={list.error} onRetry={list.refetch} /> : list.data.items.length === 0 ? (
          <EmptyState title="No images yet" text="Upload an image to use it across the website." action={<Btn onClick={() => ref.current?.click()}>Upload image</Btn>} />
        ) : (
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
            {list.data.items.map((m) => (
              <li key={m.id} className="border border-line">
                <img src={assetUrl(m.path)} alt={m.alt || m.filename} className="aspect-square w-full object-cover" loading="lazy" />
                <div className="p-2">
                  <p className="truncate text-xs text-heading" title={m.filename}>{m.filename}</p>
                  <p className="text-xs">{kb(m.size)}</p>
                  <div className="mt-2 flex gap-1">
                    <Btn variant="secondary" size="sm" aria-label="Copy path" onClick={() => copy(m)}><Copy size={12} /></Btn>
                    <Btn variant="secondary" size="sm" aria-label="Delete image" onClick={() => setDeleting(m)}><Trash2 size={12} /></Btn>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      {list.data?.total > SIZE && (
        <div className="mt-6 flex items-center justify-end gap-2 text-sm">
          <Btn variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Btn>
          <span>Page {page} of {pages}</span>
          <Btn variant="secondary" size="sm" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</Btn>
        </div>
      )}
      {deleting && (
        <Modal title="Delete image?" onClose={() => setDeleting(null)}>
          <p className="text-sm">The file is removed from the server. Any place still using it will show a placeholder.</p>
          <div className="mt-6 flex justify-end gap-2">
            <Btn variant="secondary" onClick={() => setDeleting(null)}>Cancel</Btn>
            <Btn variant="danger" busy={del.isPending} onClick={() => del.mutate(deleting)}>Delete</Btn>
          </div>
        </Modal>
      )}
    </div>
  )
}