import { motion, AnimatePresence } from "framer-motion"

export default function RegionFilters({
  provinces,
  regencies,
  districts,
  provinceId,
  regencyId,
  districtId,
  onChange,
  onReset,
  isOpen,
  setIsOpen
}) {
  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.aside
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed lg:static top-0 left-0 h-screen w-[320px] md:w-[360px] bg-white border-r border-slate-100 flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.04)] z-30 overflow-y-auto"
        >
          <div className="px-8 pt-10 pb-8 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-md z-10 border-b border-slate-50">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20 text-white font-black text-xl">
                K
              </div>
              <span className="text-2xl font-black text-slate-900 tracking-tight">
                KLEDO
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <div className="px-8 py-8 flex-1 flex flex-col">
            <div className="mb-8">
              <h2 className="text-lg font-bold text-slate-800 tracking-tight">
                Filter Wilayah
              </h2>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                Tentukan area spesifik Anda
              </p>
            </div>

            <div className="space-y-6 flex-1">
              <div className="flex flex-col gap-2.5">
                <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">
                  Provinsi
                </label>
                <div className="relative group">
                  <select
                    name="province"
                    value={provinceId || ""}
                    onChange={e => onChange("province", e.target.value)}
                    className="w-full h-12 pl-4 pr-10 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all appearance-none cursor-pointer text-sm font-medium text-slate-700"
                  >
                    <option value="">Pilih Provinsi...</option>
                    {provinces.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400 group-hover:text-indigo-500 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">
                  Kota / Kabupaten
                </label>
                <div className="relative group">
                  <select
                    name="regency"
                    value={regencyId || ""}
                    onChange={e => onChange("regency", e.target.value)}
                    disabled={!provinceId}
                    className="w-full h-12 pl-4 pr-10 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all appearance-none cursor-pointer text-sm font-medium text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-50/50"
                  >
                    <option value="">Pilih Kota/Kabupaten...</option>
                    {regencies.map(r => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400 group-hover:text-indigo-500 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">
                  Kecamatan
                </label>
                <div className="relative group">
                  <select
                    name="district"
                    value={districtId || ""}
                    onChange={e => onChange("district", e.target.value)}
                    disabled={!regencyId}
                    className="w-full h-12 pl-4 pr-10 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all appearance-none cursor-pointer text-sm font-medium text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-50/50"
                  >
                    <option value="">Pilih Kecamatan...</option>
                    {districts.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400 group-hover:text-indigo-500 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={onReset}
              className="w-full h-12 mt-10 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-indigo-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-xl shadow-slate-900/10 hover:shadow-indigo-600/25"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
              Reset Filter
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}