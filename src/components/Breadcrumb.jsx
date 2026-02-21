export default function Breadcrumb({ province, regency, district }) {
  return (
    <div className="breadcrumb text-sm text-gray-500 mb-8">
      Indonesia
      {province && <> &gt; {province.name}</>}
      {regency && <> &gt; {regency.name}</>}
      {district && <> &gt; {district.name}</>}
    </div>
  )
}