export default function MainContent({ province, regency, district }) {
  return (
    <main>
      {province && (
        <div className="mb-6">
          <p className="text-sm text-blue-400 uppercase">Provinsi</p>
          <h1 className="text-4xl font-bold">{province.name}</h1>
        </div>
      )}
      {regency && (
        <div className="mb-6">
          <p className="text-sm text-blue-400 uppercase">Kota / Kabupaten</p>
          <h2 className="text-3xl font-semibold">{regency.name}</h2>
        </div>
      )}
      {district && (
        <div>
          <p className="text-sm text-blue-400 uppercase">Kecamatan</p>
          <h3 className="text-2xl font-medium">{district.name}</h3>
        </div>
      )}
    </main>
  )
}