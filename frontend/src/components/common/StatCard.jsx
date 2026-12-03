export default function StatCard({ value, label }) {
  return (
    <div className="border-l border-line pl-5">
      <p className="text-4xl font-medium text-heading lg:text-5xl">{value}</p>
      <p className="mt-1 text-sm">{label}</p>
    </div>
  )
}
