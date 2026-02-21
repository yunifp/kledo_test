export default function Breadcrumb({ province, regency, district }) {
  const Arrow = () => (
    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  )

  return (
    <div className="breadcrumb flex items-center gap-3 text-sm text-slate-500 mb-16">
      <span className="hover:text-slate-700 transition">Indonesia</span>
      {province && <Arrow />}
      {province && <span className="font-medium text-slate-700">{province.name}</span>}
      {regency && <Arrow />}
      {regency && <span className="font-medium text-slate-700">{regency.name}</span>}
      {district && <Arrow />}
      {district && <span className="font-medium text-slate-700">{district.name}</span>}
    </div>
  )
}