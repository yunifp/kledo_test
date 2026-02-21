export default function Breadcrumb({ province, regency, district }) {
  const Chevron = () => (
    <svg className="w-3.5 h-3.5 text-slate-300 mx-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  )

  return (
    <nav className="flex items-center text-xs font-semibold tracking-wide text-slate-400">
      <div className="flex items-center hover:text-indigo-600 transition-colors cursor-default gap-1.5">
        <svg className="w-4 h-4 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
        Indonesia
      </div>
      
      {province && (
        <>
          <Chevron />
          <span className="text-slate-600 hover:text-indigo-600 transition-colors cursor-default">{province.name}</span>
        </>
      )}
      
      {regency && (
        <>
          <Chevron />
          <span className="text-slate-600 hover:text-indigo-600 transition-colors cursor-default">{regency.name}</span>
        </>
      )}
      
      {district && (
        <>
          <Chevron />
          <span className="text-indigo-600">{district.name}</span>
        </>
      )}
    </nav>
  )
}