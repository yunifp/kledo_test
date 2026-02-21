import { useLoaderData, useSearchParams } from "react-router-dom"
import RegionFilters from "../components/RegionFilters"
import Breadcrumb from "../components/Breadcrumb"
import MainContent from "../components/MainContent"

export default function RegionPage() {
  const data = useLoaderData()
  const [searchParams, setSearchParams] = useSearchParams()

  const provinceId = searchParams.get("province")
  const regencyId = searchParams.get("regency")
  const districtId = searchParams.get("district")

  const provinces = data.provinces

  const regencies = provinceId
    ? data.regencies.filter(r => r.province_id === Number(provinceId))
    : []

  const districts = regencyId
    ? data.districts.filter(d => d.regency_id === Number(regencyId))
    : []

  const selectedProvince = provinces.find(
    p => p.id === Number(provinceId)
  )

  const selectedRegency = data.regencies.find(
    r => r.id === Number(regencyId)
  )

  const selectedDistrict = data.districts.find(
    d => d.id === Number(districtId)
  )

  const updateParams = (key, value) => {
    const newParams = new URLSearchParams(searchParams)

    if (value) {
      newParams.set(key, value)
    } else {
      newParams.delete(key)
    }

    if (key === "province") {
      newParams.delete("regency")
      newParams.delete("district")
    }

    if (key === "regency") {
      newParams.delete("district")
    }

    setSearchParams(newParams)
  }

  const handleReset = () => {
    setSearchParams({})
  }

  return (
    <div className="flex w-full">
      <RegionFilters
        provinces={provinces}
        regencies={regencies}
        districts={districts}
        provinceId={provinceId}
        regencyId={regencyId}
        districtId={districtId}
        onChange={updateParams}
        onReset={handleReset}
      />

      <div className="flex-1 flex justify-center">
        <div className="w-full max-w-6xl px-20 py-16">
          <Breadcrumb
            province={selectedProvince}
            regency={selectedRegency}
            district={selectedDistrict}
          />
          <MainContent
            province={selectedProvince}
            regency={selectedRegency}
            district={selectedDistrict}
          />
        </div>
      </div>
    </div>
  )
}