import { useState, useEffect } from "react"
import { useLoaderData, useSearchParams } from "react-router-dom"
import RegionFilters from "../components/RegionFilters"
import Breadcrumb from "../components/Breadcrumb"
import MainContent from "../components/MainContent"

export default function RegionPage() {
  const data = useLoaderData()
  const [searchParams, setSearchParams] = useSearchParams()
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false)
      } else {
        setIsSidebarOpen(true)
      }
    }
    
    window.addEventListener("resize", handleResize)
    handleResize()
    
    return () => window.removeEventListener("resize", handleResize)
  }, [])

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

  const selectedProvince = provinces.find(p => p.id === Number(provinceId))
  const selectedRegency = data.regencies.find(r => r.id === Number(regencyId))
  const selectedDistrict = data.districts.find(d => d.id === Number(districtId))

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
    <div className="flex w-full h-screen bg-slate-50/50 overflow-hidden relative">
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 z-20 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <RegionFilters
        provinces={provinces}
        regencies={regencies}
        districts={districts}
        provinceId={provinceId}
        regencyId={regencyId}
        districtId={districtId}
        onChange={updateParams}
        onReset={handleReset}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <div className="flex-1 flex flex-col relative h-full overflow-y-auto">
        <header className="w-full pt-6 pb-2 px-6 md:px-12 flex items-center gap-4 z-10 sticky top-0 bg-slate-50/80 backdrop-blur-sm">
          {!isSidebarOpen && (
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2.5 bg-white border border-slate-200 rounded-xl shadow-sm text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all focus:outline-none focus:ring-4 focus:ring-indigo-500/20 active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            </button>
          )}
          <Breadcrumb
            province={selectedProvince}
            regency={selectedRegency}
            district={selectedDistrict}
          />
        </header>

        <div className="flex-1 flex items-center justify-center p-6 md:p-12 min-h-max pb-20">
          <div className="w-full max-w-5xl">
            <MainContent
              province={selectedProvince}
              regency={selectedRegency}
              district={selectedDistrict}
            />
          </div>
        </div>
      </div>
    </div>
  )
}