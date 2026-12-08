// Bentuk lengkung biru di kanan latar navy (banner judul halaman & section gelap).
// `tall` = versi untuk section yang lebih tinggi dari banner.
const SHAPES = {
  banner: { h: 200, a: 'M640 0H880C1040 30 1180 110 1250 200H1000C900 120 780 40 640 0Z', b: 'M880 0H1440V200H1250C1180 110 1040 30 880 0Z' },
  tall: { h: 700, a: 'M640 0H880C1040 105 1180 385 1250 700H1000C900 420 780 140 640 0Z', b: 'M880 0H1440V700H1250C1180 385 1040 105 880 0Z' },
}

export default function CurveBackdrop({ tall = false }) {
  const s = tall ? SHAPES.tall : SHAPES.banner
  return (
    <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" viewBox={`0 0 1440 ${s.h}`} preserveAspectRatio="none">
      <path d={s.a} fill="var(--color-navy)" />
      <path d={s.b} fill="var(--color-navy-curve)" />
    </svg>
  )
}
