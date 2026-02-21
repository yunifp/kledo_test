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
    <aside className="w-80 bg-white p-6 border-r">
      <h2 className="text-xl font-semibold mb-6">Filter Wilayah</h2>

      <div className="space-y-5">
        <div>
          <label className="block mb-2 text-sm font-medium">Provinsi</label>
          <select
            name="province"
            value={provinceId || ""}
            onChange={e => onChange("province", e.target.value)}
            className="w-full border rounded-lg p-2"
          >
            <option value="">Pilih Provinsi</option>
            {provinces.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium">Kota/Kabupaten</label>
          <select
            name="regency"
            value={regencyId || ""}
            onChange={e => onChange("regency", e.target.value)}
            className="w-full border rounded-lg p-2"
            disabled={!provinceId}
          >
            <option value="">Pilih Kota/Kabupaten</option>
            {regencies.map(r => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium">Kecamatan</label>
          <select
            name="district"
            value={districtId || ""}
            onChange={e => onChange("district", e.target.value)}
            className="w-full border rounded-lg p-2"
            disabled={!regencyId}
          >
            <option value="">Pilih Kecamatan</option>
            {districts.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>

        <button
          onClick={onReset}
          className="w-full mt-4 border rounded-lg p-2 hover:bg-gray-100"
        >
          Reset
        </button>
      </div>
    </aside>
  )
}