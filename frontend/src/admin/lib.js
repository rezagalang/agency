import { z } from 'zod'
import { api } from '../lib/api.js'

export const fetchMe = () => api.get('/auth/me').then((r) => r.data.user)

export const errMsg = (e) => {
  const err = e?.response?.data?.error
  const fe = err?.details?.fieldErrors
  const first = fe && Object.entries(fe).find(([, v]) => v?.length)
  return first ? `${first[0]}: ${first[1][0]}` : err?.message ?? e?.message ?? 'Terjadi kesalahan'
}

export const getIn = (o, p) => p.split('.').reduce((a, k) => a?.[k], o)
export const setIn = (o, p, v) => {
  const ks = p.split('.')
  let c = o
  ks.slice(0, -1).forEach((k) => { c[k] ??= {}; c = c[k] })
  c[ks.at(-1)] = v
  return o
}

const blank = { stringList: () => [], linkList: () => [], statList: () => [], blockList: () => [], multiSelect: () => [], imageList: () => [], image: () => null, checkbox: () => false }

export function toDefaults(fields, row) {
  const out = {}
  for (const f of fields) {
    let v = getIn(row ?? {}, f.name)
    if (v == null) v = f.name === 'published' && !row ? true : (Object.hasOwn(blank, f.type) ? blank[f.type]() : '')
    if (f.type === 'date') v = String(v).slice(0, 10)
    if (f.type === 'imageList') v = Array.from({ length: f.count }, (_, i) => v[i] ?? null)
    setIn(out, f.name, v)
  }
  return out
}

// Form -> body API. String kosong pada field opsional dikirim null; tanggal kosong dihilangkan.
export function toPayload(fields, values) {
  const out = {}
  for (const f of fields) {
    let v = values[f.name]
    if (f.type === 'date') { if (v) out[f.name] = v; continue }
    if (v === '' && !f.required) v = null
    out[f.name] = v
  }
  return out
}

export function buildSchema(fields) {
  const shape = {}
  const urlMsg = 'Masukkan URL lengkap, mis. https://example.com'
  for (const f of fields) {
    let s
    switch (f.type) {
      case 'checkbox': s = z.boolean(); break
      case 'image': s = f.required ? z.string().nullable().refine((v) => !!v, 'Gambar wajib diisi') : z.string().nullable(); break
      case 'stringList': s = z.array(z.string()); break
      case 'linkList': s = z.array(z.object({
        label: z.string().trim().min(1, 'Label wajib diisi'),
        href: z.string().trim().refine((v) => v === '' || /^(\/|https?:\/\/|mailto:|tel:)/i.test(v), 'Gunakan /path atau URL lengkap'),
      })); break
      case 'statList': s = z.array(z.object({ value: z.string().trim().min(1, 'Nilai wajib diisi'), label: z.string().trim().min(1, 'Label wajib diisi') })); break
      case 'blockList': s = z.array(z.object({ heading: z.string().trim().min(1, 'Judul wajib diisi'), body: z.string() })); break
      case 'multiSelect': s = z.array(z.string()); break
      case 'imageList': s = z.array(z.string().nullable()); break
      case 'url': s = f.required ? z.string().trim().url(urlMsg) : z.union([z.literal(''), z.string().trim().url(urlMsg)]); break
      default:
        s = f.required ? z.string().trim().min(1, 'Wajib diisi') : z.string()
        if (f.pattern) s = s.regex(f.pattern, f.patternMessage)
    }
    shape[f.name] = s
  }
  return z.object(shape)
}