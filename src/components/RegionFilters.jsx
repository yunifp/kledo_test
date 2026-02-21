import { motion } from "framer-motion"

export default function RegionFilters({
  provinces,
  regencies,
  districts,
  provinceId,
  regencyId,
  districtId,
  onChange,
  onReset
}) {
  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-[380px] bg-white border-r border-slate-200 px-10 py-14 flex flex-col gap-10 shadow-sm"
    >
      <h2 className="text-3xl font-bold tracking-tight">
        Filter Wilayah
      </h2>

      <div className="space-y-8">
        <div className="flex flex-col gap-3">
          <label className="text-xs uppercase tracking-widest text-slate-500">
            Provinsi
          </label>
          <select
            name="province"
            value={provinceId || ""}
            onChange={e => onChange("province", e.target.value)}
            className="h-12 px-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
          >
            <option value="">Pilih Provinsi</option>
            {provinces.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-xs uppercase tracking-widest text-slate-500">
            Kota / Kabupaten
          </label>
          <select
            name="regency"
            value={regencyId || ""}
            onChange={e => onChange("regency", e.target.value)}
            disabled={!provinceId}
            className="h-12 px-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-40 transition-all"
          >
            <option value="">Pilih Kota/Kabupaten</option>
            {regencies.map(r => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-xs uppercase tracking-widest text-slate-500">
            Kecamatan
          </label>
          <select
            name="district"
            value={districtId || ""}
            onChange={e => onChange("district", e.target.value)}
            disabled={!regencyId}
            className="h-12 px-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-40 transition-all"
          >
            <option value="">Pilih Kecamatan</option>
            {districts.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>

        <button
          onClick={onReset}
          className="h-12 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-all shadow-md"
        >
          Reset
        </button>
      </div>
    </motion.aside>
  )
}