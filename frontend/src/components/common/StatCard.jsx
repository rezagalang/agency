import { useRef } from 'react'
import { useCountUp } from '../../hooks/useCountUp.js'

export default function StatCard({ value, label, tone = 'default' }) {
  const ref = useRef(null)
  useCountUp(ref, value)
  return (
    <div className="border-l border-line pl-5">
      <p className={`text-4xl font-medium lg:text-5xl ${tone === 'accent' ? 'text-accent' : 'text-heading'}`}>
        {/* Teks tak terlihat menjaga lebar final & dibaca screen reader; angka yang berjalan di atasnya. */}
        <span className="relative inline-block">
          <span className="invisible" aria-hidden="true">{value}</span>
          <span ref={ref} className="absolute left-0 top-0 whitespace-nowrap" aria-hidden="true" />
          <span className="sr-only">{value}</span>
        </span>
      </p>
      <p className="mt-1 text-sm">{label}</p>
    </div>
  )
}
