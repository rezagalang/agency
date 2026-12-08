import { useEffect } from 'react'
import { AlertCircle, Inbox, Loader2, X } from 'lucide-react'
import { errMsg } from './lib.js'

export const inputCls = 'w-full rounded-ui border border-line bg-white px-3 text-sm text-heading placeholder:text-body/60 focus:border-accent disabled:bg-soft'

const btn = {
  primary: 'bg-navy text-white border-navy hover:bg-navy-deep',
  secondary: 'bg-white text-heading border-line hover:border-navy',
  danger: 'bg-red-600 text-white border-red-600 hover:bg-red-700',
  ghost: 'border-transparent text-body hover:bg-soft hover:text-heading',
}
export function Btn({ variant = 'primary', size = 'md', busy, className = '', children, ...rest }) {
  return (
    <button {...rest} disabled={rest.disabled || busy}
      className={`inline-flex items-center justify-center gap-2 rounded-ui border font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${size === 'sm' ? 'h-8 px-3 text-xs' : 'h-10 px-4 text-sm'} ${btn[variant]} ${className}`}>
      {busy && <Loader2 size={14} className="animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
}

export function Field({ label, hint, error, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-heading">{label}</label>
      {children}
      {hint && !error && <p className="mt-1 text-xs">{hint}</p>}
      {error && <p className="mt-1 text-xs text-red-600" role="alert">{error}</p>}
    </div>
  )
}

export const Spinner = () => <div className="flex justify-center py-16"><Loader2 className="animate-spin text-accent" aria-label="Memuat" /></div>

export function EmptyState({ title, text, action }) {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <Inbox size={32} strokeWidth={1.25} className="text-body" aria-hidden="true" />
      <p className="mt-3 font-medium text-heading">{title}</p>
      {text && <p className="mt-1 max-w-sm text-sm">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <AlertCircle size={32} strokeWidth={1.25} className="text-red-600" aria-hidden="true" />
      <p className="mt-3 font-medium text-heading">Data ini tidak dapat dimuat</p>
      <p className="mt-1 text-sm">{errMsg(error)}</p>
      {onRetry && <Btn variant="secondary" className="mt-5" onClick={onRetry}>Coba lagi</Btn>}
    </div>
  )
}

export function Modal({ title, onClose, children, wide }) {
  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:p-8" role="dialog" aria-modal="true" aria-label={title}>
      <div className="fixed inset-0 bg-navy-deep/50" onClick={onClose} />
      <div className={`relative w-full bg-white shadow-card ${wide ? 'max-w-3xl' : 'max-w-xl'}`}>
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="text-lg">{title}</h2>
          <button onClick={onClose} aria-label="Tutup" className="p-1 text-body hover:text-heading"><X size={20} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}
