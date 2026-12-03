import { useRef, useState } from 'react'
import { Controller } from 'react-hook-form'
import { useQuery } from '@tanstack/react-query'
import { ImagePlus, Library, Plus, Trash2 } from 'lucide-react'
import { api, assetUrl } from '../lib/api.js'
import { Btn, Field, Modal, Spinner, inputCls } from './ui.jsx'
import { useToast } from './ToastProvider.jsx'
import { errMsg, getIn } from './lib.js'

const MAX = 5 * 1024 * 1024
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export async function uploadImage(file) {
  if (!TYPES.includes(file.type)) throw new Error('Only JPG, PNG, WebP or GIF images are allowed')
  if (file.size > MAX) throw new Error('Image must be 5 MB or smaller')
  const fd = new FormData()
  fd.append('file', file)
  return (await api.post('/admin/media', fd)).data
}

function MediaPicker({ onPick, onClose }) {
  const q = useQuery({ queryKey: ['admin', 'media', 'picker'], queryFn: () => api.get('/admin/media', { params: { pageSize: 48 } }).then((r) => r.data) })
  return (
    <Modal title="Choose from library" onClose={onClose} wide>
      {q.isLoading ? <Spinner /> : q.data?.items.length ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {q.data.items.map((m) => (
            <li key={m.id}><button type="button" onClick={() => onPick(m.path)} className="block w-full border border-line hover:border-accent">
              <img src={assetUrl(m.path)} alt={m.alt || m.filename} className="aspect-square w-full object-cover" />
            </button></li>
          ))}
        </ul>
      ) : <p className="py-10 text-center text-sm">No images uploaded yet.</p>}
    </Modal>
  )
}

export function ImageField({ value, onChange, id }) {
  const toast = useToast()
  const ref = useRef(null)
  const [busy, setBusy] = useState(false)
  const [picking, setPicking] = useState(false)
  const onFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setBusy(true)
    try { onChange((await uploadImage(file)).path) } catch (err) { toast.error(errMsg(err)) } finally { setBusy(false) }
  }
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-24 w-36 shrink-0 items-center justify-center overflow-hidden border border-line bg-soft">
        {value ? <img src={assetUrl(value)} alt="Preview" className="h-full w-full object-cover" /> : <ImagePlus className="text-body" strokeWidth={1.25} aria-hidden="true" />}
      </div>
      <div className="flex flex-wrap gap-2">
        <input ref={ref} id={id} type="file" accept={TYPES.join(',')} className="sr-only" onChange={onFile} />
        <Btn type="button" variant="secondary" size="sm" busy={busy} onClick={() => ref.current?.click()}>{value ? 'Replace' : 'Upload'}</Btn>
        <Btn type="button" variant="secondary" size="sm" onClick={() => setPicking(true)}><Library size={14} aria-hidden="true" />Library</Btn>
        {value && <Btn type="button" variant="ghost" size="sm" onClick={() => onChange(null)}>Remove</Btn>}
      </div>
      {picking && <MediaPicker onClose={() => setPicking(false)} onPick={(p) => { onChange(p); setPicking(false) }} />}
    </div>
  )
}

function StringListField({ value = [], onChange }) {
  const set = (i, v) => onChange(value.map((x, j) => (j === i ? v : x)))
  return (
    <div className="space-y-2">
      {value.map((v, i) => (
        <div key={i} className="flex gap-2">
          <input className={`${inputCls} h-10`} value={v} onChange={(e) => set(i, e.target.value)} aria-label={`Item ${i + 1}`} />
          <Btn type="button" variant="ghost" aria-label="Remove item" onClick={() => onChange(value.filter((_, j) => j !== i))}><Trash2 size={16} /></Btn>
        </div>
      ))}
      <Btn type="button" variant="secondary" size="sm" onClick={() => onChange([...value, ''])}><Plus size={14} aria-hidden="true" />Add item</Btn>
    </div>
  )
}

function ImageListField({ value = [], onChange, count }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }, (_, i) => (
        <ImageField key={i} value={value[i] ?? null} onChange={(v) => { const n = Array.from({ length: count }, (_, j) => value[j] ?? null); n[i] = v; onChange(n) }} />
      ))}
    </div>
  )
}

export function FieldRenderer({ f, control, register, errors, parentOptions = [] }) {
  const id = `f-${f.name}`
  const error = getIn(errors, f.name)?.message
  const reg = register(f.name, { required: f.required ? 'This field is required' : false })
  let input
  if (f.type === 'textarea') input = <textarea id={id} rows={f.rows ?? 4} className={`${inputCls} py-2`} {...reg} />
  else if (f.type === 'select' || f.type === 'parent') {
    const opts = f.type === 'parent' ? parentOptions : f.options
    input = (
      <select id={id} className={`${inputCls} h-10`} {...reg}>
        <option value="">{f.type === 'parent' ? 'None (top level)' : 'Select…'}</option>
        {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    )
  } else if (f.type === 'checkbox') {
    return (
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-heading"><input type="checkbox" className="h-4 w-4 accent-[#10265d]" {...reg} />{f.label}</label>
        {f.hint && <p className="mt-1 text-xs">{f.hint}</p>}
      </div>
    )
  } else if (['image', 'stringList', 'imageList'].includes(f.type)) {
    input = (
      <Controller name={f.name} control={control} render={({ field }) =>
        f.type === 'image' ? <ImageField id={id} value={field.value} onChange={field.onChange} />
        : f.type === 'stringList' ? <StringListField value={field.value} onChange={field.onChange} />
        : <ImageListField value={field.value} onChange={field.onChange} count={f.count} />} />
    )
  } else input = <input id={id} type={f.type === 'date' ? 'date' : f.type === 'url' ? 'url' : 'text'} className={`${inputCls} h-10`} {...reg} />
  return <Field label={f.label} hint={f.hint} error={error} htmlFor={id}>{input}</Field>
}
