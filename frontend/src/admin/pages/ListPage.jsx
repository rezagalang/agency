import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowDown, ArrowUp, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { api, assetUrl } from '../../lib/api.js'
import { modules } from '../config.js'
import { buildSchema, errMsg, toDefaults, toPayload } from '../lib.js'
import { Btn, EmptyState, ErrorState, Modal, Spinner, inputCls } from '../ui.jsx'
import ConfigForm from '../ConfigForm.jsx'
import { useToast } from '../ToastProvider.jsx'

const PAGE_SIZE = 10
const fmt = (d) => new Date(d).toLocaleDateString('id-ID', { dateStyle: 'medium', timeZone: 'UTC' })

export default function ListPage() {
  const { module } = useParams()
  const mod = modules[module]
  if (!mod) return <ErrorState error={new Error('Bagian ini tidak ada.')} />
  return <ModuleList key={module} path={module} mod={mod} />
}

function ModuleList({ path, mod }) {
  const qc = useQueryClient()
  const toast = useToast()
  const [page, setPage] = useState(1)
  const [q, setQ] = useState('')
  const [dq, setDq] = useState('')
  const [pub, setPub] = useState('')
  const [editing, setEditing] = useState(null) // { row } — row null = create
  const [deleting, setDeleting] = useState(null)

  useEffect(() => { const t = setTimeout(() => { setDq(q); setPage(1) }, 300); return () => clearTimeout(t) }, [q])

  const list = useQuery({
    queryKey: ['admin', path, { page, dq, pub }],
    queryFn: () => api.get(`/admin/${path}`, { params: { page, pageSize: PAGE_SIZE, q: dq || undefined, published: pub || undefined } }).then((r) => r.data),
    placeholderData: keepPreviousData,
  })
  const parents = useQuery({
    enabled: path === 'nav-items' && !!editing,
    queryKey: ['admin', path, 'parents'],
    queryFn: () => api.get(`/admin/${path}`, { params: { pageSize: 100 } }).then((r) => r.data.items),
  })
  const parentOptions = (parents.data ?? []).filter((p) => !p.parentId && p.id !== editing?.row?.id).map((p) => ({ value: p.id, label: p.label }))

  // Opsi untuk field relasi (mis. kategori case study), dimuat saat form dibuka.
  const opts = useQuery({
    enabled: !!mod.options && !!editing,
    queryKey: ['admin', path, 'options'],
    queryFn: async () => Object.fromEntries(await Promise.all(Object.entries(mod.options).map(async ([k, o]) => {
      const items = (await api.get(`/admin/${o.path}`, { params: { pageSize: 100 } })).data.items
      return [k, items.map((x) => ({ value: x.id, label: x[o.label] }))]
    }))),
  })
  const optionSets = opts.data ?? {}

  const refresh = () => { qc.invalidateQueries({ queryKey: ['admin'] }); qc.invalidateQueries({ queryKey: ['home'] }); qc.invalidateQueries({ queryKey: ['about'] }) }
  const onError = (e) => toast.error(errMsg(e))

  const save = useMutation({
    mutationFn: ({ id, data }) => (id ? api.patch(`/admin/${path}/${id}`, data) : api.post(`/admin/${path}`, data)),
    onSuccess: (_, v) => { toast.success(v.id ? 'Tersimpan' : `Berhasil membuat ${mod.singular}`); setEditing(null); refresh() },
    onError,
  })
  const toggle = useMutation({
    mutationFn: (row) => api.patch(`/admin/${path}/${row.id}`, { published: !row.published }),
    onSuccess: (_, row) => { toast.success(row.published ? 'Tidak dipublikasikan' : 'Dipublikasikan'); refresh() },
    onError,
  })
  const move = useMutation({
    mutationFn: ([a, b]) => Promise.all([api.patch(`/admin/${path}/${a.id}`, { sortOrder: b.sortOrder }), api.patch(`/admin/${path}/${b.id}`, { sortOrder: a.sortOrder })]),
    onSuccess: refresh, onError,
  })
  const del = useMutation({
    mutationFn: (row) => api.delete(`/admin/${path}/${row.id}`),
    onSuccess: () => { toast.success('Dihapus'); setDeleting(null); refresh() },
    onError,
  })

  const items = list.data?.items ?? []
  const total = list.data?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const filtered = !!(dq || pub)
  const atLimit = !!mod.max && !filtered && total >= mod.max

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl">{mod.title}</h1>
        <Btn disabled={atLimit} onClick={() => setEditing({ row: null })}><Plus size={16} aria-hidden="true" />Tambah {mod.singular}</Btn>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-3 top-3 text-body" aria-hidden="true" />
          <input className={`${inputCls} h-10 pl-9`} placeholder="Cari…" aria-label="Cari" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className={`${inputCls} h-10 w-auto`} aria-label="Filter berdasarkan status" value={pub} onChange={(e) => { setPub(e.target.value); setPage(1) }}>
          <option value="">Semua status</option><option value="true">Dipublikasikan</option><option value="false">Tidak dipublikasikan</option>
        </select>
      </div>

      <div className="mt-6 border border-line">
        {list.isLoading ? <Spinner /> : list.isError ? <ErrorState error={list.error} onRetry={list.refetch} /> : items.length === 0 ? (
          <EmptyState title={filtered ? 'Tidak ada hasil' : `Belum ada ${mod.title.toLowerCase()}`} text={filtered ? 'Coba pencarian atau filter yang berbeda.' : `Tambahkan ${mod.singular} pertama Anda agar tampil di situs web.`}
            action={!filtered && <Btn onClick={() => setEditing({ row: null })}>Tambah {mod.singular}</Btn>} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-soft text-xs text-heading"><tr>
                {mod.columns.map((c) => <th key={c.key} scope="col" className="px-4 py-3 font-semibold">{c.label}</th>)}
                <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Aksi</th>
              </tr></thead>
              <tbody>
                {items.map((row, i) => (
                  <tr key={row.id} className="border-t border-line">
                    {mod.columns.map((c) => (
                      <td key={c.key} className="max-w-xs truncate px-4 py-3">
                        {c.type === 'image' ? (row[c.key] ? <img src={assetUrl(row[c.key])} alt="" className="h-10 w-14 object-cover" /> : <span className="block h-10 w-14 bg-soft" />)
                          : c.type === 'date' ? fmt(row[c.key]) : <span className={c === mod.columns.find((x) => !x.type) ? 'font-medium text-heading' : ''}>{row[c.key]}</span>}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <button onClick={() => toggle.mutate(row)} aria-pressed={row.published} title="Klik untuk mengubah"
                        className={`px-2 py-0.5 text-xs ${row.published ? 'bg-emerald-50 text-emerald-700' : 'bg-soft text-body'}`}>{row.published ? 'Dipublikasikan' : 'Tidak dipublikasikan'}</button>
                    </td>
                    <td className="px-4 py-3"><div className="flex justify-end gap-1">
                      {mod.reorder && <>
                        <Btn variant="ghost" size="sm" aria-label="Pindah ke atas" disabled={i === 0 || filtered} onClick={() => move.mutate([row, items[i - 1]])}><ArrowUp size={14} /></Btn>
                        <Btn variant="ghost" size="sm" aria-label="Pindah ke bawah" disabled={i === items.length - 1 || filtered} onClick={() => move.mutate([row, items[i + 1]])}><ArrowDown size={14} /></Btn>
                      </>}
                      <Btn variant="ghost" size="sm" aria-label="Ubah" onClick={() => setEditing({ row })}><Pencil size={14} /></Btn>
                      <Btn variant="ghost" size="sm" aria-label="Hapus" onClick={() => setDeleting(row)}><Trash2 size={14} /></Btn>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {total > 0 && (
          <div className="flex items-center justify-between border-t border-line px-4 py-3 text-sm">
            <span>{(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, total)} dari {total}</span>
            <div className="flex items-center gap-2">
              <Btn variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Sebelumnya</Btn>
              <span>Halaman {page} dari {pages}</span>
              <Btn variant="secondary" size="sm" disabled={page >= pages} onClick={() => setPage(page + 1)}>Berikutnya</Btn>
            </div>
          </div>
        )}
      </div>
      {mod.max && <p className="mt-3 text-xs">Maksimal {mod.max} {mod.singular}. Gambar bergantian otomatis sesuai urutan di daftar ini.</p>}
      {mod.reorder && <p className="mt-3 text-xs">Pengurutan hanya tersedia saat tidak ada pencarian atau filter yang aktif. Urutan baru langsung tampil di situs web.</p>}

      {editing && (
        <Modal title={editing.row ? `Ubah ${mod.singular}` : `Tambah ${mod.singular}`} onClose={() => setEditing(null)} wide>
          <ConfigForm fields={mod.fields} schema={buildSchema(mod.fields)} defaultValues={toDefaults(mod.fields, editing.row)} parentOptions={parentOptions} optionSets={optionSets}
            busy={save.isPending} submitLabel={editing.row ? 'Simpan perubahan' : `Buat ${mod.singular}`} onCancel={() => setEditing(null)}
            onSubmit={(v) => save.mutate({ id: editing.row?.id, data: toPayload(mod.fields, v) })} />
        </Modal>
      )}
      {deleting && (
        <Modal title={`Hapus ${mod.singular}?`} onClose={() => setDeleting(null)}>
          <p className="text-sm">Item ini akan dihapus permanen dari situs web dan tidak dapat dikembalikan.</p>
          <div className="mt-6 flex justify-end gap-2">
            <Btn variant="secondary" onClick={() => setDeleting(null)}>Batal</Btn>
            <Btn variant="danger" busy={del.isPending} onClick={() => del.mutate(deleting)}>Hapus</Btn>
          </div>
        </Modal>
      )}
    </div>
  )
}